import json
from datetime import datetime, timezone
from pathlib import Path
from typing import Annotated, Literal, Optional

from bson import ObjectId
from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel, BeforeValidator, ConfigDict, Field

PyObjectId = Annotated[str, BeforeValidator(lambda v: str(v))]
CENTRI = json.loads((Path(__file__).parent / "data" / "centri.json").read_text())


class BaseDocument(BaseModel):
    model_config = ConfigDict(populate_by_name=True)
    id: Optional[PyObjectId] = Field(default=None, alias="_id")

    def to_mongo(self) -> dict:
        d = self.model_dump(by_alias=True, exclude={"id"})
        return d

    @classmethod
    def from_mongo(cls, doc: dict):
        return cls.model_validate(doc)


class StoryIn(BaseModel):
    title: str = Field(default="", max_length=120)
    text: str = Field(min_length=40, max_length=3000)
    age: str = Field(default="", max_length=20)
    city: str = Field(default="", max_length=60)


class Story(BaseDocument):
    title: str = ""
    text: str
    age: str = ""
    city: str = ""
    status: Literal["pending", "approved", "rejected"] = "pending"
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class StatusIn(BaseModel):
    status: Literal["approved", "rejected", "pending"]


def public(s: Story) -> dict:
    return {"id": s.id, "title": s.title, "text": s.text, "age": s.age, "city": s.city, "created_at": s.created_at}


def build_content_router(db, current_admin) -> APIRouter:
    r = APIRouter(prefix="/api")

    @r.get("/centri")
    async def centri(region: str = "", q: str = Query("", max_length=60)):
        ql = q.strip().lower()
        items = [c for c in CENTRI if (not region or c["region"] == region)
                 and (not ql or ql in c["city"].lower() or ql in c["address"].lower() or ql in c["name"].lower())]
        return {"regions": sorted({c["region"] for c in CENTRI}), "items": items}

    @r.post("/stories")
    async def submit_story(body: StoryIn):
        story = Story(**{k: v.strip() for k, v in body.model_dump().items()})
        await db.stories.insert_one(story.to_mongo())
        return {"ok": True, "status": "pending"}

    @r.get("/stories")
    async def approved_stories():
        docs = await db.stories.find({"status": "approved"}).sort("created_at", -1).to_list(50)
        return [public(Story.from_mongo(d)) for d in docs]

    @r.get("/admin/stories")
    async def admin_list(status: str = "pending", _=Depends(current_admin)):
        docs = await db.stories.find({"status": status}).sort("created_at", -1).to_list(200)
        return [Story.from_mongo(d).model_dump() for d in docs]

    @r.patch("/admin/stories/{sid}")
    async def admin_set(sid: str, body: StatusIn, _=Depends(current_admin)):
        if not ObjectId.is_valid(sid):
            raise HTTPException(404, "Storia non trovata")
        res = await db.stories.update_one({"_id": ObjectId(sid)}, {"$set": {"status": body.status}})
        if not res.matched_count:
            raise HTTPException(404, "Storia non trovata")
        return {"ok": True}

    return r
