# SITE.md — Apex Moto Garage (Avaliação 2B)

## 1. Core Identity
- **Project Name**: Apex Moto Garage *(configurável em `frontend/src/config/siteConfig.js`)*
- **Mission**: Web app educacional em dupla (React + React Router + Axios + FastAPI simples) para loja de moto peças, oficina especializada e revenda Avelloz, com acabamento visual moderno inspirado no React Bits.
- **Target Audience**: Motociclistas urbanos, entregadores, clientes Avelloz e avaliação acadêmica (Construção de Sites II).

## 2. Live Sitemap (6 Rotas `react-router-dom`)
- `/` — `HomePage` (Hero `MoltenMetal` em chamas modernas, `BlurText`, `MarqueeLoop`, `CountUp`, `SpotlightCard`)
- `/avelloz` — `MotosPage` (consumo Axios + `TiltedCard`)
- `/pecas` — `PecasPage` (consumo Axios + filtros e busca)
- `/oficina` — `OficinaPage` (consumo Axios + `SpotlightCard`)
- `/agendamento` — `AgendamentoPage` (validação LGPD + `axios.post` / WhatsApp)
- `/sobre` — `SobrePage` (história da loja/dupla + FAQ via Axios)
