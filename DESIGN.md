# DESIGN.md — Apex Moto Garage

## Atmosphere
- **Density**: 5/10 (equilibrado entre vitrine editorial e catálogo técnico)
- **Variance**: 7/10 (hero assimétrico, bento grid de serviços, cartões 3D na vitrine Avelloz)
- **Motion**: 6/10 (microinterações GPU via `transform`/`opacity` estilo React Bits, respeitando `prefers-reduced-motion`)

## Calibrated Color Palette
- **Asphalt Base (`--bg-base`)**: `#0B0D10` — Fundo principal (sem `#000000` puro).
- **Carbon Surface (`--bg-surface`)**: `#13171E` — Cards, formulários e seções alternadas.
- **Elevated Steel (`--bg-elevated`)**: `#1A202A` — Hover states e badges técnicos.
- **Ignition Orange (`--accent`)**: `#FF5A1F` — Único acento vibrante para CTAs, indicadores de status e destaques.
- **Bone White (`--text-primary`)**: `#F4F5F7` — Títulos e leitura principal (contraste > 14:1 sobre `#0B0D10`).
- **Titanium Gray (`--text-muted`)**: `#9CA4B2` — Subtítulos e descrições secundárias.
- **Hairline Border (`--border-subtle`)**: `rgba(255, 255, 255, 0.09)` — Divisórias limpas.

## Typography
- **Display**: `Chakra Petch` (600/700, tracking apertado, identidade automotiva/técnica).
- **Body**: `Plus Jakarta Sans` (400/500/600, base 16px, line-height 1.55).
- **Technical Specs / Prices**: `JetBrains Mono` (500/600, cilindrada, códigos e valores).

## Rules & Anti-Patterns
- Sem ícones por emoji na UI (usar exclusivamente ícones SVG `lucide-react`).
- Alvos de toque mínimos de `44px` em botões e filtros.
- Zero overflow horizontal em `375px`, `768px`, `1024px`, `1440px`.
- Sem gradientes roxo/azul genéricos ou setas saltitantes de "scroll down".
