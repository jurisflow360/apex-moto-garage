"""Persistência SQLite parametrizada para pedidos de orçamento/agendamento."""

from contextlib import contextmanager
from datetime import datetime, timezone
import sqlite3
from typing import Iterator

from app.config import settings


def init_db(db_path: str | None = None) -> None:
    """Cria a tabela de leads caso ainda não exista."""
    target = db_path or settings.database_path
    with sqlite3.connect(target) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS leads (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                customer_name TEXT NOT NULL,
                whatsapp TEXT NOT NULL,
                interest_type TEXT NOT NULL,
                moto_model TEXT NOT NULL,
                notes TEXT NOT NULL,
                lgpd_consent INTEGER NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )
        conn.commit()


@contextmanager
def get_connection(db_path: str | None = None) -> Iterator[sqlite3.Connection]:
    target = db_path or settings.database_path
    conn = sqlite3.connect(target, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    try:
        yield conn
    finally:
        conn.close()


def insert_lead(
    conn: sqlite3.Connection,
    customer_name: str,
    whatsapp: str,
    interest_type: str,
    moto_model: str,
    notes: str,
    lgpd_consent: bool,
) -> tuple[int, datetime]:
    """Insere um novo lead usando query parametrizada (seguro contra SQL injection)."""
    created_at = datetime.now(timezone.utc)
    cursor = conn.execute(
        """
        INSERT INTO leads (customer_name, whatsapp, interest_type, moto_model, notes, lgpd_consent, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        """,
        (
            customer_name,
            whatsapp,
            interest_type,
            moto_model,
            notes,
            1 if lgpd_consent else 0,
            created_at.isoformat(),
        ),
    )
    conn.commit()
    return int(cursor.lastrowid), created_at
