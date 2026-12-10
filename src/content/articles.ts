/**
 * Artigos do blog. Para publicar um novo artigo, adicione um objeto
 * a este array (veja o README). `isSample: true` exibe o aviso de
 * "conteúdo de exemplo" — remova após a revisão da equipe.
 */
export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "note"; text: string };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  date: string; // ISO yyyy-mm-dd
  author: string;
  cover: string;
  coverAlt: string;
  readingMinutes: number;
  isSample: boolean;
  body: ArticleBlock[];
};

export const articleCategories = [
  "Contabilidade",
  "Empreendedorismo",
  "Gestão empresarial",
  "Tributação",
  "Organização financeira",
  "Departamento pessoal",
  "Legislação empresarial",
] as const;

export type ArticleCategory = (typeof articleCategories)[number];

export const articles: Article[] = [
  {
    slug: "o-que-considerar-antes-de-abrir-uma-empresa",
    title: "O que considerar antes de abrir uma empresa?",
    excerpt:
      "Atividade, natureza jurídica, regime tributário e planejamento financeiro: os pontos que merecem atenção antes de formalizar o seu negócio.",
    category: "Empreendedorismo",
    date: "2026-11-24",
    author: "Equipe NEXUM",
    cover: "/images/blog-abrir-empresa.jpg",
    coverAlt: "Espaço de trabalho compartilhado com pessoas trabalhando em mesas amplas",
    readingMinutes: 5,
    isSample: true,
    body: [
      {
        type: "p",
        text: "Abrir uma empresa é um passo importante, e as decisões tomadas no início influenciam custos, obrigações e possibilidades de crescimento. Antes de formalizar o negócio, vale organizar algumas informações essenciais.",
      },
      { type: "h2", text: "1. Defina com clareza a atividade" },
      {
        type: "p",
        text: "As atividades da empresa são identificadas por códigos (CNAE). Eles determinam quais regimes tributários são possíveis, quais licenças podem ser exigidas e, em muitos casos, como os tributos serão calculados.",
      },
      { type: "h2", text: "2. Escolha a natureza jurídica" },
      {
        type: "p",
        text: "MEI, empresário individual, sociedade limitada unipessoal ou sociedade limitada com sócios: cada formato tem requisitos e implicações diferentes sobre responsabilidade, número de sócios e limites de faturamento.",
      },
      { type: "h2", text: "3. Avalie o regime tributário" },
      {
        type: "p",
        text: "Simples Nacional, Lucro Presumido e Lucro Real possuem regras próprias. A escolha depende da atividade, do faturamento esperado, da margem e da estrutura de custos. Uma análise prévia evita pagar mais do que o necessário.",
      },
      { type: "h2", text: "4. Planeje o financeiro desde o início" },
      {
        type: "ul",
        items: [
          "Separe as contas pessoais das contas da empresa.",
          "Estime custos fixos, variáveis e o capital de giro necessário.",
          "Considere os tributos na formação do preço.",
          "Defina como os sócios serão remunerados.",
        ],
      },
      {
        type: "note",
        text: "Este conteúdo é informativo e não substitui uma análise individual. Cada negócio possui particularidades que devem ser avaliadas por um profissional de contabilidade.",
      },
    ],
  },
  {
    slug: "como-organizar-o-financeiro-do-seu-negocio",
    title: "Como organizar o financeiro do seu negócio?",
    excerpt:
      "Práticas simples para controlar entradas e saídas, acompanhar o fluxo de caixa e tomar decisões com base em números confiáveis.",
    category: "Organização financeira",
    date: "2026-11-10",
    author: "Equipe NEXUM",
    cover: "/images/blog-financeiro.jpg",
    coverAlt: "Notebook sobre a mesa exibindo gráficos de desempenho financeiro",
    readingMinutes: 4,
    isSample: true,
    body: [
      {
        type: "p",
        text: "Organização financeira não depende de ferramentas complexas, e sim de consistência. Algumas práticas simples já trazem muito mais clareza sobre a saúde do negócio.",
      },
      { type: "h2", text: "Separe pessoa física e pessoa jurídica" },
      {
        type: "p",
        text: "Misturar despesas pessoais com as da empresa é um dos erros mais comuns. Ter contas separadas e definir uma retirada (pró-labore) facilita o controle e a análise dos resultados.",
      },
      { type: "h2", text: "Registre todas as movimentações" },
      {
        type: "p",
        text: "Toda entrada e saída deve ser registrada e categorizada. Esse histórico é a base para entender custos, sazonalidade e margens.",
      },
      { type: "h2", text: "Acompanhe o fluxo de caixa" },
      {
        type: "ul",
        items: [
          "Projete as entradas e saídas das próximas semanas.",
          "Identifique períodos de maior necessidade de caixa.",
          "Monte uma reserva para imprevistos.",
          "Revise os números com regularidade, não apenas no fim do ano.",
        ],
      },
      { type: "h2", text: "Use indicadores simples" },
      {
        type: "p",
        text: "Margem de contribuição, ponto de equilíbrio e prazo médio de recebimento são indicadores que ajudam a enxergar onde ajustar preços, custos e prazos.",
      },
      {
        type: "note",
        text: "Este conteúdo é informativo e não substitui uma análise individual. Converse com um profissional para avaliar a realidade do seu negócio.",
      },
    ],
  },
  {
    slug: "por-que-manter-a-contabilidade-empresarial-em-dia",
    title: "Por que manter a contabilidade empresarial em dia?",
    excerpt:
      "Contabilidade atualizada vai além da obrigação legal: ela sustenta decisões, facilita o acesso a crédito e reduz riscos para a empresa.",
    category: "Contabilidade",
    date: "2026-10-27",
    author: "Equipe NEXUM",
    cover: "/images/blog-contabilidade-em-dia.jpg",
    coverAlt: "Pessoas analisando documentos e anotações ao lado de notebooks",
    readingMinutes: 4,
    isSample: true,
    body: [
      {
        type: "p",
        text: "Manter a contabilidade em dia costuma ser visto apenas como uma exigência legal. Na prática, ela é uma das principais fontes de informação para a gestão da empresa.",
      },
      { type: "h2", text: "Informação para decidir" },
      {
        type: "p",
        text: "Demonstrações contábeis atualizadas mostram o resultado real do negócio, a evolução do patrimônio e a capacidade de pagamento. Sem elas, as decisões ficam baseadas em percepções.",
      },
      { type: "h2", text: "Acesso a crédito e parcerias" },
      {
        type: "p",
        text: "Bancos, investidores e grandes clientes frequentemente solicitam balanços e demonstrações. Ter esses documentos organizados agiliza negociações e transmite credibilidade.",
      },
      { type: "h2", text: "Menos riscos" },
      {
        type: "ul",
        items: [
          "Reduz a chance de multas por atrasos ou inconsistências.",
          "Facilita a comprovação de rendimentos dos sócios.",
          "Apoia processos de fiscalização e auditoria.",
          "Prepara a empresa para mudanças de regime ou de estrutura societária.",
        ],
      },
      {
        type: "note",
        text: "Este conteúdo é informativo e não substitui uma análise individual feita por um profissional de contabilidade.",
      },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function sortedArticles() {
  return [...articles].sort((a, b) => b.date.localeCompare(a.date));
}

export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = [
    "jan", "fev", "mar", "abr", "mai", "jun",
    "jul", "ago", "set", "out", "nov", "dez",
  ];
  return `${String(d).padStart(2, "0")} ${months[m - 1]} ${y}`;
}
