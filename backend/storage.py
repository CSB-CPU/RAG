"""SQLite persistence for the Knowledge Hub API.

This module deliberately contains no FastAPI concerns.  It owns connection
management, schema creation, authentication records, and document queries.
"""

from __future__ import annotations

import hashlib
import hmac
import os
import secrets
import sqlite3
from datetime import datetime, timezone
from pathlib import Path
from typing import Any


BASE_DIR = Path(__file__).resolve().parent
DATABASE_PATH = Path(os.getenv("KNOWLEDGE_HUB_DB", BASE_DIR / "knowledge_hub.db"))


def _utc_now() -> str:
    return datetime.now(timezone.utc).isoformat()


def get_connection() -> sqlite3.Connection:
    DATABASE_PATH.parent.mkdir(parents=True, exist_ok=True)
    connection = sqlite3.connect(DATABASE_PATH)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    return connection


def init_db() -> None:
    with get_connection() as connection:
        connection.executescript(
            """
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                email TEXT NOT NULL UNIQUE COLLATE NOCASE,
                name TEXT NOT NULL,
                password_hash TEXT NOT NULL,
                role TEXT NOT NULL DEFAULT 'learner',
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS documents (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER NOT NULL,
                title TEXT NOT NULL,
                file_name TEXT NOT NULL,
                file_type TEXT NOT NULL,
                file_size INTEGER NOT NULL DEFAULT 0,
                parse_status TEXT NOT NULL DEFAULT 'waiting',
                error_message TEXT,
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
            );
            CREATE INDEX IF NOT EXISTS idx_documents_user_updated
                ON documents(user_id, updated_at DESC);
            """
        )
        seed_demo_user(connection)


def hash_password(password: str) -> str:
    salt = secrets.token_bytes(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 240_000)
    return f"pbkdf2_sha256$240000${salt.hex()}${digest.hex()}"


def verify_password(password: str, encoded: str) -> bool:
    try:
        algorithm, rounds, salt_hex, digest_hex = encoded.split("$", 3)
        if algorithm != "pbkdf2_sha256":
            return False
        digest = hashlib.pbkdf2_hmac(
            "sha256", password.encode(), bytes.fromhex(salt_hex), int(rounds)
        )
        return hmac.compare_digest(digest.hex(), digest_hex)
    except (TypeError, ValueError):
        return False


def seed_demo_user(connection: sqlite3.Connection | None = None) -> None:
    owns_connection = connection is None
    connection = connection or get_connection()
    try:
        existing = connection.execute(
            "SELECT id FROM users WHERE email = ?", ("lin.xiao@university.edu",)
        ).fetchone()
        if existing:
            return
        now = _utc_now()
        cursor = connection.execute(
            """
            INSERT INTO users(email, name, password_hash, role, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            (
                "lin.xiao@university.edu",
                "林晓",
                hash_password("knowledge-demo"),
                "learner",
                now,
                now,
            ),
        )
        user_id = cursor.lastrowid
        connection.executemany(
            """
            INSERT INTO documents(user_id, title, file_name, file_type, file_size,
                                  parse_status, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """,
            [
                (user_id, "操作系统：进程与线程", "os-process.pdf", "pdf", 2516582, "ready", now, now),
                (user_id, "RAG 应用设计笔记", "rag-notes.md", "md", 49152, "ready", now, now),
                (user_id, "数据库系统原理复习", "database-review.pdf", "pdf", 5347737, "processing", now, now),
                (user_id, "分布式系统阅读清单", "distributed-reading.txt", "txt", 16384, "waiting", now, now),
            ],
        )
        connection.commit()
    finally:
        if owns_connection:
            connection.close()


def create_user(email: str, name: str, password: str) -> dict[str, Any]:
    now = _utc_now()
    with get_connection() as connection:
        cursor = connection.execute(
            """
            INSERT INTO users(email, name, password_hash, role, created_at, updated_at)
            VALUES (?, ?, ?, 'learner', ?, ?)
            """,
            (email.lower(), name, hash_password(password), now, now),
        )
        row = connection.execute("SELECT * FROM users WHERE id = ?", (cursor.lastrowid,)).fetchone()
        return dict(row)


def get_user_by_email(email: str) -> dict[str, Any] | None:
    with get_connection() as connection:
        row = connection.execute("SELECT * FROM users WHERE email = ?", (email.lower(),)).fetchone()
        return dict(row) if row else None


def get_user_by_id(user_id: int) -> dict[str, Any] | None:
    with get_connection() as connection:
        row = connection.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()
        return dict(row) if row else None


def list_documents(user_id: int) -> list[dict[str, Any]]:
    with get_connection() as connection:
        rows = connection.execute(
            "SELECT * FROM documents WHERE user_id = ? ORDER BY updated_at DESC, id DESC",
            (user_id,),
        ).fetchall()
        return [dict(row) for row in rows]


def get_document(user_id: int, document_id: int) -> dict[str, Any] | None:
    with get_connection() as connection:
        row = connection.execute(
            "SELECT * FROM documents WHERE id = ? AND user_id = ?",
            (document_id, user_id),
        ).fetchone()
        return dict(row) if row else None


def delete_document(user_id: int, document_id: int) -> bool:
    with get_connection() as connection:
        cursor = connection.execute(
            "DELETE FROM documents WHERE id = ? AND user_id = ?", (document_id, user_id)
        )
        return cursor.rowcount > 0
