# Apex Moto Garage — Landing Page + API FastAPI

Projeto estudantil desenvolvido com **React + TypeScript + Vite + CSS** no frontend (pronto para deploy no **Cloudflare Pages**) e **FastAPI (Python)** no backend, inspirado no segmento de lojas de moto peças, oficina especializada e revenda de motos **Avelloz** (com identidade própria e facilmente editável em `frontend/src/config/siteConfig.ts`).

## Estrutura do Repositório
```text
apex-moto-garage/
├── SITE.md              # Constituição e mapa do site
├── DESIGN.md            # Sistema visual, paleta e tipografia
├── frontend/            # React + TypeScript + Vite (Cloudflare Pages)
└── backend/             # API REST em FastAPI + Pydantic v2 + SQLite
```

## Como Rodar Localmente

### 1. Backend (FastAPI com `uv`)
```powershell
cd backend
uv sync
uv run uvicorn app.main:app --reload --port 8000
```
- Documentação Swagger automática: `http://localhost:8000/docs`
- Rodar testes automatizados: `uv run pytest`

### 2. Frontend (React + TypeScript)
```powershell
cd frontend
npm install
npm run dev
```
- Acesse `http://localhost:5173`.
- Para conectar o frontend à API local, crie `frontend/.env` com `VITE_API_URL=http://localhost:8000`.
- Sem servidor Python externo (ex.: no Cloudflare Pages), o frontend opera com dados locais e envia o resumo formatado direto para o WhatsApp.

## Deploy no Cloudflare Pages
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Root directory:** `frontend`
