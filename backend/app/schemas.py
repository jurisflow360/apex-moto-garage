"""Schemas Pydantic v2 para catálogo, serviços da oficina e leads de orçamento."""

from datetime import datetime
from typing import Literal
from pydantic import BaseModel, Field, field_validator


class MotoModelOut(BaseModel):
    id: str
    name: str
    category: str
    cc: str
    highlight: str
    price_from: str
    specs: list[str]


class PartItemOut(BaseModel):
    id: str
    name: str
    category: Literal["Motor", "Transmissão", "Freios", "Elétrica", "Pneus", "Lubrificantes"]
    compatibility: str
    price_label: str
    in_stock: bool = True


class ServiceItemOut(BaseModel):
    id: str
    title: str
    duration: str
    description: str
    price_from: str


class LeadCreateIn(BaseModel):
    customer_name: str = Field(..., min_length=2, max_length=100)
    whatsapp: str = Field(..., min_length=8, max_length=20)
    interest_type: Literal["Moto Avelloz", "Peças e Acessórios", "Revisão / Oficina"]
    moto_model: str = Field(default="", max_length=80)
    notes: str = Field(default="", max_length=500)
    lgpd_consent: bool

    @field_validator("customer_name", "moto_model", "notes")
    @classmethod
    def strip_text(cls, value: str) -> str:
        return value.strip()

    @field_validator("whatsapp")
    @classmethod
    def validate_phone(cls, value: str) -> str:
        digits = "".join(ch for ch in value if ch.isdigit())
        if len(digits) < 10 or len(digits) > 13:
            raise ValueError("Informe um número de WhatsApp válido com DDD (10 a 13 dígitos).")
        return digits

    @field_validator("lgpd_consent")
    @classmethod
    def require_consent(cls, value: bool) -> bool:
        if not value:
            raise ValueError("É necessário aceitar a política de privacidade (LGPD) para enviar.")
        return value


class LeadOut(BaseModel):
    id: int
    customer_name: str
    masked_whatsapp: str
    interest_type: str
    moto_model: str
    created_at: datetime
    message: str
