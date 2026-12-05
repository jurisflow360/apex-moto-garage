"""Endpoints para recebimento seguro de solicitações de orçamento e agendamento."""

import logging
from fastapi import APIRouter, Response, status

from app.database import get_connection, insert_lead
from app.schemas import LeadCreateIn, LeadOut
from app.security import mask_phone

logger = logging.getLogger("apex_moto_garage")
router = APIRouter(prefix="/api", tags=["leads"])


@router.post("/leads", response_model=LeadOut, status_code=status.HTTP_201_CREATED)
def create_lead(payload: LeadCreateIn, response: Response) -> LeadOut:
    """Registra pedido de orçamento/agendamento com consentimento LGPD obrigatório."""
    response.headers["Cache-Control"] = "no-store"
    with get_connection() as conn:
        lead_id, created_at = insert_lead(
            conn=conn,
            customer_name=payload.customer_name,
            whatsapp=payload.whatsapp,
            interest_type=payload.interest_type,
            moto_model=payload.moto_model,
            notes=payload.notes,
            lgpd_consent=payload.lgpd_consent,
        )

    masked = mask_phone(payload.whatsapp)
    logger.info("Lead #%s criado (%s) para contato %s", lead_id, payload.interest_type, masked)

    return LeadOut(
        id=lead_id,
        customer_name=payload.customer_name,
        masked_whatsapp=masked,
        interest_type=payload.interest_type,
        moto_model=payload.moto_model,
        created_at=created_at,
        message="Solicitação registrada com sucesso! Continue pelo WhatsApp se desejar atendimento imediato.",
    )
