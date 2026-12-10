/**
 * ============================================================
 *  DADOS CENTRAIS DA NEXUM CONTABILIDADE
 * ============================================================
 *  Edite este arquivo para atualizar nome, contatos, endereço,
 *  horários e redes sociais em TODO o site.
 *
 *  Todos os contatos abaixo são PLACEHOLDERS. Depois de preencher
 *  os dados reais, altere `contactConfigured` para `true` — isso
 *  ativa o Google Maps, o telefone/endereço nos dados estruturados
 *  (SEO local) e remove os avisos de "dado a configurar".
 * ============================================================
 */

export const site = {
  name: "NEXUM Contabilidade",
  shortName: "NEXUM",
  legalName: "NEXUM Contabilidade", // razão social (preencher)
  cnpj: "", // ex.: "00.000.000/0001-00"
  crc: "", // registro no CRC (preencher quando disponível)
  tagline: "Contabilidade digital e consultoria empresarial",
  description:
    "A NEXUM Contabilidade une tecnologia, inteligência contábil e atendimento próximo para simplificar a gestão de MEIs, pequenas e médias empresas, prestadores de serviços e comércio.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  locale: "pt_BR",

  /** Mude para `true` quando os contatos abaixo forem reais. */
  contactConfigured: true,

  contact: {
    /** Somente números, com DDI + DDD. Pode ser sobrescrito por NEXT_PUBLIC_WHATSAPP_NUMBER. */
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "5511947971490",
    whatsappDisplay: "(11) 94797-1490",
    phone: "+5511947971490",
    phoneDisplay: "(11) 94797-1490",
    email: "contato@contema.com.br",
    address: {
      street: "Alameda São Caetano, 944",
      district: "Barcelona",
      city: "São Caetano do Sul",
      state: "SP",
      zip: "09560-105",
      country: "BR",
    },
    hours: [
      { days: "Segunda a sexta", time: "08h às 17h" },
      { days: "Sábado, domingo e feriados", time: "Fechado" },
    ],
    instagram: {
      // Deixe a url vazia para ocultar o ícone no site
      handle: "",
      url: "",
    },
    linkedin: {
      handle: "",
      url: "",
    },
  },

  whatsappMessages: {
    default:
      "Olá! Gostaria de conhecer os serviços da NEXUM Contabilidade e entender como vocês podem ajudar minha empresa.",
    specialist:
      "Olá! Gostaria de falar com um especialista da NEXUM Contabilidade.",
  },
} as const;

export const mainNav = [
  { label: "Início", href: "/" },
  { label: "Sobre nós", href: "/sobre" },
  { label: "Serviços", href: "/servicos" },
  { label: "Para quem atendemos", href: "/para-quem-atendemos" },
  { label: "Conteúdos", href: "/conteudos" },
  { label: "Contato", href: "/contato" },
] as const;

export const toolsNav = [
  { label: "Simulador de perfil empresarial", href: "/simulador" },
  { label: "Dashboard demonstrativo", href: "/dashboard-demonstrativo" },
] as const;

export function fullAddress() {
  const a = site.contact.address;
  return `${a.street}, ${a.district}, ${a.city} - ${a.state}, ${a.zip}`;
}
