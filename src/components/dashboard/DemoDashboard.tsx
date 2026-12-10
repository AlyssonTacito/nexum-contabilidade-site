"use client";

import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Info, PiggyBank, TrendingDown, TrendingUp, Wallet } from "lucide-react";
import { CashFlowChart, DonutChart, RevenueExpenseChart } from "@/components/charts/Charts";
import { brl, demoExpenseBreakdown, demoMonths, demoTransactions } from "@/content/demo-data";

const pct = (v: number) =>
  `${v >= 0 ? "+" : ""}${new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 }).format(v)}%`;

/** Dashboard demonstrativo: todos os dados vêm de demo-data.ts (fictícios). */
export function DemoDashboard() {
  const [period, setPeriod] = useState<6 | 12>(12);
  const data = demoMonths.slice(-period);
  const last = data[data.length - 1];
  const prev = data[data.length - 2];
  const totalRev = data.reduce((s, d) => s + d.revenue, 0);
  const totalExp = data.reduce((s, d) => s + d.expenses, 0);
  const balance = totalRev - totalExp;
  const margin = (balance / totalRev) * 100;
  const change = (a: number, b: number) => ((a - b) / b) * 100;

  const kpis = [
    { icon: TrendingUp, label: "Receita mensal", value: brl(last.revenue), delta: `${pct(change(last.revenue, prev.revenue))} vs. mês anterior` },
    { icon: TrendingDown, label: "Despesas do mês", value: brl(last.expenses), delta: `${pct(change(last.expenses, prev.expenses))} vs. mês anterior` },
    { icon: Wallet, label: `Saldo acumulado (${period} meses)`, value: brl(balance), delta: `Receitas ${brl(totalRev)}` },
    { icon: PiggyBank, label: "Margem média", value: `${new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 }).format(margin)}%`, delta: `No período de ${period} meses` },
  ];

  const indicators = [
    { label: "Despesas sobre receita", value: (totalExp / totalRev) * 100 },
    { label: "Margem do último mês", value: ((last.revenue - last.expenses) / last.revenue) * 100 },
    { label: "Meses com saldo positivo", value: (data.filter((d) => d.revenue > d.expenses).length / data.length) * 100 },
  ];

  return (
    <div className="demo__grid">
      <div className="demo__toolbar">
        <p className="notice" style={{ background: "rgba(255,255,255,.05)", color: "var(--on-dark)" }}>
          <Info size={18} aria-hidden="true" style={{ color: "var(--teal-400)" }} />
          <span>
            <strong>Dados fictícios para demonstração.</strong> Os valores não representam resultados da NEXUM nem de
            qualquer cliente.
          </span>
        </p>
        <div className="seg-control" role="group" aria-label="Período exibido">
          {[6, 12].map((p) => (
            <button key={p} type="button" aria-pressed={period === p} onClick={() => setPeriod(p as 6 | 12)}>
              {p} meses
            </button>
          ))}
        </div>
      </div>

      <div className="demo__kpis">
        {kpis.map((k) => (
          <div className="panel kpi" key={k.label}>
            <span className="kpi__label">
              <k.icon size={16} aria-hidden="true" /> {k.label}
            </span>
            <span className="kpi__value tabular">{k.value}</span>
            <span className="kpi__delta">{k.delta}</span>
          </div>
        ))}
      </div>

      <div className="demo__row">
        <section className="panel" aria-labelledby="demo-evo">
          <h2 className="panel__title" id="demo-evo">
            Receitas x Despesas <small>Evolução financeira · use ← → no gráfico</small>
          </h2>
          <RevenueExpenseChart key={`rev-${period}`} data={data} height={280} />
        </section>
        <section className="panel" aria-labelledby="demo-comp">
          <h2 className="panel__title" id="demo-comp">
            Composição das despesas <small>% do total</small>
          </h2>
          <DonutChart data={demoExpenseBreakdown} />
          <ul className="indicator-list" style={{ marginTop: "1.5rem" }}>
            {indicators.map((it) => (
              <li key={it.label}>
                <span className="row">
                  <span>{it.label}</span>
                  <strong className="tabular">{new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 }).format(it.value)}%</strong>
                </span>
                <span className="meter" aria-hidden="true">
                  <span style={{ width: `${Math.min(100, it.value)}%` }} />
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="demo__row">
        <section className="panel" aria-labelledby="demo-cash">
          <h2 className="panel__title" id="demo-cash">
            Fluxo de caixa <small>Saldo mensal (receitas − despesas)</small>
          </h2>
          <CashFlowChart key={`cash-${period}`} data={data} height={240} />
        </section>
        <section className="panel" aria-labelledby="demo-tx">
          <h2 className="panel__title" id="demo-tx">
            Movimentações recentes <small>Exemplo</small>
          </h2>
          <div className="table-scroll">
            <table className="tx-table">
              <caption className="sr-only">Movimentações recentes fictícias</caption>
              <thead>
                <tr>
                  <th scope="col">Data</th>
                  <th scope="col">Descrição</th>
                  <th scope="col" className="tx-cat">Categoria</th>
                  <th scope="col">Valor</th>
                </tr>
              </thead>
              <tbody>
                {demoTransactions.map((t) => (
                  <tr key={t.description}>
                    <td className="tabular">{t.date}</td>
                    <td>{t.description}</td>
                    <td className="tx-cat">{t.category}</td>
                    <td className={`tabular ${t.value > 0 ? "tx-pos" : "tx-neg"}`}>
                      {t.value > 0 ? (
                        <ArrowUpRight size={13} aria-hidden="true" style={{ display: "inline", verticalAlign: "-2px" }} />
                      ) : (
                        <ArrowDownRight size={13} aria-hidden="true" style={{ display: "inline", verticalAlign: "-2px" }} />
                      )}{" "}
                      <span className="sr-only">{t.value > 0 ? "Entrada" : "Saída"}: </span>
                      {brl(Math.abs(t.value))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
