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

## 2. Publicar na Cloudflare Pages (`jurisflow360@gmail.com`)
### Opção A — Integração automática via GitHub (Recomendada)
1. Acesse o painel da Cloudflare (`Workers & Pages` -> `Create` -> `Pages` -> `Connect to Git`).
2. Selecione o repositório `apex-moto-garage` na conta `jurisflow360@gmail.com`.
3. Configure o build:
   - **Framework preset:** `Vite`
   - **Root directory:** `frontend`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Clique em **Save and Deploy**.

### Opção B — Deploy direto via CLI (`npx wrangler`)
```powershell
cd c:\Users\Pedro\OneDrive\Desktop\apex-moto-garage\frontend
npx wrangler login
npx wrangler pages deploy dist --project-name apex-moto-garage
```

## 3. Personalização Antes de Apresentar ao Dono da Loja
Edite apenas o arquivo `frontend/src/config/siteConfig.ts` para alterar:
- Nome comercial (`brandName`), cidade/endereço, horário e número real de WhatsApp (`whatsappNumber` e `whatsappDisplay`).
