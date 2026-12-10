import { ArrowUpRight, Bell, FileCheck, Gauge, LayoutGrid, Receipt, Users, Wallet } from "lucide-react";
import { LogoSymbol } from "@/components/brand/Logo";
import { DonutChart, RevenueExpenseChart, Sparkline } from "@/components/charts/Charts";
import { brl, demoExpenseBreakdown, demoMonths } from "@/content/demo-data";

/**
 * Painel ILUSTRATIVO usado no Hero. Todos os valores são fictícios
 * e o componente exibe o selo "Demonstração" de forma permanente.
 */
export function DashboardPreview() {
  const last = demoMonths[demoMonths.length - 1];
  const kpis = [
    { label: "Receita do mês", value: brl(last.revenue), trend: "+5,4%", spark: demoMonths.map((m) => m.revenue) },
    { label: "Despesas", value: brl(last.expenses), trend: "+4,3%", spark: demoMonths.map((m) => m.expenses), tone: "blue" as const },
    { label: "Saldo", value: brl(last.revenue - last.expenses), trend: "+7,5%", spark: demoMonths.map((m) => m.revenue - m.expenses) },
    { label: "Margem", value: "35,6%", trend: "+0,9 p.p.", spark: demoMonths.map((m) => (m.revenue - m.expenses) / m.revenue) },
  ];

  return (
    <div className="dash" aria-label="Painel financeiro ilustrativo com dados fictícios" role="img">
      <div className="dash__bar">
        <div className="dash__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <span className="badge badge--demo">
          <span className="dot-live" /> Demonstração · dados fictícios
        </span>
      </div>
      <div className="dash__body" aria-hidden="true">
        <aside className="dash__side">
          <div className="dash__brand">
            <LogoSymbol tone="light" size={22} />
            <span>Painel</span>
          </div>
          <ul>
            <li className="is-active">
              <LayoutGrid size={15} /> Visão geral
            </li>
            <li>
              <Wallet size={15} /> Fluxo de caixa
            </li>
            <li>
              <Receipt size={15} /> Fiscal
            </li>
            <li>
              <Users size={15} /> Pessoal
            </li>
            <li>
              <FileCheck size={15} /> Documentos
            </li>
            <li>
              <Gauge size={15} /> Indicadores
            </li>
          </ul>
        </aside>
        <div className="dash__main">
          <div className="dash__head">
            <div>
              <p className="dash__title">Visão geral</p>
              <p className="dash__sub">Empresa Exemplo Ltda. · Dez</p>
            </div>
            <span className="dash__bell">
              <Bell size={15} />
            </span>
          </div>
          <div className="dash__kpis">
            {kpis.map((k) => (
              <div className="dash__kpi" key={k.label}>
                <p className="dash__kpi-label">{k.label}</p>
                <p className="dash__kpi-value tabular">{k.value}</p>
                <div className="dash__kpi-foot">
                  <span className="dash__trend">
                    <ArrowUpRight size={12} /> {k.trend}
                  </span>
                  <Sparkline values={k.spark} tone={k.tone ?? "teal"} />
                </div>
              </div>
            ))}
          </div>
          <div className="dash__grid">
            <div className="dash__card">
              <p className="dash__card-title">Receitas x Despesas</p>
              <RevenueExpenseChart data={demoMonths} height={190} compact interactive={false} />
            </div>
            <div className="dash__card dash__card--donut">
              <p className="dash__card-title">Composição das despesas</p>
              <DonutChart data={demoExpenseBreakdown} size={128} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
