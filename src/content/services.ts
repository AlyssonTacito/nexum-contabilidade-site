/**
 * Serviços da NEXUM. Cada item gera um card na home, uma linha em
 * /servicos e uma página própria em /servicos/[slug].
 * `icon` corresponde a uma chave de src/components/ui/Icon.tsx.
 */
export type Service = {
  slug: string;
  title: string;
  icon: "calculator" | "file-check" | "users" | "building" | "chart";
  short: string;
  image: string;
  imageAlt: string;
  headline: string;
  intro: string;
  includes: string[];
  benefits: { title: string; text: string }[];
  idealFor: string[];
  faq: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "contabilidade-empresarial",
    title: "Contabilidade Empresarial",
    icon: "calculator",
    short:
      "Organização contábil, escrituração, demonstrações e acompanhamento das informações financeiras e patrimoniais da empresa.",
    image: "/images/servico-contabilidade.jpg",
    imageAlt: "Profissional revisando e assinando documentos contábeis em uma mesa",
    headline: "Informações contábeis organizadas para decisões mais seguras.",
    intro:
      "A contabilidade empresarial é a base da gestão: registra a movimentação da empresa, organiza o patrimônio e transforma documentos em informações confiáveis. Nosso trabalho é manter essa base em ordem e apresentá-la de forma clara para quem decide.",
    includes: [
      "Escrituração contábil e conciliação de contas",
      "Elaboração de balancetes e demonstrações contábeis",
      "Balanço patrimonial e demonstração de resultado (DRE)",
      "Acompanhamento das informações patrimoniais",
      "Organização e arquivo digital de documentos",
      "Orientação sobre rotinas e prazos contábeis",
    ],
    benefits: [
      { title: "Visão clara", text: "Relatórios organizados para entender a situação real do negócio." },
      { title: "Base para crédito", text: "Demonstrações em ordem facilitam negociações com bancos e parceiros." },
      { title: "Menos retrabalho", text: "Processos estruturados reduzem pendências e correções de última hora." },
    ],
    idealFor: ["Pequenas e médias empresas", "Prestadores de serviços", "Comércio e varejo"],
    faq: [
      {
        q: "Quais documentos preciso enviar mensalmente?",
        a: "Em geral, extratos bancários, notas fiscais emitidas e recebidas e comprovantes de despesas. A lista exata é definida conforme o perfil da empresa no início do atendimento.",
      },
      {
        q: "Recebo relatórios da minha empresa?",
        a: "Sim. A periodicidade e o formato dos relatórios são combinados conforme o escopo contratado.",
      },
    ],
  },
  {
    slug: "fiscal-e-tributario",
    title: "Fiscal e Tributário",
    icon: "file-check",
    short:
      "Apuração de tributos, acompanhamento de obrigações fiscais e suporte para manter a empresa em conformidade com a legislação.",
    image: "/images/servico-fiscal.jpg",
    imageAlt: "Mesa com relatórios, gráficos impressos e um celular durante análise fiscal",
    headline: "Conformidade fiscal com acompanhamento próximo.",
    intro:
      "A rotina fiscal envolve prazos, cálculos e obrigações que mudam com frequência. Acompanhamos a apuração de tributos e as entregas obrigatórias para que a empresa permaneça regular e evite surpresas.",
    includes: [
      "Apuração de tributos conforme o regime tributário",
      "Emissão de guias de recolhimento",
      "Entrega de obrigações acessórias",
      "Acompanhamento de pendências e situação fiscal",
      "Orientação sobre emissão de notas fiscais",
      "Análise do enquadramento tributário",
    ],
    benefits: [
      { title: "Prazos acompanhados", text: "Calendário fiscal organizado para cada empresa." },
      { title: "Menos riscos", text: "Conferências que ajudam a evitar multas e inconsistências." },
      { title: "Orientação clara", text: "Explicações objetivas sobre o que muda na sua rotina." },
    ],
    idealFor: ["MEIs em crescimento", "Prestadores de serviços", "Comércio e varejo"],
    faq: [
      {
        q: "Vocês avaliam qual é o melhor regime tributário?",
        a: "Sim, realizamos uma análise do enquadramento com base nas informações da empresa. A definição considera faturamento, atividade e legislação vigente.",
      },
      {
        q: "Como sei se minha empresa tem pendências fiscais?",
        a: "No início do atendimento verificamos a situação cadastral e fiscal e informamos o que precisa de atenção.",
      },
    ],
  },
  {
    slug: "departamento-pessoal",
    title: "Departamento Pessoal",
    icon: "users",
    short:
      "Gestão das rotinas trabalhistas, folha de pagamento, admissões, desligamentos e obrigações relacionadas aos colaboradores.",
    image: "/images/servico-pessoal.jpg",
    imageAlt: "Equipe reunida ao redor de um notebook conversando sobre o trabalho",
    headline: "Rotinas trabalhistas organizadas, equipe bem atendida.",
    intro:
      "Cuidar das pessoas também envolve processos: admissões, folha, férias, benefícios e obrigações trabalhistas. Estruturamos essas rotinas para que a empresa cumpra a legislação e dedique mais tempo à gestão da equipe.",
    includes: [
      "Processamento da folha de pagamento",
      "Admissões e desligamentos",
      "Cálculo de férias, 13º salário e rescisões",
      "Envio de informações ao eSocial",
      "Guias de encargos trabalhistas e previdenciários",
      "Orientação sobre rotinas trabalhistas",
    ],
    benefits: [
      { title: "Processos padronizados", text: "Cada rotina com etapas e prazos definidos." },
      { title: "Conformidade trabalhista", text: "Atenção às obrigações e às mudanças na legislação." },
      { title: "Comunicação simples", text: "Solicitações e envios organizados em um fluxo claro." },
    ],
    idealFor: ["Pequenas e médias empresas", "Comércio e varejo", "Prestadores com equipe"],
    faq: [
      {
        q: "Atendem empresas com poucos colaboradores?",
        a: "Sim. O serviço é dimensionado conforme o número de colaboradores e as rotinas necessárias.",
      },
      {
        q: "Como envio informações de ponto e variáveis da folha?",
        a: "Definimos no início do atendimento o canal, o formato e as datas de envio das informações mensais.",
      },
    ],
  },
  {
    slug: "abertura-de-empresas",
    title: "Abertura de Empresas",
    icon: "building",
    short:
      "Orientação e suporte nos processos de formalização, registro e estruturação inicial de novos negócios.",
    image: "/images/servico-abertura.jpg",
    imageAlt: "Fachada de uma pequena loja com vitrine iluminada e bicicleta estacionada",
    headline: "Do plano ao CNPJ com orientação em cada etapa.",
    intro:
      "Abrir uma empresa exige decisões importantes: atividade, natureza jurídica, regime tributário e registros. Acompanhamos o processo para que o negócio comece estruturado e com informações claras desde o primeiro dia.",
    includes: [
      "Orientação sobre natureza jurídica e atividades (CNAE)",
      "Análise inicial do regime tributário",
      "Registro nos órgãos competentes",
      "Inscrições e licenças necessárias à atividade",
      "Formalização e transição de MEI para ME",
      "Estruturação inicial das rotinas contábeis",
    ],
    benefits: [
      { title: "Começo organizado", text: "Decisões iniciais tomadas com orientação técnica." },
      { title: "Processo acompanhado", text: "Você sabe em que etapa está e o que vem a seguir." },
      { title: "Continuidade", text: "Após a abertura, a contabilidade segue com a mesma equipe." },
    ],
    idealFor: ["Novos empreendedores", "MEIs que precisam migrar", "Profissionais liberais"],
    faq: [
      {
        q: "Quanto tempo leva para abrir uma empresa?",
        a: "O prazo varia conforme o município, a atividade e as licenças exigidas. Informamos uma estimativa após a análise inicial.",
      },
      {
        q: "Preciso de um endereço comercial?",
        a: "Depende da atividade e das regras do município. Avaliamos o seu caso durante a orientação inicial.",
      },
    ],
  },
  {
    slug: "consultoria-financeira",
    title: "Consultoria Financeira",
    icon: "chart",
    short:
      "Análise de indicadores, organização financeira e apoio à gestão para auxiliar na tomada de decisões empresariais.",
    image: "/images/servico-consultoria.jpg",
    imageAlt: "Monitor exibindo painéis com gráficos e indicadores financeiros",
    headline: "Indicadores que ajudam a decidir com mais clareza.",
    intro:
      "Números organizados revelam padrões: margens, custos, sazonalidade e fluxo de caixa. Na consultoria financeira, analisamos essas informações com você para apoiar decisões de gestão e planejamento.",
    includes: [
      "Organização do fluxo de caixa",
      "Análise de indicadores financeiros",
      "Separação entre finanças pessoais e empresariais",
      "Apoio na formação de preço e análise de custos",
      "Relatórios gerenciais periódicos",
      "Reuniões de acompanhamento",
    ],
    benefits: [
      { title: "Clareza financeira", text: "Entenda para onde o dinheiro vai e onde ajustar." },
      { title: "Planejamento", text: "Projeções simples para antecipar necessidades de caixa." },
      { title: "Apoio na decisão", text: "Informações organizadas para escolhas mais conscientes." },
    ],
    idealFor: ["Pequenas e médias empresas", "Negócios em expansão", "Comércio e varejo"],
    faq: [
      {
        q: "A consultoria substitui a contabilidade?",
        a: "Não. A consultoria complementa a contabilidade, usando as informações organizadas para apoiar a gestão.",
      },
      {
        q: "Preciso usar algum software específico?",
        a: "Não necessariamente. Avaliamos as ferramentas que a empresa já utiliza e sugerimos ajustes quando fizer sentido.",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
