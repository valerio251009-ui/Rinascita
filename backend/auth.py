import os
from datetime import datetime, timedelta, timezone

import bcrypt
import jwt
from bson import ObjectId
from fastapi import APIRouter, HTTPException, Request, Response
from pydantic import BaseModel

ALGO = "HS256"


def hash_password(p: str) -> str:
    return bcrypt.hashpw(p.encode(), bcrypt.gensalt()).decode()


def verify_password(p: str, h: str) -> bool:
    return bcrypt.checkpw(p.encode(), h.encode())


def make_token(uid: str, kind: str, delta: timedelta) -> str:
    return jwt.encode({"sub": uid, "type": kind, "exp": datetime.now(timezone.utc) + delta}, os.environ["JWT_SECRET"], algorithm=ALGO)


def set_cookies(resp: Response, uid: str) -> None:
    resp.set_cookie("access_token", make_token(uid, "access", timedelta(minutes=15)), httponly=True, secure=True, samesite="none", max_age=900, path="/")
    resp.set_cookie("refresh_token", make_token(uid, "refresh", timedelta(days=7)), httponly=True, secure=True, samesite="none", max_age=604800, path="/")


def build_auth_router(db) -> tuple[APIRouter, callable]:
    router = APIRouter(prefix="/api/auth")

    async def current_admin(request: Request) -> dict:
        token = request.cookies.get("access_token")
        auth = request.headers.get("Authorization", "")
        if not token and auth.startswith("Bearer "):
            token = auth[7:]
        if not token:
            raise HTTPException(401, "Non autenticata")
        try:
            payload = jwt.decode(token, os.environ["JWT_SECRET"], algorithms=[ALGO])
        except jwt.ExpiredSignatureError:
            raise HTTPException(401, "Sessione scaduta")
        except jwt.InvalidTokenError:
            raise HTTPException(401, "Token non valido")
        if payload.get("type") != "access":
            raise HTTPException(401, "Token non valido")
        user = await db.users.find_one({"_id": ObjectId(payload["sub"])})
        if not user or user.get("role") != "admin":
            raise HTTPException(401, "Non autorizzata")
        return {"id": str(user["_id"]), "email": user["email"], "role": user["role"]}

    class LoginIn(BaseModel):
        email: str
        password: str

    @router.post("/login")
    async def login(body: LoginIn, request: Request, response: Response):
        email = body.email.strip().lower()
        ident = f"{request.client.host if request.client else 'x'}:{email}"
        att = await db.login_attempts.find_one({"identifier": ident})
        now = datetime.now(timezone.utc)
        if att and att.get("count", 0) >= 5 and att.get("locked_until") and datetime.fromisoformat(att["locked_until"]) > now:
            raise HTTPException(429, "Troppi tentativi. Riprova tra 15 minuti.")
        user = await db.users.find_one({"email": email})
        if not user or not verify_password(body.password, user["password_hash"]):
            count = (att or {}).get("count", 0) + 1
            await db.login_attempts.update_one({"identifier": ident}, {"$set": {"count": count, "locked_until": (now + timedelta(minutes=15)).isoformat()}}, upsert=True)
            raise HTTPException(401, "Email o password non corrette")
        await db.login_attempts.delete_many({"identifier": ident})
        set_cookies(response, str(user["_id"]))
        return {"id": str(user["_id"]), "email": user["email"], "role": user["role"]}

    @router.post("/logout")
    async def logout(response: Response):
        response.delete_cookie("access_token", path="/", secure=True, samesite="none")
        response.delete_cookie("refresh_token", path="/", secure=True, samesite="none")
        return {"ok": True}

    @router.get("/me")
    async def me(request: Request):
        return await current_admin(request)

    @router.post("/refresh")
    async def refresh(request: Request, response: Response):
        token = request.cookies.get("refresh_token")
        if not token:
            raise HTTPException(401, "Non autenticata")
        try:
            payload = jwt.decode(token, os.environ["JWT_SECRET"], algorithms=[ALGO])
        except jwt.InvalidTokenError:
            raise HTTPException(401, "Sessione scaduta")
        if payload.get("type") != "refresh":
            raise HTTPException(401, "Token non valido")
        response.set_cookie("access_token", make_token(payload["sub"], "access", timedelta(minutes=15)), httponly=True, secure=True, samesite="none", max_age=900, path="/")
        return {"ok": True}

    return router, current_admin


async def seed_admin(db) -> None:
    email = os.environ["ADMIN_EMAIL"].lower()
    if await db.users.find_one({"email": email}) is None:
        await db.users.insert_one({"email": email, "password_hash": hash_password(os.environ["ADMIN_PASSWORD"]), "role": "admin", "created_at": datetime.now(timezone.utc).isoformat()})
