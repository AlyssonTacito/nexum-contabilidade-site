import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServiceIcon } from "@/components/ui/Icon";
import { services } from "@/content/services";

/** Grade "bento": o primeiro serviço (base de tudo) ganha um bloco maior. */
export function Services({ headingLevel = 2 }: { headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <section className="section section--muted services" id="servicos" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <span className="eyebrow reveal">Serviços</span>
            <H id="services-title" className="section-title reveal" style={{ marginTop: "1rem" }}>
              Soluções contábeis para cada etapa do seu negócio.
            </H>
          </div>
          <p className="section-lead reveal">
            Uma estrutura completa de serviços para simplificar sua rotina e apoiar a gestão da sua empresa.
          </p>
        </div>

        <ul className="bento">
          {services.map((s, i) => (
            <li
              key={s.slug}
              className={`bento__item reveal ${i === 0 ? "bento__item--feature" : ""}`}
              style={{ "--delay": `${i * 70}ms` } as React.CSSProperties}
            >
              <Link href={`/servicos/${s.slug}`} className="svc-card">
                <span className="svc-card__icon">
                  <ServiceIcon name={s.icon} size={24} strokeWidth={1.8} />
                </span>
                <h3 className="svc-card__title">{s.title}</h3>
                <p className="svc-card__text">{s.short}</p>
                {i === 0 && (
                  <ul className="svc-card__list" aria-label="Inclui">
                    {s.includes.slice(0, 4).map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                )}
                <span className="link-arrow svc-card__more">
                  Saiba mais <ArrowUpRight size={17} aria-hidden="true" />
                  <span className="sr-only"> sobre {s.title}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
