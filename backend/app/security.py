"""Utilitários de segurança e LGPD reutilizados do Context Vault."""

from fastapi import Request, Response


def mask_phone(phone: str) -> str:
    """Mascara telefone para logs em conformidade com a LGPD (mantém apenas últimos 4 dígitos)."""
    digits = "".join(ch for ch in phone if ch.isdigit())
    if len(digits) <= 4:
        return "****"
    return f"{'*' * (len(digits) - 4)}{digits[-4:]}"


async def security_headers_middleware(request: Request, call_next) -> Response:
    """Adiciona cabeçalhos de segurança HTTP padrão em todas as respostas da API."""
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    response.headers["Permissions-Policy"] = "camera=(), microphone=(), geolocation=()"
    return response
