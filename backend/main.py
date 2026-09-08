"""FastAPI entry point and application/business layer for Knowledge Hub."""

from __future__ import annotations

import base64
import hashlib
import hmac
import json
import os
import time
from contextlib import asynccontextmanager
from typing import Annotated, Any

from fastapi import Depends, FastAPI, HTTPException, Query, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from pydantic import BaseModel, EmailStr, Field

import storage


TOKEN_SECRET = os.getenv("KNOWLEDGE_HUB_SECRET", "local-development-secret-change-me").encode()
TOKEN_TTL_SECONDS = int(os.getenv("KNOWLEDGE_HUB_TOKEN_TTL", "86400"))
bearer = HTTPBearer(auto_error=False)


def _encode_token(payload: dict[str, Any]) -> str:
    body = json.dumps(payload, separators=(",", ":"), sort_keys=True).encode()
    encoded = base64.urlsafe_b64encode(body).rstrip(b"=")
    signature = hmac.new(TOKEN_SECRET, encoded, hashlib.sha256).digest()
    return f"{encoded.decode()}.{base64.urlsafe_b64encode(signature).rstrip(b'=').decode()}"


def _decode_token(token: str) -> dict[str, Any]:
    try:
        encoded, signature = token.split(".", 1)
        expected = hmac.new(TOKEN_SECRET, encoded.encode(), hashlib.sha256).digest()
        supplied = base64.urlsafe_b64decode(signature + "=" * (-len(signature) % 4))
        if not hmac.compare_digest(expected, supplied):
            raise ValueError
        payload = json.loads(base64.urlsafe_b64decode(encoded + "=" * (-len(encoded) % 4)))
        if int(payload.get("exp", 0)) < int(time.time()):
            raise ValueError
        return payload
    except (ValueError, TypeError, json.JSONDecodeError):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="登录状态已失效")


class RegisterRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=6, max_length=128)
    name: str = Field(min_length=1, max_length=80)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1, max_length=128)


class UserResponse(BaseModel):
    id: int
    email: EmailStr
    name: str
    role: str


class AuthResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse


class DocumentResponse(BaseModel):
    id: int
    title: str
    file_name: str
    file_type: str
    file_size: int
    parse_status: str
    error_message: str | None = None
    created_at: str
    updated_at: str


def _public_user(user: dict[str, Any]) -> UserResponse:
    return UserResponse.model_validate({key: user[key] for key in ("id", "email", "name", "role")})


def _public_document(document: dict[str, Any]) -> DocumentResponse:
    return DocumentResponse.model_validate(document)


def _issue_token(user: dict[str, Any]) -> str:
    now = int(time.time())
    return _encode_token({"sub": user["id"], "iat": now, "exp": now + TOKEN_TTL_SECONDS})


def current_user(
    credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(bearer)],
) -> dict[str, Any]:
    if not credentials:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="需要登录")
    payload = _decode_token(credentials.credentials)
    user = storage.get_user_by_id(int(payload["sub"]))
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="用户不存在")
    return user


@asynccontextmanager
async def lifespan(_: FastAPI):
    storage.init_db()
    yield


app = FastAPI(title="Knowledge Hub API", version="1.0.0", lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in os.getenv("KNOWLEDGE_HUB_CORS", "http://localhost:3000").split(",")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/auth/register", response_model=AuthResponse, status_code=status.HTTP_201_CREATED)
def register(payload: RegisterRequest) -> AuthResponse:
    if storage.get_user_by_email(payload.email):
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="该邮箱已注册")
    try:
        user = storage.create_user(payload.email, payload.name, payload.password)
    except Exception as error:
        if "UNIQUE constraint" in str(error):
            raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="该邮箱已注册")
        raise
    return AuthResponse(access_token=_issue_token(user), user=_public_user(user))


@app.post("/auth/login", response_model=AuthResponse)
def login(payload: LoginRequest) -> AuthResponse:
    user = storage.get_user_by_email(payload.email)
    if not user or not storage.verify_password(payload.password, user["password_hash"]):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="邮箱或密码错误")
    return AuthResponse(access_token=_issue_token(user), user=_public_user(user))


@app.get("/users/me", response_model=UserResponse)
def me(user: Annotated[dict[str, Any], Depends(current_user)]) -> UserResponse:
    return _public_user(user)


@app.get("/documents", response_model=list[DocumentResponse])
def documents(user: Annotated[dict[str, Any], Depends(current_user)]) -> list[DocumentResponse]:
    return [_public_document(document) for document in storage.list_documents(user["id"])]


@app.get("/documents/summary")
def document_summary(user: Annotated[dict[str, Any], Depends(current_user)]) -> dict[str, int]:
    all_documents = storage.list_documents(user["id"])
    ready = sum(document["parse_status"] == "ready" for document in all_documents)
    return {"total": len(all_documents), "ready": ready, "ready_percent": round(ready / len(all_documents) * 100) if all_documents else 0}


@app.get("/documents/{document_id}", response_model=DocumentResponse)
def document_detail(document_id: int, user: Annotated[dict[str, Any], Depends(current_user)]) -> DocumentResponse:
    document = storage.get_document(user["id"], document_id)
    if not document:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="文档不存在")
    return _public_document(document)


@app.delete("/documents/{document_id}", status_code=status.HTTP_204_NO_CONTENT)
def document_delete(document_id: int, user: Annotated[dict[str, Any], Depends(current_user)]) -> None:
    if not storage.delete_document(user["id"], document_id):
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="文档不存在")
