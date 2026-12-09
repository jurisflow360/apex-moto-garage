"""Testes básicos da API FastAPI simples."""

from pathlib import Path
from fastapi.testclient import TestClient

import main

client = TestClient(main.app)


def test_endpoints_catalogo(tmp_path: Path) -> None:
    main.DB_PATH = str(tmp_path / "teste.db")

    r_health = client.get("/api/health")
    assert r_health.status_code == 200
    assert r_health.headers.get("X-Content-Type-Options") == "nosniff"

    assert len(client.get("/api/motos").json()) >= 4
    assert len(client.get("/api/services").json()) >= 4
    assert len(client.get("/api/faq").json()) >= 4
    assert len(client.get("/api/catalog", params={"q": "AZ125"}).json()) >= 1


def test_criar_lead_e_validacao_lgpd(tmp_path: Path) -> None:
    main.DB_PATH = str(tmp_path / "teste.db")

    sem_lgpd = client.post(
        "/api/leads",
        json={"customer_name": "Pedro", "whatsapp": "(81) 99999-1234", "interest_type": "Moto Avelloz", "lgpd_consent": False},
    )
    assert sem_lgpd.status_code == 422

    ok = client.post(
        "/api/leads",
        json={"customer_name": "Pedro", "whatsapp": "(81) 99999-1234", "interest_type": "Moto Avelloz", "moto_model": "Avelloz AZ125 Alfa", "lgpd_consent": True},
    )
    assert ok.status_code == 201
    assert ok.headers.get("Cache-Control") == "no-store"
    assert ok.json()["masked_whatsapp"].endswith("1234")
