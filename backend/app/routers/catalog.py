"""Dados de catálogo (motos Avelloz e peças) e endpoints de consulta."""

from fastapi import APIRouter, Query
from app.schemas import MotoModelOut, PartItemOut, ServiceItemOut

router = APIRouter(prefix="/api", tags=["catalog"])

AVELLOZ_MODELS: list[MotoModelOut] = [
    MotoModelOut(
        id="az1",
        name="Avelloz AZ1 50cc",
        category="Ciclomotor Urbano",
        cc="49 cc",
        highlight="Economia máxima para o dia a dia, partida elétrica e câmbio semiautomático.",
        price_from="Consulte condições",
        specs=["49 cc • 4 tempos", "Partida elétrica + pedal", "Baixo consumo urbano"],
    ),
    MotoModelOut(
        id="az125",
        name="Avelloz AZ125 Alfa",
        category="Street / Trabalho",
        cc="125 cc",
        highlight="Agilidade no trânsito, painel completo e manutenção acessível com peças em estoque.",
        price_from="Consulte condições",
        specs=["125 cc • 5 marchas", "Freio a disco dianteiro", "Ideal para uso diário"],
    ),
    MotoModelOut(
        id="az160",
        name="Avelloz AZ160 Xtreme",
        category="Trail / Aventura",
        cc="160 cc",
        highlight="Suspensão elevada para asfalto irregular, estradas de terra e entrega robusta.",
        price_from="Consulte condições",
        specs=["160 cc • Curso longo", "Suspensão reforçada", "Visual trail esportivo"],
    ),
    MotoModelOut(
        id="az170",
        name="Avelloz AZ170 Bravo",
        category="Utilitária / Força",
        cc="170 cc",
        highlight="Torque extra para subidas, trabalho pesado e autonomia estendida.",
        price_from="Consulte condições",
        specs=["170 cc • Alto torque", "Chassi reforçado", "Pronta para trabalho"],
    ),
]

PARTS_CATALOG: list[PartItemOut] = [
    PartItemOut(
        id="kit-relacao-125",
        name="Kit Relação Aço 1045 Temperado",
        category="Transmissão",
        compatibility="Avelloz AZ125 / CG / Factor",
        price_label="A partir de R$ 119,90",
    ),
    PartItemOut(
        id="oleo-motul-10w40",
        name="Óleo Sintético / Semissintético 10W-40",
        category="Lubrificantes",
        compatibility="Motores 4T 50cc a 300cc",
        price_label="A partir de R$ 48,00",
    ),
    PartItemOut(
        id="pastilha-freio-ceramica",
        name="Jogo de Pastilhas & Lonas de Freio",
        category="Freios",
        compatibility="Avelloz, Honda e Yamaha",
        price_label="A partir de R$ 39,90",
    ),
    PartItemOut(
        id="bateria-selada-5ah",
        name="Bateria Selada AGM 5Ah / 7Ah",
        category="Elétrica",
        compatibility="AZ1 50cc, Biz, Titan, Fazer",
        price_label="A partir de R$ 149,00",
    ),
    PartItemOut(
        id="pneu-sport-90-90-18",
        name="Pneu Traseiro & Dianteiro Sem Câmara",
        category="Pneus",
        compatibility="Aros 14, 17 e 18",
        price_label="A partir de R$ 189,00",
    ),
    PartItemOut(
        id="kit-cilindro-pistao",
        name="Kit Cilindro, Pistão e Anéis Original",
        category="Motor",
        compatibility="Linha Avelloz & Baixa Cilindrada",
        price_label="Sob consulta",
    ),
]

WORKSHOP_SERVICES: list[ServiceItemOut] = [
    ServiceItemOut(
        id="revisao-geral",
        title="Revisão Completa de Segurança",
        duration="~2h30",
        description="Inspeção de freios, transmissão, suspensão, velas, filtros, regulagem de válvulas e reaperto geral.",
        price_from="A partir de R$ 150,00",
    ),
    ServiceItemOut(
        id="troca-oleo-express",
        title="Troca de Óleo & Filtros Express",
        duration="20 min",
        description="Substituição rápida com lubrificantes originais e checagem gratuita de calibragem e corrente.",
        price_from="Mão de obra inclusa",
    ),
    ServiceItemOut(
        id="eletrica-injecao",
        title="Diagnóstico Elétrico & Injeção",
        duration="~1h30",
        description="Teste de estator, regulador, chicote, bateria e limpeza/equalização de bico e TBI.",
        price_from="Sob avaliação",
    ),
    ServiceItemOut(
        id="motor-cambio",
        title="Retífica de Motor & Câmbio",
        duration="1–3 dias",
        description="Serviço técnico com peças de procedência garantida, torquímetro e garantia de bancada.",
        price_from="Orçamento sem compromisso",
    ),
]


@router.get("/motos", response_model=list[MotoModelOut])
def list_motos() -> list[MotoModelOut]:
    """Lista os modelos Avelloz em destaque na vitrine."""
    return AVELLOZ_MODELS


@router.get("/catalog", response_model=list[PartItemOut])
def list_parts(
    category: str | None = Query(default=None, description="Filtrar por categoria de peça"),
    q: str | None = Query(default=None, max_length=60, description="Busca por nome ou compatibilidade"),
) -> list[PartItemOut]:
    """Retorna peças e acessórios com filtro opcional por categoria e termo de busca."""
    items = PARTS_CATALOG
    if category and category != "Todas":
        items = [item for item in items if item.category.lower() == category.lower()]
    if q:
        needle = q.strip().lower()
        items = [
            item
            for item in items
            if needle in item.name.lower() or needle in item.compatibility.lower()
        ]
    return items


@router.get("/services", response_model=list[ServiceItemOut])
def list_services() -> list[ServiceItemOut]:
    """Lista os serviços oferecidos pela oficina especializada."""
    return WORKSHOP_SERVICES
