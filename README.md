# Aventuras do Rafa — GitHub Pages + Cloudflare (PIN)

O site (`index.html`) fica no GitHub Pages. O progresso e o histórico ficam num Cloudflare Worker + KV, protegidos por um PIN.

## 1. Site no GitHub
1. Cria um repositório `aventuras-do-rafa` (pode ser privado se tiveres plano que o permita; Pages grátis exige público).
2. Carrega o `index.html` para a raiz.
3. Settings → Pages → Deploy from a branch → `main` / root.
4. O endereço fica `https://UTILIZADOR.github.io/aventuras-do-rafa/`.

## 2. Backend na Cloudflare
```
npm i -g wrangler
wrangler login
cd worker
wrangler kv namespace create RAFA     # copia o id para o wrangler.toml
# edita wrangler.toml: id do KV e ALLOWED_ORIGIN (https://UTILIZADOR.github.io)
wrangler secret put PIN               # escreve o PIN (4 a 6 dígitos)
wrangler deploy                       # devolve https://aventuras-do-rafa.SUBDOMINIO.workers.dev
```
(Em wrangler antigo o comando é `wrangler kv:namespace create RAFA`.)

## 3. Ligar o site ao Worker
O `index.html` já traz `var API="https://silent-king-b8ad.diogoplour.workers.dev";`. Se mudares o Worker, altera essa linha.

## 4. Testar
- O site abre direto, sem PIN. O PIN só é pedido quando tocas em Para os pais → "Ligar à nuvem com PIN".
- Depois de ligado, aparece "☁️ Guardado na nuvem" e o aparelho lembra o PIN.
- Joga uma ronda, liga o outro aparelho com o mesmo PIN: o progresso aparece.
- Painel "Para os pais": últimas sessões.

Notas: 5 PINs errados por hora e por IP bloqueiam a tentativa. A escrita com leitura por Claude só funciona dentro do claude.ai; fora, usa o traçado.
