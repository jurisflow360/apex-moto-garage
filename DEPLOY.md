# Guia de Publicação — GitHub & Cloudflare Pages (`jurisflow360@gmail.com`)

Este repositório (`apex-moto-garage`) é **100% isolado** de `projeto-x`.

## 1. Subir para o GitHub (`jurisflow360@gmail.com`)
1. Crie um novo repositório vazio no GitHub (ex.: `apex-moto-garage`) logado na conta `jurisflow360@gmail.com`.
2. Conecte e envie a branch `main`:
   ```powershell
   cd c:\Users\Pedro\OneDrive\Desktop\apex-moto-garage
   git remote add origin https://github.com/<SEU_USUARIO>/apex-moto-garage.git
   git push -u origin main
   ```

## 2. Publicado na Cloudflare (`jurisflow360@gmail.com`)
- **URL ao vivo (Workers Static Assets via `cf deploy`)**: `https://apex-moto-garage-web.jurisflow360.workers.dev`
- **Comando de atualização**:
  ```powershell
  cd c:\Users\Pedro\OneDrive\Desktop\apex-moto-garage\frontend
  npm run deploy
  ```

### Alternativa — Integração automática via Cloudflare Pages + GitHub
1. Acesse o painel da Cloudflare (`Workers & Pages` -> `Create` -> `Pages` -> `Connect to Git`).
2. Selecione o repositório `jurisflow360/apex-moto-garage` na conta `jurisflow360@gmail.com`.
3. Configure o build:
   - **Framework preset:** `Vite`
   - **Root directory:** `frontend`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Clique em **Save and Deploy**.

## 3. Personalização Antes de Apresentar ao Dono da Loja
Edite apenas o arquivo `frontend/src/config/siteConfig.ts` para alterar:
- Nome comercial (`brandName`), cidade/endereço, horário e número real de WhatsApp (`whatsappNumber` e `whatsappDisplay`).
