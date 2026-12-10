import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ClipboardList, LayoutDashboard } from "lucide-react";
import { CashFlowChart, RevenueExpenseChart } from "@/components/charts/Charts";
import { brl, demoMonths } from "@/content/demo-data";

const features = ["Receitas", "Despesas", "Indicadores", "Fluxo de caixa", "Desempenho financeiro", "Evolução mensal"];

export function TechSection() {
  const last = demoMonths[demoMonths.length - 1];
  const half = demoMonths.slice(-6);
  return (
    <section className="section tech on-dark" aria-labelledby="tech-title">
      <div className="container">
        <div className="tech__grid">
          <div className="tech__text">
            <span className="eyebrow reveal">Tecnologia e gestão</span>
            <h2 id="tech-title" className="section-title reveal">
              Mais inteligência. <span className="accent">Menos burocracia.</span>
            </h2>
            <p className="section-lead reveal">
              Acreditamos que a tecnologia deve simplificar a rotina empresarial. Por isso, nossa proposta é integrar
              processos, informações e conhecimento contábil para proporcionar uma experiência mais organizada e
              eficiente.
            </p>
            <ul className="tech__features reveal" aria-label="Informações apresentadas no painel">
              {features.map((f) => (
                <li key={f}>
                  <Check size={16} aria-hidden="true" /> {f}
                </li>
              ))}
            </ul>
            <Link href="/dashboard-demonstrativo" className="btn btn--primary reveal">
              Explorar o dashboard demonstrativo <ArrowRight size={18} className="btn-arrow" aria-hidden="true" />
            </Link>
          </div>

          <div className="tech__panel reveal">
            <div className="tech__panel-head">
              <p>Painel de gestão</p>
              <span className="badge badge--demo">
                <span className="dot-live" /> Demonstração · dados fictícios
              </span>
            </div>
            <div className="tech__kpis">
              <div>
                <span>Receita</span>
                <strong className="tabular">{brl(last.revenue)}</strong>
              </div>
              <div>
                <span>Despesas</span>
                <strong className="tabular">{brl(last.expenses)}</strong>
              </div>
              <div>
                <span>Saldo</span>
                <strong className="tabular tech__pos">{brl(last.revenue - last.expenses)}</strong>
              </div>
            </div>
            <div className="tech__chart">
              <p className="tech__chart-title">Evolução mensal</p>
              <RevenueExpenseChart data={demoMonths} height={220} />
            </div>
            <div className="tech__chart">
              <p className="tech__chart-title">Fluxo de caixa · últimos 6 meses</p>
              <CashFlowChart data={half} height={150} />
            </div>
          </div>
        </div>

        <div className="tools">
          <Link href="/simulador" className="tool-card reveal">
            <span className="tool-card__icon">
              <ClipboardList size={22} aria-hidden="true" />
            </span>
            <span>
              <span className="tool-card__title">Simulador de perfil empresarial</span>
              <span className="tool-card__text">Conte sobre o seu negócio em poucos passos e envie o resumo para a nossa equipe.</span>
            </span>
            <ArrowUpRight size={20} className="tool-card__arrow" aria-hidden="true" />
          </Link>
          <Link href="/dashboard-demonstrativo" className="tool-card reveal" style={{ "--delay": "90ms" } as React.CSSProperties}>
            <span className="tool-card__icon">
              <LayoutDashboard size={22} aria-hidden="true" />
            </span>
            <span>
              <span className="tool-card__title">Dashboard demonstrativo</span>
              <span className="tool-card__text">Veja como indicadores financeiros podem ser apresentados de forma clara.</span>
            </span>
            <ArrowUpRight size={20} className="tool-card__arrow" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
