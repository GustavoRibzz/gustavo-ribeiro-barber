# Gustavo Ribeiro — Barbeiro em Anápolis

Landing page estática (página única de links) de Gustavo Ribeiro, barbeiro na Barbearia Olliver's, em Anápolis - GO.

- React + Vite + TypeScript + Tailwind CSS (TanStack Start, com a página gerada como HTML estático no build)
- Sem backend, sem login, sem banco de dados e sem serviços pagos

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Nome, frase, endereço e links (agenda, WhatsApp, Instagram, mapa) | `src/data/profile.ts` |
| Foto de perfil | `src/data/profile.ts` (`profilePhotoUrl`) |
| Cores e fontes | `src/styles.css` |
| Layout da página | `src/routes/index.tsx` |

### Foto de perfil

A foto real ainda não está no projeto: a página mostra um espaço circular com as iniciais "GR".
Para usar a foto, salve o arquivo em `src/assets/` (por exemplo `gustavo.jpg`) e, em `src/data/profile.ts`:

```ts
import photo from "@/assets/gustavo.jpg";

export const profilePhotoUrl: string | null = photo;
```

## Rodar localmente

Requer Node.js 22 ou mais recente.

```sh
npm install
npm run dev      # servidor de desenvolvimento
npm run lint     # verificação de código
npm test         # testes dos links
npm run build    # build de produção
```

## Publicar no GitHub

Nada disto está configurado ainda; depende da sua conta e autorização.

1. Crie um repositório vazio no GitHub.
2. Envie o código:

```sh
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
git push -u origin main
```

Se o projeto estiver no Lovable, também é possível conectar o GitHub pelo próprio editor, que cria o repositório e mantém tudo sincronizado.

## Publicar no Cloudflare Pages

Também não está configurado; depende da sua conta Cloudflare e da autorização de acesso ao repositório.

1. No painel da Cloudflare: **Workers & Pages → Create → Pages → Connect to Git** e escolha o repositório.
2. Configure o build:

| Campo | Valor |
| --- | --- |
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Variável de ambiente | `NODE_VERSION` = `22` |

3. Salve e faça o deploy. Cada `git push` na branch principal gera uma nova publicação.

### Como o build funciona

`npm run build` gera a página como HTML estático. Durante o build no Cloudflare Pages (que define `CF_PAGES=1`), o script `scripts/pages-output.mjs` deixa em `dist/` apenas o site estático (`index.html`, `assets/`, `_headers`, `favicon.ico`, `robots.txt`).

Fora do Cloudflare Pages, o mesmo comando deixa o site estático em `dist/client/`. Para reproduzir localmente o resultado do Pages:

```sh
CF_PAGES=1 npm run build
npx serve dist
```

## Links da página

- Agendamento (botão principal): https://gustavoribzz.tuaagenda.app/
- WhatsApp: https://wa.me/5562991735021
- Instagram: https://www.instagram.com/gustavoribz/
- Como chegar: busca no Google Maps com o endereço completo codificado
