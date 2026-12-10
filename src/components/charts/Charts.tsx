"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { brl, compactBrl, type MonthPoint } from "@/content/demo-data";

/* ============================================================
   Gráficos SVG leves, responsivos e acessíveis.
   - Animação de entrada via [data-animate] + .is-visible
     (RevealObserver) e respeito a prefers-reduced-motion (CSS).
   - Tooltip por mouse, toque e teclado (setas ← →).
   - Tabela equivalente oculta para leitores de tela.
   ============================================================ */

/** Mede a largura do contêiner para desenhar o SVG em pixels reais. */
function useWidth(fallback = 640) {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(fallback);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const next = Math.round(entry.contentRect.width);
      if (next > 0) setW(next);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, w] as const;
}

/** Marca o gráfico como visível ao entrar na tela (dispara a animação). */
function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);
  return [ref, seen] as const;
}

function niceMax(v: number) {
  const pow = Math.pow(10, Math.floor(Math.log10(v)));
  return Math.ceil(v / pow) * pow;
}

function linePath(points: [number, number][]) {
  // curva suave (Catmull-Rom → Bézier)
  if (points.length < 2) return "";
  let d = `M${points[0][0]},${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const t = 0.18;
    const c1 = [p1[0] + (p2[0] - p0[0]) * t, p1[1] + (p2[1] - p0[1]) * t];
    const c2 = [p2[0] - (p3[0] - p1[0]) * t, p2[1] - (p3[1] - p1[1]) * t];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0]},${p2[1]}`;
  }
  return d;
}

