/**
 * Perfis de clientes atendidos. Cada item gera um bloco na home
 * e uma página em /para-quem-atendemos/[slug].
 */
export type Segment = {
  slug: string;
  title: string;
  label: string;
  short: string;
  image: string;
  imageAlt: string;
  headline: string;
  intro: string;
  challenges: string[];
  howWeHelp: { title: string; text: string }[];
  services: string[]; // slugs de services.ts
};

export const segments: Segment[] = [
  {
    slug: "meis",
    title: "MEIs",
    label: "Microempreendedores individuais",
    short: "Suporte contábil e orientação para quem está começando a empreender.",
    image: "/images/segmento-mei.jpg",
    imageAlt: "Empreendedor sorridente sentado em um café, usando roupa casual elegante",
    headline: "Orientação para quem está dando os primeiros passos.",
    intro:
      "Ser MEI é simples no papel, mas exige atenção a limites de faturamento, declarações e ao momento certo de crescer. Oferecemos orientação para que você empreenda com tranquilidade e saiba quando é hora de evoluir.",
    challenges: [
      "Acompanhar o limite de faturamento anual",
      "Cumprir a declaração anual e as guias mensais",
      "Emitir notas fiscais corretamente",
      "Saber quando migrar para microempresa",
    ],
    howWeHelp: [
      { title: "Orientação mensal", text: "Lembretes e apoio sobre guias, notas e obrigações." },
      { title: "Acompanhamento do limite", text: "Atenção ao faturamento para evitar desenquadramentos inesperados." },
      { title: "Transição planejada", text: "Apoio na migração para ME quando o negócio crescer." },
    ],
    services: ["abertura-de-empresas", "fiscal-e-tributario", "consultoria-financeira"],
  },
  {
    slug: "pequenas-e-medias-empresas",
    title: "Pequenas e médias empresas",
    label: "PMEs",
    short: "Organização contábil e suporte para acompanhar o crescimento empresarial.",
    image: "/images/segmento-pme.jpg",
    imageAlt: "Equipe de uma empresa trabalhando junta em notebooks em um escritório",
    headline: "Estrutura contábil que acompanha o ritmo do negócio.",
    intro:
      "À medida que a empresa cresce, aumentam as obrigações, a equipe e a necessidade de informação confiável. Organizamos a contabilidade, o fiscal e o pessoal em um único acompanhamento integrado.",
    challenges: [
      "Integrar rotinas contábeis, fiscais e trabalhistas",
      "Ter informações confiáveis para decidir",
      "Revisar o regime tributário com o crescimento",
      "Organizar o fluxo de caixa",
    ],
    howWeHelp: [
      { title: "Atendimento integrado", text: "Contabilidade, fiscal e departamento pessoal conectados." },
      { title: "Relatórios gerenciais", text: "Informações organizadas para reuniões e planejamento." },
      { title: "Revisões periódicas", text: "Análise do enquadramento conforme a evolução da empresa." },
    ],
    services: ["contabilidade-empresarial", "fiscal-e-tributario", "departamento-pessoal", "consultoria-financeira"],
  },
  {
    slug: "prestadores-de-servicos",
    title: "Prestadores de serviços",
    label: "Profissionais e empresas de serviços",
    short: "Soluções contábeis para profissionais e empresas que trabalham com prestação de serviços.",
    image: "/images/segmento-servicos.jpg",
    imageAlt: "Profissional sorridente em ambiente de escritório moderno",
    headline: "Contabilidade pensada para quem vende conhecimento e serviço.",
    intro:
      "Consultorias, agências, clínicas, profissionais liberais e empresas de tecnologia têm particularidades na emissão de notas, na tributação sobre serviços e no pró-labore. Ajudamos a organizar essas questões com clareza.",
    challenges: [
      "Emitir notas fiscais de serviço corretamente",
      "Entender a tributação sobre serviços",
      "Definir pró-labore e distribuição de lucros",
      "Separar finanças pessoais e empresariais",
    ],
    howWeHelp: [
      { title: "Análise tributária", text: "Avaliação do enquadramento conforme a atividade." },
      { title: "Rotina de notas", text: "Orientação sobre emissão e retenções aplicáveis." },
      { title: "Remuneração dos sócios", text: "Apoio na definição de pró-labore e distribuição." },
    ],
    services: ["abertura-de-empresas", "contabilidade-empresarial", "fiscal-e-tributario"],
  },
  {
    slug: "comercio-e-varejo",
    title: "Comércio e varejo",
    label: "Lojas, distribuidores e e-commerces",
    short: "Suporte contábil e fiscal para negócios comerciais e operações de varejo.",
    image: "/images/segmento-comercio.jpg",
    imageAlt: "Interior de uma loja de roupas com araras, prateleiras e iluminação pendente",
    headline: "Controle fiscal e financeiro para operações comerciais.",
    intro:
      "Estoque, notas de entrada e saída, substituição tributária e margem apertada exigem controle. Apoiamos o comércio com rotinas fiscais organizadas e informações financeiras que ajudam a proteger a margem.",
    challenges: [
      "Controlar notas de entrada e saída",
      "Lidar com regras de ICMS e substituição tributária",
      "Acompanhar estoque e margem",
      "Gerenciar equipe e escalas",
    ],
    howWeHelp: [
      { title: "Rotina fiscal estruturada", text: "Conferência de documentos e apuração organizadas." },
      { title: "Análise de margem", text: "Apoio na leitura de custos e formação de preço." },
      { title: "Gestão da equipe", text: "Departamento pessoal para lojas e operações." },
    ],
    services: ["fiscal-e-tributario", "departamento-pessoal", "consultoria-financeira"],
  },
];

export function getSegment(slug: string) {
  return segments.find((s) => s.slug === slug);
}
