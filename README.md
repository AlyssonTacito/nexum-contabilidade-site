# NEXUM Contabilidade — site institucional

Site institucional da **NEXUM Contabilidade** (“Contabilidade digital e consultoria empresarial”), com páginas de serviços, segmentos atendidos, blog, simulador de perfil empresarial, dashboard demonstrativo e formulário de contato com envio real de e-mail.

> **Antes de publicar:** todos os contatos (WhatsApp, telefone, e-mail, endereço, redes sociais) são **placeholders**. Os 3 artigos do blog são **conteúdo de exemplo** e a Política de Privacidade é um **modelo** que precisa de revisão jurídica. Veja a [lista de verificação](#lista-de-verificação-antes-de-publicar).

---

## Tecnologias

| Item | Uso |
|---|---|
| [Next.js 16](https://nextjs.org) (App Router, Turbopack) | Framework, rotas, geração estática (SSG), metadados, sitemap, robots e imagem Open Graph |
| React 19 + TypeScript | Componentes e tipagem |
| CSS puro com design tokens (`src/styles`) | Estilos, sem framework de CSS |
| `next/font` (Manrope + Inter) | Fontes auto-hospedadas, sem requisição ao Google no navegador |
| `next/image` | Imagens otimizadas (WebP/AVIF), responsivas e com *lazy loading* |
| [lucide-react](https://lucide.dev) | Ícones |
| [zod](https://zod.dev) | Validação do formulário (mesmo schema no navegador e no servidor) |
| [Resend](https://resend.com) (API REST) | Envio dos e-mails do formulário de contato |
| Gráficos | SVG próprio (sem biblioteca), com tabela acessível para leitores de tela |

## Requisitos

- Node.js **20.9 ou superior** (recomendado: 22 ou 24 LTS)
- npm 10+

## Instalação e execução

```bash
npm install
cp .env.example .env.local   # no Windows (PowerShell): Copy-Item .env.example .env.local
npm run dev                  # http://localhost:3000
```

Outros comandos:

```bash
npm run build   # build de produção (gera as 28 rotas estáticas)
npm run start   # serve o build de produção
npm run lint    # ESLint
```

## Estrutura de pastas

```
public/images/            Fotos do site (substituíveis)
src/
├── app/                  Rotas (App Router)
│   ├── page.tsx          Página inicial
│   ├── sobre/            Sobre nós
│   ├── servicos/         Lista + [slug] (página de cada serviço)
│   ├── para-quem-atendemos/  Lista + [slug] (MEIs, PMEs, prestadores, comércio)
│   ├── conteudos/        Blog (busca + filtros) + [slug] (artigo)
│   ├── contato/          Contato
│   ├── simulador/        Simulador de perfil empresarial
│   ├── dashboard-demonstrativo/
│   ├── politica-de-privacidade/
│   ├── api/contact/      Endpoint do formulário (servidor)
│   ├── sitemap.ts · robots.ts · opengraph-image.tsx · icon.svg
│   └── layout.tsx        Layout raiz (header, footer, fontes, SEO global)
├── components/
│   ├── brand/            Logo (símbolo, versão horizontal)
│   ├── layout/           Header, Footer, botões flutuantes, animações de entrada
│   ├── sections/         Seções da home (Hero, Serviços, FAQ, Contato…)
│   ├── charts/           Gráficos SVG
│   ├── dashboard/        Dashboard demonstrativo
│   ├── contact/          Formulário de contato
│   ├── tools/            Simulador
│   ├── blog/             Cards, lista com busca, compartilhamento
│   └── ui/               Componentes genéricos (acordeão, ícones, JSON-LD…)
├── config/site.ts        ★ Dados da empresa (contatos, endereço, redes)
├── content/              ★ Conteúdo editável: serviços, segmentos, FAQ, artigos, dados fictícios
├── lib/                  SEO, WhatsApp, validação, rate limit
└── styles/               base · layout · sections · widgets · pages (.css)
```

## Variáveis de ambiente

Copie `.env.example` para `.env.local` (desenvolvimento) e cadastre as mesmas variáveis no painel da hospedagem (produção). **Nunca versione o `.env.local`.**

| Variável | Obrigatória | Descrição |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Sim, em produção | URL pública, ex.: `https://www.nexumcontabilidade.com.br`. Usada em canonical, Open Graph, sitemap, robots e dados estruturados. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Não | Número do WhatsApp só com dígitos (55 + DDD + número). Se ausente, usa o valor de `src/config/site.ts`. |
| `RESEND_API_KEY` | Para o formulário | Chave da API do Resend. **Privada**: só existe no servidor. |
| `CONTACT_TO_EMAIL` | Para o formulário | E-mail que recebe as mensagens (vários: separe por vírgula). |
| `CONTACT_FROM_EMAIL` | Para o formulário | Remetente em um domínio verificado no Resend, ex.: `Site NEXUM <site@seudominio.com.br>`. |

Variáveis com prefixo `NEXT_PUBLIC_` são embutidas no código do navegador; por isso **nenhuma credencial** usa esse prefixo. Após alterar variáveis, rode o build de novo.

## Como alterar os dados da empresa

Tudo fica em **`src/config/site.ts`**: nome, razão social, CNPJ, CRC, WhatsApp, telefone, e-mail, endereço, horários, Instagram, LinkedIn e as mensagens padrão do WhatsApp. A alteração vale para o site inteiro (header, footer, contato, botões flutuantes e SEO).

Depois de preencher os dados **reais**, troque:

```ts
contactConfigured: true,
```

Isso:
- remove os avisos “Dados de contato a configurar”;
- ativa o mapa do Google na seção de contato (gerado a partir do endereço);
- inclui telefone e endereço nos dados estruturados (SEO local).

> Enquanto `contactConfigured` for `false`, o mapa não é carregado e o endereço/telefone placeholders não são enviados aos buscadores.

Textos de serviços, segmentos e FAQ ficam em `src/content/services.ts`, `segments.ts` e `faq.ts`.

## Como substituir as imagens

As fotos ficam em `public/images/`. Para trocar uma foto, **mantenha o nome do arquivo** e substitua-o (JPG ou WebP, cerca de 1600 px de largura). O Next.js gera as versões otimizadas automaticamente.

| Arquivo | Onde aparece |
|---|---|
| `sobre-*.jpg` | Seção Sobre e página Sobre |
| `servico-*.jpg` | Páginas de cada serviço |
| `segmento-*.jpg` | Cards e páginas de “Para quem atendemos” |
| `blog-*.jpg` | Capas dos artigos |
| `institucional-predios.jpg`, `comercio-pdv.jpg` | Páginas internas |

As fotos atuais são do [Unsplash](https://unsplash.com/license) (uso comercial gratuito), escolhidas como imagens ilustrativas. **Recomenda-se substituí-las por fotos reais da equipe e do escritório.** Ao trocar uma imagem, revise o texto alternativo (`alt` / `coverAlt` / `imageAlt`) no arquivo de conteúdo correspondente.

O logo está em `src/components/brand/Logo.tsx` (SVG) e o favicon em `src/app/icon.svg`.

## Como adicionar artigos

Edite `src/content/articles.ts` e adicione um objeto ao array `articles`:

```ts
{
  slug: "como-escolher-o-regime-tributario",      // vira /conteudos/como-escolher-o-regime-tributario
  title: "Como escolher o regime tributário?",
  excerpt: "Resumo de 1–2 frases exibido no card e no Google.",
  category: "Tributação",                          // uma de articleCategories
  date: "2027-01-15",                              // AAAA-MM-DD
  author: "Equipe NEXUM",
  cover: "/images/blog-novo-artigo.jpg",           // coloque a imagem em public/images
  coverAlt: "Descrição da imagem para acessibilidade",
  readingMinutes: 5,
  isSample: false,                                 // true exibe o aviso "Conteúdo de exemplo"
  body: [
    { type: "p", text: "Parágrafo." },
    { type: "h2", text: "Subtítulo" },
    { type: "ul", items: ["Item 1", "Item 2"] },
    { type: "note", text: "Observação em destaque." },
  ],
},
```

O artigo entra automaticamente na listagem, na busca, nos filtros, na home (os 3 mais recentes), no sitemap e recebe dados estruturados `BlogPosting`.

Os 3 artigos atuais estão marcados com `isSample: true`. Revise o conteúdo com a equipe técnica antes de trocar para `false`.

## Formulário de contato (Resend)

O formulário envia os dados para `/api/contact`, que valida tudo de novo no servidor e envia um e-mail pela API do Resend. **A mensagem de sucesso só aparece quando o Resend confirma o envio.** Sem as variáveis configuradas, a API responde `503` e o site mostra um erro com o atalho para o WhatsApp; ele nunca simula um envio.

Configuração:
1. Crie uma conta em [resend.com](https://resend.com).
2. Em **Domains**, adicione e verifique o domínio da empresa (registros DNS).
3. Em **API Keys**, gere uma chave com permissão de envio (*Sending access*).
4. Preencha `RESEND_API_KEY`, `CONTACT_TO_EMAIL` e `CONTACT_FROM_EMAIL` no `.env.local` e no painel da hospedagem.
5. Envie um teste pelo site e confirme o recebimento.

Proteções implementadas:
- validação no navegador e no servidor (mesmo schema zod);
- *honeypot* (campo invisível para robôs) e tempo mínimo de preenchimento;
- limite de 5 envios a cada 10 minutos por IP;
- verificação de origem (só aceita requisições do próprio site);
- limite de 16 KB por requisição e escape de HTML no conteúdo do e-mail;
- consentimento obrigatório (LGPD), com link para a Política de Privacidade.

Nenhum dado é gravado em banco: a mensagem vai direto para o e-mail configurado.

> **Sobre o rate limit:** o contador fica na memória do servidor. Em hospedagem serverless (como a Vercel) cada instância tem seu contador. Isso basta para um site institucional; se houver abuso, use um armazenamento compartilhado (ex.: Upstash Redis) ou o firewall/WAF da hospedagem.

## WhatsApp

Os links são montados em `src/lib/whatsapp.ts` com o número de `site.ts` (ou `NEXT_PUBLIC_WHATSAPP_NUMBER`). A mensagem padrão do CTA é:

> “Olá! Gostaria de conhecer os serviços da NEXUM Contabilidade e entender como vocês podem ajudar minha empresa.”

As páginas de serviço e de segmento usam mensagens específicas, e o simulador envia o resumo do perfil preenchido.

## SEO

- `title`, `description`, canonical, Open Graph e Twitter Card em todas as páginas (`src/lib/seo.ts`);
- `sitemap.xml` e `robots.txt` gerados automaticamente;
- imagem Open Graph gerada em `/opengraph-image`;
- dados estruturados (JSON-LD): `AccountingService`, `Service`, `BreadcrumbList`, `FAQPage`, `BlogPosting`;
- um `h1` por página, hierarquia de títulos e `alt` em todas as imagens.

## Acessibilidade e desempenho

- *Skip link* (“Pular para o conteúdo”), foco visível e navegação completa por teclado;
- menu mobile com foco preso, fecha com `Esc` e bloqueia a rolagem;
- FAQ em acordeão com `aria-expanded`; gráficos com tabela alternativa para leitores de tela;
- erros do formulário com resumo navegável e mensagens junto a cada campo;
- animações respeitam `prefers-reduced-motion`;
- páginas geradas estaticamente, imagens otimizadas e fontes auto-hospedadas.

## Deploy

### Vercel (recomendado)

1. Envie o projeto para um repositório Git (GitHub, GitLab ou Bitbucket).
2. Em [vercel.com/new](https://vercel.com/new), importe o repositório. O framework é detectado automaticamente.
3. Em **Settings → Environment Variables**, cadastre as variáveis da tabela acima.
4. Faça o deploy e conecte o domínio em **Settings → Domains**.

O HTTPS é automático. O cabeçalho HSTS só é enviado em produção (`next.config.ts`).

### Outra hospedagem com Node.js

```bash
npm ci
npm run build
npm run start   # porta 3000 (use PORT=8080 npm run start para outra)
```

Coloque o serviço atrás de um proxy com HTTPS (ex.: Nginx com certificado Let’s Encrypt) e defina as variáveis de ambiente no servidor.

## Lista de verificação antes de publicar

- [ ] Preencher os dados reais em `src/config/site.ts` e mudar `contactConfigured` para `true`
- [ ] Definir `NEXT_PUBLIC_SITE_URL` com o domínio final
- [ ] Configurar o Resend e testar o formulário
- [ ] Revisar ou substituir os 3 artigos de exemplo (`isSample`)
- [ ] Revisar a Política de Privacidade com um profissional jurídico (dados do controlador, encarregado/DPO, prazos)
- [ ] Substituir as fotos ilustrativas por fotos reais, se houver
- [ ] Revisar textos de serviços e diferenciais para que só descrevam o que a empresa já pratica
- [ ] Cadastrar o site no Google Search Console e enviar o `sitemap.xml`