/* ---------- Receitas x Despesas (linhas + área) ---------- */
export function RevenueExpenseChart({
  data,
  height = 260,
  compact = false,
  interactive = true,
  title = "Receitas e despesas mensais (dados fictícios)",
}: {
  data: MonthPoint[];
  height?: number;
  compact?: boolean;
  /** false = sem foco de teclado (uso decorativo, ex.: Hero). */
  interactive?: boolean;
  title?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const [active, setActive] = useState<number | null>(null);
  const [ref, W] = useWidth();
  const [viewRef, seen] = useInView<HTMLElement>();
  const H = height;
  const narrow = W < 460;
  const pad = { t: 16, r: 12, b: compact ? 22 : 28, l: compact || narrow ? 8 : 52 };
  const max = niceMax(Math.max(...data.map((d) => Math.max(d.revenue, d.expenses))) * 1.05);
  const iw = W - pad.l - pad.r;
  const ih = H - pad.t - pad.b;
  const x = (i: number) => pad.l + (data.length === 1 ? iw / 2 : (i * iw) / (data.length - 1));
  const y = (v: number) => pad.t + ih - (v / max) * ih;

  const rev = data.map((d, i) => [x(i), y(d.revenue)] as [number, number]);
  const exp = data.map((d, i) => [x(i), y(d.expenses)] as [number, number]);
  const revPath = linePath(rev);
  const expPath = linePath(exp);
  const areaPath = `${revPath} L${x(data.length - 1)},${pad.t + ih} L${x(0)},${pad.t + ih} Z`;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => f * max);

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * W;
    const idx = Math.round(((px - pad.l) / iw) * (data.length - 1));
    setActive(Math.max(0, Math.min(data.length - 1, idx)));
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") setActive((a) => Math.min(data.length - 1, (a ?? -1) + 1));
    else if (e.key === "ArrowLeft") setActive((a) => Math.max(0, (a ?? data.length) - 1));
    else if (e.key === "Escape") setActive(null);
    else return;
    e.preventDefault();
  };

  const a = active !== null ? data[active] : null;

  return (
    <figure ref={viewRef} className={`chart ${seen ? "is-visible" : ""}`}>
      <div className="chart__wrap" ref={ref}>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width={W}
          height={H}
          className="chart__svg"
          role="img"
          aria-label={`${title}. Use as setas para navegar pelos meses.`}
          tabIndex={interactive ? 0 : undefined}
          onPointerMove={onMove}
          onPointerLeave={() => setActive(null)}
          onKeyDown={onKey}
          onBlur={() => setActive(null)}
        >
          <defs>
            <linearGradient id={`area-${uid}`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#29A8A0" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#29A8A0" stopOpacity="0" />
            </linearGradient>
          </defs>
          {ticks.map((t) => (
            <g key={t}>
              <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} className="chart__grid" />
              {!compact && !narrow && (
                <text x={pad.l - 10} y={y(t) + 4} textAnchor="end" className="chart__axis">
                  {t === 0 ? "0" : `${Math.round(t / 1000)}k`}
                </text>
              )}
            </g>
          ))}
          {data.map((d, i) =>
            narrow && data.length > 6 && i % 2 === 1 ? null : (
              <text key={d.month} x={x(i)} y={H - 6} textAnchor="middle" className="chart__axis">
                {d.month}
              </text>
            ),
          )}
          <path d={areaPath} fill={`url(#area-${uid})`} className="chart__area" />
          <path d={expPath} className="chart__line chart__line--exp" pathLength={1} />
          <path d={revPath} className="chart__line chart__line--rev" pathLength={1} />
          {active !== null && (
            <g>
              <line x1={x(active)} x2={x(active)} y1={pad.t} y2={pad.t + ih} className="chart__cursor" />
              <circle cx={x(active)} cy={y(data[active].expenses)} r="4.5" className="chart__dot chart__dot--exp" />
              <circle cx={x(active)} cy={y(data[active].revenue)} r="5" className="chart__dot chart__dot--rev" />
            </g>
          )}
        </svg>
        {a && active !== null && (
          <div
            className="chart__tip"
            style={{ left: `${(x(active) / W) * 100}%` }}
            role="status"
            aria-live="polite"
          >
            <strong>{a.month}</strong>
            <span>
              <i className="sw sw--rev" /> Receita {brl(a.revenue)}
            </span>
            <span>
              <i className="sw sw--exp" /> Despesa {brl(a.expenses)}
            </span>
          </div>
        )}
      </div>
      <figcaption className="chart__legend">
        <span>
          <i className="sw sw--rev" /> Receitas
        </span>
        <span>
          <i className="sw sw--exp" /> Despesas
        </span>
      </figcaption>
      <table className="sr-only">
        <caption>{title}</caption>
        <thead>
          <tr>
            <th scope="col">Mês</th>
            <th scope="col">Receita</th>
            <th scope="col">Despesa</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d) => (
            <tr key={d.month}>
              <th scope="row">{d.month}</th>
              <td>{brl(d.revenue)}</td>
              <td>{brl(d.expenses)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

/* ---------- Fluxo de caixa (barras de saldo) ---------- */
export function CashFlowChart({ data, height = 220 }: { data: MonthPoint[]; height?: number }) {
  const [active, setActive] = useState<number | null>(null);
  const values = data.map((d) => d.revenue - d.expenses);
  const max = niceMax(Math.max(...values.map(Math.abs)) * 1.1);
  const [ref, W] = useWidth();
  const narrow = W < 460;
  const H = height;
  const pad = { t: 24, r: 8, b: 26, l: 8 };
  const iw = W - pad.l - pad.r;
  const ih = H - pad.t - pad.b;
  const slot = iw / data.length;
  const bw = Math.min(30, slot * 0.56);
  const [viewRef, seen] = useInView<HTMLElement>();

  return (
    <figure ref={viewRef} className={`chart ${seen ? "is-visible" : ""}`}>
      <div className="chart__wrap" ref={ref}>
        <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="chart__svg" role="group" aria-label="Saldo mensal do fluxo de caixa (dados fictícios)">
          <line x1={pad.l} x2={W - pad.r} y1={pad.t + ih} y2={pad.t + ih} className="chart__grid" />
          {values.map((v, i) => {
            const h = (Math.abs(v) / max) * ih;
            const cx = pad.l + slot * i + slot / 2;
            const isActive = active === i;
            return (
              <g
                key={data[i].month}
                onPointerEnter={() => setActive(i)}
                onPointerLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                tabIndex={0}
                role="img"
                aria-label={`${data[i].month}: saldo ${brl(v)}`}
                className="chart__bar-group"
              >
                <rect x={cx - slot / 2} y={pad.t} width={slot} height={ih} fill="transparent" />
                <rect
                  x={cx - bw / 2}
                  y={pad.t + ih - h}
                  width={bw}
                  height={h}
                  rx="5"
                  className={`chart__bar ${isActive ? "is-active" : ""}`}
                  style={{ transitionDelay: `${i * 40}ms` }}
                />
                {isActive && (
                  <text x={cx} y={pad.t + ih - h - 8} textAnchor="middle" className="chart__value">
                    {compactBrl(v)}
                  </text>
                )}
                {!(narrow && data.length > 6 && i % 2 === 1) && (
                  <text x={cx} y={H - 6} textAnchor="middle" className="chart__axis">
                    {data[i].month}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </figure>
  );
}

/* ---------- Donut de composição ---------- */
const DONUT_COLORS = ["#29A8A0", "#3B7FA8", "#7CC9C3", "#5D6F86", "#A9C4D6"];

export function DonutChart({
  data,
  label = "Composição das despesas (dados fictícios)",
  size = 168,
}: {
  data: { label: string; value: number }[];
  label?: string;
  size?: number;
}) {
  const total = data.reduce((s, d) => s + d.value, 0);
  const r = 42;
  const C = 2 * Math.PI * r;
  const segments = useMemo(
    () =>
      data.map((d, i) => ({
        ...d,
        len: (d.value / total) * C,
        offset: data.slice(0, i).reduce((s, x) => s + (x.value / total) * C, 0),
        color: DONUT_COLORS[i % DONUT_COLORS.length],
      })),
    [data, total, C],
  );

  const [viewRef, seen] = useInView<HTMLElement>();

  return (
    <figure ref={viewRef} className={`donut ${seen ? "is-visible" : ""}`}>
      <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={label}>
        <circle cx="50" cy="50" r={r} fill="none" className="donut__track" strokeWidth="11" />
        {segments.map((s) => (
          <circle
            key={s.label}
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke={s.color}
            strokeWidth="11"
            strokeDasharray={`${Math.max(0, s.len - 1.2)} ${C}`}
            strokeDashoffset={-s.offset}
            transform="rotate(-90 50 50)"
            className="donut__seg"
          />
        ))}
        <text x="50" y="47" textAnchor="middle" className="donut__total">
          100%
        </text>
        <text x="50" y="60" textAnchor="middle" className="donut__caption">
          despesas
        </text>
      </svg>
      <figcaption>
        <ul className="donut__legend">
          {segments.map((s) => (
            <li key={s.label}>
              <i style={{ background: s.color }} />
              <span>{s.label}</span>
              <strong className="tabular">{s.value}%</strong>
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}

/* ---------- Sparkline ---------- */
export function Sparkline({ values, tone = "teal" }: { values: number[]; tone?: "teal" | "blue" }) {
  const W = 100;
  const H = 32;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const pts = values.map(
    (v, i) => [(i / (values.length - 1)) * W, H - 3 - ((v - min) / (max - min || 1)) * (H - 6)] as [number, number],
  );
  const [viewRef, seen] = useInView<SVGSVGElement>();
  return (
    <svg
      ref={viewRef}
      viewBox={`0 0 ${W} ${H}`}
      className={`spark spark--${tone} ${seen ? "is-visible" : ""}`}
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path d={linePath(pts)} pathLength={1} />
    </svg>
  );
}
