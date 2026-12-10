/**
 * DADOS FICTÍCIOS — usados apenas para demonstração visual.
 * Não representam resultados da NEXUM nem de qualquer cliente.
 */
export type MonthPoint = { month: string; revenue: number; expenses: number };

export const demoMonths: MonthPoint[] = [
  { month: "Jan", revenue: 84200, expenses: 61800 },
  { month: "Fev", revenue: 79600, expenses: 60300 },
  { month: "Mar", revenue: 91300, expenses: 64900 },
  { month: "Abr", revenue: 88700, expenses: 63100 },
  { month: "Mai", revenue: 97400, expenses: 66800 },
  { month: "Jun", revenue: 102900, expenses: 70200 },
  { month: "Jul", revenue: 99100, expenses: 71500 },
  { month: "Ago", revenue: 108600, expenses: 72900 },
  { month: "Set", revenue: 112300, expenses: 74600 },
  { month: "Out", revenue: 109800, expenses: 73800 },
  { month: "Nov", revenue: 118500, expenses: 77100 },
  { month: "Dez", revenue: 124900, expenses: 80400 },
];

export const demoExpenseBreakdown = [
  { label: "Pessoal", value: 38 },
  { label: "Operação", value: 24 },
  { label: "Tributos", value: 17 },
  { label: "Marketing", value: 11 },
  { label: "Outros", value: 10 },
];

export const demoTransactions = [
  { date: "05/12", description: "Recebimento — Cliente A", category: "Receita", value: 18400 },
  { date: "05/12", description: "Folha de pagamento", category: "Pessoal", value: -32600 },
  { date: "04/12", description: "Fornecedor — insumos", category: "Operação", value: -7350 },
  { date: "03/12", description: "Recebimento — Cliente B", category: "Receita", value: 12900 },
  { date: "02/12", description: "Guia de tributos", category: "Tributos", value: -9840 },
  { date: "01/12", description: "Assinaturas de software", category: "Operação", value: -1290 },
];

export const brl = (v: number, opts: Intl.NumberFormatOptions = {}) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
    ...opts,
  }).format(v);

export const compactBrl = (v: number) =>
  `R$ ${new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 }).format(v / 1000)} mil`;
