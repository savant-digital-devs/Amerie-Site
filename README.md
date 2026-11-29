<div align="center">

# Ameriê

**Site institucional da Ameriê, agência de marketing digital.**

Estratégia, branding, campanhas, redes sociais e direção criativa, apresentados em um site rápido, animado e fácil de manter.

![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-13-e84393?logo=framer&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)

</div>

---

## Sumário

- [Visão geral](#visão-geral)
- [Páginas](#páginas)
- [Stack](#stack)
- [Começando](#começando)
- [Scripts](#scripts)
- [Variáveis de ambiente](#variáveis-de-ambiente)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Como editar o conteúdo](#como-editar-o-conteúdo)
- [Identidade visual](#identidade-visual)
- [Captura de leads](#captura-de-leads)
- [Deploy](#deploy)
- [Pendências conhecidas](#pendências-conhecidas)

## Visão geral

Aplicação de página única (SPA) em React, sem backend próprio. Todo o texto do site mora em arquivos de dados dentro de `src/data`, separado dos componentes, então trocar um título, um serviço ou um case não exige mexer em layout.

Destaques:

- **Navegação por rotas** com React Router: home, cases, detalhe de case, serviços, quem somos e contato.
- **Animações de entrada no scroll** com Framer Motion, centralizadas no componente `Reveal`.
- **Cursor customizado** no desktop, com o símbolo da marca.
- **Captura de leads direto no Google Sheets**, via Google Apps Script.
- **Botão flutuante de WhatsApp** em todas as páginas.
- **Marca com fallback**: se o arquivo de logo ou de cursor ainda não existir, o site mostra a versão em texto e nada quebra.

## Páginas

- `/` — Home: hero com vídeo, diferenciais, sobre, serviços, portfólio e contato rápido.
- `/cases` — Lista de cases.
- `/cases/:slug` — Detalhe de um case (desafio, solução, resultados e peças).
- `/o-que-fazemos` — Serviços da agência.
- `/quem-somos` — História, números e equipe.
- `/contato` — Formulário de contato completo.

## Stack

- **[Vite 8](https://vite.dev)** como bundler e servidor de desenvolvimento
- **[React 19](https://react.dev)** com **TypeScript 6**
- **[Tailwind CSS 4](https://tailwindcss.com)** pelo plugin `@tailwindcss/vite`
- **[Framer Motion](https://motion.dev)** para animações
- **[React Router 7](https://reactrouter.com)** para as rotas
- **[lucide-react](https://lucide.dev)** para os ícones
- **[oxlint](https://oxc.rs/docs/guide/usage/linter)** para o lint

## Começando

Pré-requisitos: Node.js 20 ou superior e npm.

```bash
git clone https://github.com/savant-digital-devs/Amerie-Site.git
cd Amerie-Site
npm install
npm run dev
```

O site sobe em `http://localhost:5173`.

## Scripts

- `npm run dev` — servidor de desenvolvimento com hot reload
- `npm run build` — checagem de tipos (`tsc -b`) e build de produção em `dist/`
- `npm run preview` — serve o build de produção localmente
- `npm run lint` — roda o oxlint

## Variáveis de ambiente

Copie `.env.example` para `.env.local` (já ignorado pelo git) e preencha:

```bash
VITE_LEADS_WEBHOOK_URL=
```

`VITE_LEADS_WEBHOOK_URL` é a URL do Web App do Google Apps Script que grava os leads na planilha. Sem ela o site funciona normalmente, mas os formulários não enviam nada: só registram um aviso no console.

## Estrutura do projeto

```
.
├── public/
│   ├── brand/            logo e cursor da marca (ver README da pasta)
│   └── cases/<slug>/     imagens de cada case (capa, feed, post, números)
├── src/
│   ├── components/       seções e peças reutilizáveis
│   │   ├── Navbar.tsx          navegação fixa, muda ao rolar
│   │   ├── Hero.tsx            abertura com vídeo de fundo
│   │   ├── WhyChooseUs.tsx     diferenciais
│   │   ├── About.tsx           sobre a agência
│   │   ├── Services.tsx        serviços
│   │   ├── Portfolio.tsx       vitrine de cases na home
│   │   ├── Contact.tsx         contato rápido da home
│   │   ├── ContactModal.tsx    popup "Quero saber mais"
│   │   ├── Footer.tsx          rodapé
│   │   ├── Reveal.tsx          animação de entrada no scroll
│   │   ├── CustomCursor.tsx    cursor customizado (desktop)
│   │   ├── BrandLogo.tsx       logo com fallback em texto
│   │   ├── BrandIcons.tsx      ícones de Instagram, LinkedIn e WhatsApp
│   │   ├── ScrollToTop.tsx     volta ao topo a cada troca de rota
│   │   └── WhatsAppButton.tsx  botão flutuante
│   ├── data/             todo o conteúdo do site
│   │   ├── content.ts          navegação, serviços, números, rodapé, assets
│   │   ├── cases.tsx           cases completos
│   │   ├── about.ts            página Quem somos
│   │   └── whatWeDo.ts         página O que fazemos
│   ├── lib/
│   │   └── leads.ts            envio de leads para o Google Sheets
│   ├── pages/            uma página por rota
│   ├── App.tsx           rotas e layout base
│   ├── main.tsx          ponto de entrada
│   └── index.css         tokens de cor, tipografia e estilos globais
├── LEADS_SETUP.md        passo a passo da planilha de leads
└── vercel.json           rewrite das rotas para o index.html
```

## Como editar o conteúdo

Quase toda alteração de texto é feita em `src/data`, sem tocar em componente:

- **Menu, serviços, números e rodapé:** `src/data/content.ts`
- **Cases:** `src/data/cases.tsx`. Para um case novo, adicione o objeto na lista e coloque as imagens em `public/cases/<slug>/`.
- **Quem somos:** `src/data/about.ts`
- **O que fazemos:** `src/data/whatWeDo.ts`
- **Logo e cursor:** solte os arquivos em `public/brand/` com os nomes indicados no README da pasta. Os caminhos ficam em `BRAND_ASSETS`, dentro de `content.ts`.

## Identidade visual

- **Tipografia:** Inter, em títulos e corpo.
- **Gradiente da marca:** `#ffbe71` → `#fb8182` → `#b26ca4` → `#374fb5`, exposto como `--brand-gradient`.
- **Tokens de cor:** definidos como variáveis CSS em `src/index.css` e mapeados para o Tailwind no bloco `@theme`.

## Captura de leads

Os formulários enviam cada lead como uma linha de uma planilha do Google Sheets, usando um Web App do Google Apps Script. Não há backend próprio.

Cada lead leva o campo `origem`, que diz de onde ele veio: `Formulário de Contato`, `Página de Contato`, `Newsletter` ou `Popup - <nome do serviço>`.

O passo a passo para criar a planilha, publicar o script e obter a URL está em [LEADS_SETUP.md](./LEADS_SETUP.md).

## Deploy

O projeto está preparado para a [Vercel](https://vercel.com):

1. Importe o repositório na Vercel. O preset Vite é detectado sozinho (build `npm run build`, saída `dist`).
2. Cadastre `VITE_LEADS_WEBHOOK_URL` nas variáveis de ambiente do projeto.
3. Publique.

O `vercel.json` redireciona todas as rotas para o `index.html`, o que permite abrir ou recarregar uma página interna, como `/cases/tem-dende`, sem cair em 404.

## Pendências conhecidas

- **Mídia do hero e da home:** o vídeo do hero, o favicon e algumas imagens ainda são carregados de uma CDN externa (`media.base44.com`). Devem ser trazidos para `public/` antes de o site ir para produção definitiva.
- **Imagens dos cases:** os arquivos em `public/cases/` são mockups em SVG, à espera das peças reais de cada cliente.
- **Conteúdo dos cases:** tudo o que está marcado com `// MOCK` em `src/data/cases.tsx` é texto provisório e precisa ser validado pela Ameriê antes de publicar. Resultados com `ilustrativo: true` aparecem com asterisco e a nota de números em validação. O depoimento só aparece quando houver um real cadastrado.
- **Versão fluida:** a variação com cantos quadrados e trabalhos lado a lado, sem espaçamento, está na branch `feat/versao-fluida`, aguardando a escolha entre as duas versões.
- **Arquivos de marca:** `amerie-logo.svg` e `amerie-cursor.svg` ainda não estão em `public/brand/`; até lá o site usa o fallback.
- **Newsletter:** o cadastro no rodapé está desativado temporariamente.

---

<div align="center">

Desenvolvido por **[Savant](https://github.com/savant-digital-devs)**

</div>
