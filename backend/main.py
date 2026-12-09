"""API FastAPI simples e didática — Apex Moto Garage."""

from datetime import datetime, timezone
import os
import sqlite3
from typing import Literal

from fastapi import FastAPI, Query, Request, Response, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, field_validator

from dados import FAQS, MOTOS, PECAS, SERVICOS

DB_PATH = os.getenv("DATABASE_PATH", "moto_garage.db")
ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "https://apex-moto-garage-web.jurisflow360.workers.dev",
]


def criar_tabela() -> None:
    """Cria a tabela de leads no SQLite caso ainda não exista."""
    with sqlite3.connect(DB_PATH) as conn:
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


def mascarar_telefone(telefone: str) -> str:
    """Oculta os primeiros dígitos do telefone (boa prática LGPD)."""
    digitos = "".join(c for c in telefone if c.isdigit())
    return "****" if len(digitos) <= 4 else f"{'*' * (len(digitos) - 4)}{digitos[-4:]}"


class LeadEntrada(BaseModel):
    customer_name: str = Field(..., min_length=2, max_length=100)
    whatsapp: str = Field(..., min_length=8, max_length=20)
    interest_type: Literal["Moto Avelloz", "Peças e Acessórios", "Revisão / Oficina"]
    moto_model: str = Field(default="", max_length=80)
    notes: str = Field(default="", max_length=500)
    lgpd_consent: bool

    @field_validator("whatsapp")
    @classmethod
    def validar_whatsapp(cls, valor: str) -> str:
        digitos = "".join(c for c in valor if c.isdigit())
        if len(digitos) < 10 or len(digitos) > 13:
            raise ValueError("Informe um WhatsApp válido com DDD (10 a 13 dígitos).")
        return digitos

    @field_validator("lgpd_consent")
    @classmethod
    def exigir_lgpd(cls, valor: bool) -> bool:
        if not valor:
            raise ValueError("Aceite o termo LGPD para enviar seu pedido.")
        return valor


app = FastAPI(title="Apex Moto Garage API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)


@app.middleware("http")
async def adicionar_headers_seguranca(request: Request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    return response


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "Apex Moto Garage API"}


@app.get("/api/motos")
def listar_motos():
    return MOTOS


@app.get("/api/catalog")
def listar_pecas(category: str | None = None, q: str | None = Query(default=None, max_length=60)):
    itens = PECAS
    if category and category != "Todas":
        itens = [p for p in itens if p["category"].lower() == category.lower()]
    if q:
        termo = q.strip().lower()
        itens = [p for p in itens if termo in p["name"].lower() or termo in p["compatibility"].lower()]
    return itens


@app.get("/api/services")
def listar_servicos():
    return SERVICOS


@app.get("/api/faq")
def listar_faq():
    return FAQS


@app.post("/api/leads", status_code=status.HTTP_201_CREATED)
def criar_lead(lead: LeadEntrada, response: Response):
    """Salva solicitação de orçamento/agendamento no SQLite com query segura."""
    criar_tabela()
    agora = datetime.now(timezone.utc).isoformat()
    with sqlite3.connect(DB_PATH) as conn:
        cursor = conn.execute(
            """
            INSERT INTO leads (customer_name, whatsapp, interest_type, moto_model, notes, lgpd_consent, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            """,
            (lead.customer_name.strip(), lead.whatsapp, lead.interest_type, lead.moto_model.strip(), lead.notes.strip(), 1, agora),
        )
        lead_id = int(cursor.lastrowid)

    response.headers["Cache-Control"] = "no-store"
    return {
        "id": lead_id,
        "customer_name": lead.customer_name.strip(),
        "masked_whatsapp": mascarar_telefone(lead.whatsapp),
        "interest_type": lead.interest_type,
        "moto_model": lead.moto_model.strip(),
        "created_at": agora,
        "message": "Solicitação registrada! Clique abaixo para finalizar no WhatsApp.",
    }
