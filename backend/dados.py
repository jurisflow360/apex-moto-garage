"""Dados iniciais da loja (motos Avelloz, peças, serviços e FAQ) em listas simples."""

MOTOS = [
    {
        "id": "az1",
        "name": "Avelloz AZ1 50cc",
        "category": "Ciclomotor Urbano",
        "cc": "49 cc",
        "image": "/images/az1-50cc.jpg",
        "highlight": "Economia máxima para o dia a dia, partida elétrica e câmbio semiautomático.",
        "price_from": "Consulte condições",
        "specs": ["49 cc • 4 tempos", "Partida elétrica + pedal", "Baixo consumo urbano"],
    },
    {
        "id": "az125",
        "name": "Avelloz AZ125 Alfa",
        "category": "Street / Trabalho",
        "cc": "125 cc",
        "image": "/images/az125-alfa.jpg",
        "highlight": "Agilidade no trânsito, painel completo e manutenção acessível com peças em estoque.",
        "price_from": "Consulte condições",
        "specs": ["125 cc • 5 marchas", "Freio a disco dianteiro", "Ideal para uso diário"],
    },
    {
        "id": "az160",
        "name": "Avelloz AZ160 Xtreme",
        "category": "Trail / Aventura",
        "cc": "160 cc",
        "image": "/images/az160-xtreme.jpg",
        "highlight": "Suspensão elevada para asfalto irregular, estradas de terra e entrega robusta.",
        "price_from": "Consulte condições",
        "specs": ["160 cc • Curso longo", "Suspensão reforçada", "Visual trail esportivo"],
    },
    {
        "id": "az170",
        "name": "Avelloz AZ170 Bravo",
        "category": "Utilitária / Força",
        "cc": "170 cc",
        "image": "/images/az170-bravo.jpg",
        "highlight": "Torque extra para subidas, trabalho pesado e autonomia estendida.",
        "price_from": "Consulte condições",
        "specs": ["170 cc • Alto torque", "Chassi reforçado", "Pronta para trabalho"],
    },
]

PECAS = [
    {"id": "kit-relacao-125", "name": "Kit Relação Aço 1045 Temperado", "category": "Transmissão", "compatibility": "Avelloz AZ125 / CG / Factor", "price_label": "A partir de R$ 119,90", "in_stock": True},
    {"id": "oleo-motul-10w40", "name": "Óleo Sintético / Semissintético 10W-40", "category": "Lubrificantes", "compatibility": "Motores 4T 50cc a 300cc", "price_label": "A partir de R$ 48,00", "in_stock": True},
    {"id": "pastilha-freio-ceramica", "name": "Jogo de Pastilhas & Lonas de Freio", "category": "Freios", "compatibility": "Avelloz, Honda e Yamaha", "price_label": "A partir de R$ 39,90", "in_stock": True},
    {"id": "bateria-selada-5ah", "name": "Bateria Selada AGM 5Ah / 7Ah", "category": "Elétrica", "compatibility": "AZ1 50cc, Biz, Titan, Fazer", "price_label": "A partir de R$ 149,00", "in_stock": True},
    {"id": "pneu-sport-90-90-18", "name": "Pneu Traseiro & Dianteiro Sem Câmara", "category": "Pneus", "compatibility": "Aros 14, 17 e 18", "price_label": "A partir de R$ 189,00", "in_stock": True},
    {"id": "kit-cilindro-pistao", "name": "Kit Cilindro, Pistão e Anéis Original", "category": "Motor", "compatibility": "Linha Avelloz & Baixa Cilindrada", "price_label": "Sob consulta", "in_stock": True},
]

SERVICOS = [
    {"id": "revisao-geral", "title": "Revisão Completa de Segurança", "duration": "~2h30", "description": "Inspeção de freios, transmissão, suspensão, velas, filtros, regulagem de válvulas e reaperto geral.", "price_from": "A partir de R$ 150,00"},
    {"id": "troca-oleo-express", "title": "Troca de Óleo & Filtros Express", "duration": "20 min", "description": "Substituição rápida com lubrificantes originais e checagem gratuita de calibragem e corrente.", "price_from": "Mão de obra inclusa"},
    {"id": "eletrica-injecao", "title": "Diagnóstico Elétrico & Injeção", "duration": "~1h30", "description": "Teste de estator, regulador, chicote, bateria e limpeza/equalização de bico e TBI.", "price_from": "Sob avaliação"},
    {"id": "motor-cambio", "title": "Retífica de Motor & Câmbio", "duration": "1–3 dias", "description": "Serviço técnico com peças de procedência garantida, torquímetro e garantia de bancada.", "price_from": "Orçamento sem compromisso"},
]

FAQS = [
    {"q": "Vocês têm peças de reposição para motos Avelloz a pronta entrega?", "a": "Sim. Mantemos estoque contínuo de itens de desgaste rápido (freios, relação, cabos, carenagens, filtros e elétrica) para toda a linha Avelloz, além de Honda e Yamaha."},
    {"q": "Preciso agendar para fazer troca de óleo ou revisão?", "a": "A troca de óleo express é feita por ordem de chegada em cerca de 20 minutos. Para revisões completas ou elétrica, recomendamos o pré-agendamento aqui pelo site."},
    {"q": "Como funciona a simulação de compra da Avelloz 0km?", "a": "Você seleciona o modelo de interesse na vitrine e envia seus dados pelo formulário ou WhatsApp. Nossa equipe retorna com opções de pagamento à vista, cartão ou financiamento."},
    {"q": "As peças instaladas na oficina possuem garantia?", "a": "Sim. Todas as peças novas e serviços executados pela nossa bancada acompanham nota/ordem de serviço e garantia de procedência."},
]
