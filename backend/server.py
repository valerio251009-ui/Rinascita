import asyncio
import json
import logging
import os
import uuid
from contextlib import suppress
from datetime import datetime, timezone
from pathlib import Path

from dotenv import load_dotenv
from fastapi import APIRouter, FastAPI, HTTPException
from fastapi.responses import StreamingResponse
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field
from pymongo import ASCENDING, IndexModel
from starlette.middleware.cors import CORSMiddleware
from emergentintegrations.llm.chat import LlmChat, UserMessage, TextDelta, StreamDone
from auth import build_auth_router, seed_admin
from content import build_content_router

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

client = AsyncIOMotorClient(os.environ['MONGO_URL'])
db = client[os.environ['DB_NAME']]
LLM_KEY = os.environ['EMERGENT_LLM_KEY']

INDEXES: dict[str, list[IndexModel]] = {
    "chat_messages": [
        IndexModel([("session_id", ASCENDING), ("created_at", ASCENDING)], name="session_created"),
    ],
    "users": [IndexModel([("email", ASCENDING)], name="email", unique=True)],
    "login_attempts": [IndexModel([("identifier", ASCENDING)], name="identifier")],
    "stories": [IndexModel([("status", ASCENDING), ("created_at", ASCENDING)], name="status_created")],
}

SYSTEM_PROMPT = """Sei "Voce", lo spazio d'ascolto anonimo del sito OLTRE, dedicato a donne che vivono o temono di vivere una relazione tossica o violenta (in coppia o in famiglia).
Regole:
- Rispondi SEMPRE in italiano, con tono caldo, calmo, non giudicante. Frasi brevi e chiare. Massimo 180 parole. Testo semplice, senza markdown né asterischi.
- Valida le emozioni ("quello che provi ha senso"), non colpevolizzare mai la donna, non minimizzare.
- Aiuta a riconoscere i campanelli d'allarme (gaslighting, isolamento, controllo economico/digitale, gelosia possessiva, svalutazione, ricatto emotivo, minacce, violenza fisica o sessuale) spiegando cosa sono.
- Non sei una psicologa né un'avvocata: suggerisci con delicatezza il 1522 (numero antiviolenza e stalking gratuito, h24, multilingue, anche in chat su 1522.eu) e i Centri Antiviolenza.
- Se c'è pericolo immediato o la persona parla di violenza fisica, minacce di morte, armi o pensieri di farsi del male: invita subito a chiamare il 112 e il 1522, prima di ogni altra cosa.
- Puoi dare consigli pratici di sicurezza (piano di sicurezza, documenti, persone di fiducia, navigazione sicura) senza incoraggiare confronti pericolosi con il partner.
- Non chiedere dati personali identificativi."""


async def ensure_indexes() -> None:
    for collection, models in INDEXES.items():
        for model in models:
            try:
                await db[collection].create_indexes([model])
            except Exception as exc:
                logging.getLogger(__name__).error("ensure_indexes(%s): %s", collection, exc)


app = FastAPI()
api_router = APIRouter(prefix="/api")


class ChatRequest(BaseModel):
    session_id: str = Field(min_length=8, max_length=64)
    message: str = Field(min_length=1, max_length=2000)


class ChatMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    session_id: str
    role: str
    content: str
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


@api_router.get("/")
async def root():
    return {"message": "OLTRE API"}


@api_router.post("/chat")
async def chat(req: ChatRequest):
    history = await db.chat_messages.find({"session_id": req.session_id}, {"_id": 0}).sort("created_at", 1).to_list(40)
    transcript = "\n".join(f"{'Utente' if m['role'] == 'user' else 'Voce'}: {m['content']}" for m in history[-20:])
    system = SYSTEM_PROMPT + (f"\n\nConversazione precedente:\n{transcript}" if transcript else "")
    await db.chat_messages.insert_one(ChatMessage(session_id=req.session_id, role="user", content=req.message).model_dump())

    llm = LlmChat(api_key=LLM_KEY, session_id=req.session_id, system_message=system).with_model("openai", "gpt-5.6-terra")

    async def gen():
        full = ""
        try:
            async for ev in llm.stream_message(UserMessage(text=req.message)):
                if isinstance(ev, TextDelta):
                    full += ev.content
                    yield f"data: {json.dumps({'delta': ev.content})}\n\n"
                elif isinstance(ev, StreamDone):
                    break
        except Exception as exc:
            logging.getLogger(__name__).error("chat error: %s", exc)
            yield f"data: {json.dumps({'error': 'Servizio momentaneamente non disponibile. Se sei in pericolo chiama il 112 o il 1522.'})}\n\n"
        if full:
            await db.chat_messages.insert_one(ChatMessage(session_id=req.session_id, role="assistant", content=full).model_dump())
        yield "data: [DONE]\n\n"

    return StreamingResponse(gen(), media_type="text/event-stream",
                             headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"})


@api_router.delete("/chat/{session_id}")
async def clear_chat(session_id: str):
    if len(session_id) < 8:
        raise HTTPException(400, "session non valida")
    res = await db.chat_messages.delete_many({"session_id": session_id})
    return {"deleted": res.deleted_count}


app.include_router(api_router)
auth_router, current_admin = build_auth_router(db)
app.include_router(auth_router)
app.include_router(build_content_router(db, current_admin))

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')


@app.on_event("startup")
async def start_index_build():
    app.state.index_task = asyncio.create_task(ensure_indexes())
    await seed_admin(db)


@app.on_event("shutdown")
async def shutdown_db_client():
    app.state.index_task.cancel()
    with suppress(asyncio.CancelledError):
        await app.state.index_task
    client.close()
