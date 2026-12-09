# Apex Moto Garage — React, React Router, Axios & FastAPI

Aplicação web desenvolvida **em dupla** por **Pedro Henrique & Samuel Nascimento** (Avaliação 2B — Construção de Sites II) para loja de moto peças, oficina especializada e revenda de motos **Avelloz**, com interface moderna, código enxuto em JavaScript/JSX e backend simples em Python **FastAPI**.

- **Site publicado na Cloudflare**: https://apex-moto-garage-web.jurisflow360.workers.dev
- **Repositório GitHub**: https://github.com/jurisflow360/apex-moto-garage

---

## 1. Estrutura do Projeto (Arquivos Curtos e Simples)

```text
apex-moto-garage/
├── frontend/
│   ├── public/data/            # Dados JSON consumidos via Axios (200 OK no modo estático)
│   │   ├── motos.json
│   │   ├── pecas.json
│   │   ├── servicos.json
│   │   └── faq.json
│   └── src/
│       ├── components/         # Navbar, Footer e componentes React Bits
│       ├── config/             # siteConfig.js (dados editáveis da loja e dupla)
│       ├── pages/              # 6 páginas reais roteadas com react-router-dom
│       └── services/api.js     # Cliente Axios centralizado (FastAPI ou JSON estático)
└── backend/
    ├── dados.py                # Listas simples de motos, peças, serviços e FAQ
    ├── main.py                 # API FastAPI básica com CORS e SQLite parametrizado
    └── tests/test_api.py       # Testes automatizados com pytest
```

---

## 2. Rotas da Aplicação (`react-router-dom`) — 6 Páginas

1. **`/` (`HomePage.jsx`)**: Página inicial com fundo animado em chamas modernas (**Molten Metal**), marcas parceiras e números da oficina.
2. **`/avelloz` (`MotosPage.jsx`)**: Vitrine de modelos Avelloz carregada via `axios.get`.
3. **`/pecas` (`PecasPage.jsx`)**: Catálogo de moto peças carregado via `axios.get` com filtro por categoria (`.filter()`) e busca.
4. **`/oficina` (`OficinaPage.jsx`)**: Serviços de oficina especializada carregados via `axios.get`.
5. **`/agendamento` (`AgendamentoPage.jsx`)**: Formulário com validação LGPD que envia via `axios.post` para o FastAPI (ou gera resumo direto para o WhatsApp).
6. **`/sobre` (`SobrePage.jsx`)**: Informações da loja, proposta da dupla e FAQ carregado via `axios.get`.

---

## 3. Consumo de Dados com Axios (`src/services/api.js`)

O projeto usa **Axios** (`axios.create`, `async/await` e `try/catch`) em todas as páginas de listagem com estados de carregamento (`carregando`) e tratamento de erro (`erro`):
- Se `VITE_API_URL` estiver configurada (ex.: `http://localhost:8000`), o Axios consome a API **FastAPI** (`/api/motos`, `/api/catalog`, `/api/services`, `/api/faq`, `POST /api/leads`).
- Sem servidor Python externo (como na publicação na Cloudflare), o Axios consome automaticamente os arquivos em `public/data/*.json`, garantindo respostas **HTTP 200 OK** no inspetor de rede (`Network`).

---

## 4. Efeitos Visuais Avançados — React Bits (`https://reactbits.dev/`)

Para unir código didático com acabamento visual profissional de alto impacto, utilizamos componentes inspirados e adaptados do **React Bits**:

1. **`Molten Metal` (`https://reactbits.dev/backgrounds/molten-metal`)** — `src/components/reactbits/MoltenMetal.jsx`
   - **O que faz**: Renderiza um shader **WebGL2** de filamentos líquidos incandescentes com núcleo luminoso.
   - **Como usamos**: Aplicado no fundo do Hero da página inicial em modo **`ember`** com paleta de **chamas modernas** (`#FF3B00`, `#FF7A18`, `#FFB703` e núcleo `#FFF4DC`). Os filamentos aquecem ao passar o mouse e disparam clarões (`flareOnClick`) ao clicar, respeitando automaticamente `prefers-reduced-motion`.
2. **`BlurText`** — `src/components/reactbits/BlurText.jsx`
   - Revela o título principal palavra por palavra com transição suave de desfoque para nitidez.
3. **`TiltedCard`** — `src/components/reactbits/TiltedCard.jsx`
   - Dá inclinação 3D suave conforme a posição do mouse nos cards das motos Avelloz (desativado automaticamente em telas touch).
4. **`SpotlightCard`** — `src/components/reactbits/SpotlightCard.jsx`
   - Projeta um foco de luz radial acompanhando o cursor sobre os cards de serviço e atalhos da página inicial.
5. **`CountUp`** — `src/components/reactbits/CountUp.jsx`
   - Anima os contadores numéricos da oficina (`1.200+`, `4.500+`, `20 min`, `100%`) quando entram na tela via `IntersectionObserver`.
6. **`MarqueeLoop`** — `src/components/reactbits/MarqueeLoop.jsx`
   - Faixa contínua infinita exibindo marcas atendidas (Avelloz, Motul, Pirelli, DID, NGK, etc.).
7. **`ShinyText`** — `src/components/reactbits/ShinyText.jsx`
   - Aplica um feixe de brilho metálico/ígneo deslizante (`background-clip: text`) nos selos de destaque da página inicial e da vitrine Avelloz.
8. **`StarBorder`** — `src/components/reactbits/StarBorder.jsx`
   - Cria uma borda orbital luminosa em gradiente cônico com tom de brasa ao redor do botão principal de agendamento no Hero.
9. **`AnimatedContent`** — `src/components/reactbits/AnimatedContent.jsx`
   - Anima a entrada dos cards ao entrar na tela com `IntersectionObserver`, respeitando `prefers-reduced-motion`.

---

## 5. Como Rodar Localmente

### Frontend (React + Vite + Axios + React Router)
```powershell
cd frontend
npm install
npm run dev
```
Acesse `http://localhost:5173`.

### Backend Opcional (Python + FastAPI Simples)
```powershell
cd backend
uv sync
uv run uvicorn main:app --reload --port 8000
```
- Swagger UI: `http://localhost:8000/docs`
- Testes: `uv run pytest -v`
- Para ligar o frontend ao backend local, crie `frontend/.env` com `VITE_API_URL=http://localhost:8000`.
