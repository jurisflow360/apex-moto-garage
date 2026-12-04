# SITE.md — Apex Moto Garage

## 1. Core Identity
- **Project Name**: Apex Moto Garage *(nome editável em `frontend/src/config/siteConfig.ts` para personalização comercial)*
- **Mission**: Landing page de alta conversão e catálogo interativo para loja de moto peças, oficina mecânica especializada e revenda autorizada de motos **Avelloz**, integrada a uma API **FastAPI** educacional/comercial.
- **Target Audience**: Motociclistas urbanos, entregadores, donos de motos Avelloz e compradores da primeira moto/ciclomotor na região.
- **Voice**: Direta, confiável, técnica na medida certa e orientada à solução rápida pelo WhatsApp.

## 2. Visual Language Vibe
- **Keywords**: Industrial, Precisão Mecânica, Alta Energia.

## 3. Architecture & File Structure
- `frontend/` — SPA React + TypeScript + Vite (deploy no **Cloudflare Pages**).
- `backend/` — API REST **FastAPI** + Pydantic v2 + SQLite (estudo e integração via `VITE_API_URL`, com fallback estático transparente no frontend).

## 4. Live Sitemap
- [x] `/` — Landing Page completa:
  - Hero Assimétrico (Peças + Oficina + Avelloz)
  - Vitrine Avelloz (`AZ1 50cc`, `AZ125 Alfa`, `AZ160 Xtreme`, `AZ170 Bravo`)
  - Catálogo de Peças & Acessórios com filtro e busca
  - Serviços de Oficina + Contadores + Pré-Agendamento / Orçamento (FastAPI + WhatsApp)
  - Marcas Parceiras, FAQ, Localização e Rodapé LGPD
