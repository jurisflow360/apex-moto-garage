"""Testes automatizados da API FastAPI (saúde, catálogo, filtros e validação LGPD de leads)."""

from pathlib import Path
from fastapi.testclient import TestClient

from app.config import settings
from app.database import init_db
from app.main import create_app


def _make_client(tmp_path: Path) -> TestClient:
    settings.database_path = str(tmp_path / "test_moto.db")
    init_db(settings.database_path)
    return TestClient(create_app())


def test_health_endpoint(tmp_path: Path) -> None:
    client = _make_client(tmp_path)
    resp = client.get("/api/health")
    assert resp.status_code == 200
    assert resp.json()["status"] == "ok"
    assert resp.headers.get("X-Content-Type-Options") == "nosniff"


def test_catalog_filter_and_search(tmp_path: Path) -> None:
    client = _make_client(tmp_path)
    all_parts = client.get("/api/catalog")
    assert all_parts.status_code == 200
    assert len(all_parts.json()) >= 6

    filtered = client.get("/api/catalog", params={"category": "Freios"})
    assert filtered.status_code == 200
    assert all(item["category"] == "Freios" for item in filtered.json())

    motos = client.get("/api/motos")
    assert motos.status_code == 200
    assert any("Avelloz" in m["name"] for m in motos.json())

    search = client.get("/api/catalog", params={"q": "AZ125"})
    assert search.status_code == 200
    assert len(search.json()) >= 1
    assert any("AZ125" in item["compatibility"] for item in search.json())

    services = client.get("/api/services")
    assert services.status_code == 200
    assert len(services.json()) >= 4


def test_create_lead_requires_lgpd_and_valid_phone(tmp_path: Path) -> None:
    client = _make_client(tmp_path)

    bad_consent = client.post(
        "/api/leads",
        json={
            "customer_name": "Carlos Silva",
            "whatsapp": "(81) 99999-1234",
            "interest_type": "Revisão / Oficina",
            "moto_model": "Avelloz AZ125",
            "notes": "Troca de óleo",
            "lgpd_consent": False,
        },
    )
    assert bad_consent.status_code == 422

    bad_phone = client.post(
        "/api/leads",
        json={
            "customer_name": "Carlos Silva",
            "whatsapp": "123",
            "interest_type": "Revisão / Oficina",
            "moto_model": "Avelloz AZ125",
            "notes": "Troca de óleo",
            "lgpd_consent": True,
        },
    )
    assert bad_phone.status_code == 422

    ok = client.post(
        "/api/leads",
        json={
            "customer_name": "Carlos Silva",
            "whatsapp": "(81) 99999-1234",
            "interest_type": "Revisão / Oficina",
            "moto_model": "Avelloz AZ125",
            "notes": "Revisão dos 5.000 km",
            "lgpd_consent": True,
        },
    )
    assert ok.status_code == 201
    assert ok.headers.get("Cache-Control") == "no-store"
    data = ok.json()
    assert data["masked_whatsapp"].endswith("1234")
    assert "*" in data["masked_whatsapp"]
