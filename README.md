<a href="https://www.santicode.com.br"><img src="public/images/marca/compartilhamento.png" width="100%" alt="santicode: sites e sistemas, do clique à venda"></a>

<h1 align="center">santicode</h1>

<p align="center">Site da santicode, que cria sites, lojas virtuais e sistemas pra comércio. Os projetos aparecem funcionando, com acabamento, tela e preço que mudam na hora.</p>

<p align="center">
  <a href="https://www.santicode.com.br"><img src="https://img.shields.io/badge/Abrir%20o%20site-ffc91a?style=for-the-badge" alt="Abrir o site"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js%2016-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 16">
  <img src="https://img.shields.io/badge/React%2019-20232a?style=flat-square&logo=react&logoColor=white" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-3178c6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind%20CSS%204-0b1120?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel">
</p>

## O que tem no site

- **Projetos pra mexer:** no Orçamento Vivo dá pra trocar o acabamento da cozinha e ver de dia ou de noite, com o preço junto.
- **Link direto pra cada projeto:** `/#encaixe`, por exemplo, já abre no projeto certo.
- **WhatsApp com a mensagem pronta:** o cliente chega dizendo o que quer.
- **Avaliações só de verdade:** a seção fica escondida até existirem três avaliações reais no Google.

<table>
  <tr>
    <td width="50%"><img src="public/images/projetos/cozinha-grafite-dia.webp" alt="Orçamento Vivo com acabamento grafite, de dia"><br><sub>Orçamento Vivo, de dia</sub></td>
    <td width="50%"><img src="public/images/projetos/cozinha-grafite-noite.webp" alt="Orçamento Vivo com acabamento grafite, de noite"><br><sub>Orçamento Vivo, de noite</sub></td>
  </tr>
</table>

## Os projetos

| Projeto | O que faz | Código |
|---|---|---|
| Orçamento Vivo | Propostas em 3D pra marcenaria | [orcamento-vivo](https://github.com/manosanti/orcamento-vivo) |
| Encaixe | Agenda de clínica que preenche horário cancelado | [encaixe](https://github.com/manosanti/encaixe) |
| Tá Pronto? | Ordem de serviço em formato de conversa | [ta-pronto](https://github.com/manosanti/ta-pronto) |

## Por dentro

- **Quase tudo sai pronto do servidor:** só o carrossel de projetos e o aviso de cookies rodam JavaScript próprio no navegador. O resto é Server Component.
- **Sem biblioteca de interface:** além de Next.js e React, a única dependência é o pacote de ícones.
- **SEO:** sitemap, robots, manifest, imagem de compartilhamento e dados estruturados da empresa pro Google.
- **Medição com permissão:** o Google Analytics só carrega depois que o visitante aceita, e só em santicode.com.br. Conta as visitas e os cliques no WhatsApp e no e-mail (`src/lib/analytics.ts`).
- **Conteúdo separado da tela:** textos e projetos ficam em `src/content`, e os dados da empresa em `src/lib/site.ts`.
- **Animação respeita quem prefere menos movimento** (`prefers-reduced-motion`).

| Pasta | O que tem |
|---|---|
| `src/app` | página, metadados, sitemap e manifest |
| `src/components/home` | seções da home |
| `src/content` | textos, projetos e avaliações |
| `src/lib/site.ts` | dados da empresa e SEO |

## Rodar no seu computador

```bash
npm install
npm run dev
```

Abre em http://localhost:3000.

## Licença

Copyright (c) 2026 Lucas Santiago. Todos os direitos reservados. O código está público pra leitura e avaliação. Uso, cópia, modificação e distribuição dependem de autorização por escrito.
