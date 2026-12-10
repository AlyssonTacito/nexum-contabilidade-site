import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ServiceIcon } from "@/components/ui/Icon";
import { Process } from "@/components/sections/Process";
import { CtaSection } from "@/components/sections/CtaSection";
import { services } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Serviços contábeis",
  description:
    "Contabilidade empresarial, fiscal e tributário, departamento pessoal, abertura de empresas e consultoria financeira. Conheça as soluções da NEXUM.",
  path: "/servicos",
});

export default function ServicosPage() {
  return (
    <>
      <PageHero
        eyebrow="Serviços"
        title="Soluções contábeis para cada etapa do seu negócio."
        lead="Uma estrutura completa de serviços para simplificar sua rotina e apoiar a gestão da sua empresa."
        crumbs={[{ name: "Serviços", path: "/servicos" }]}
      />

      <section className="section" aria-label="Lista de serviços">
        <div className="container svc-rows">
          {services.map((s, i) => (
            <article key={s.slug} className={`svc-row ${i % 2 ? "svc-row--flip" : ""}`}>
              <div className="svc-row__media reveal">
                <Image src={s.image} alt={s.imageAlt} fill sizes="(min-width: 960px) 540px, 100vw" />
              </div>
              <div className="svc-row__text">
                <span className="svc-card__icon reveal" style={{ marginBottom: 0 }}>
                  <ServiceIcon name={s.icon} size={24} strokeWidth={1.8} />
                </span>
                <h2 className="reveal">{s.title}</h2>
                <p className="reveal">{s.short}</p>
                <ul className="check-list reveal">
                  {s.includes.slice(0, 4).map((it) => (
                    <li key={it}>
                      <Check size={16} aria-hidden="true" /> {it}
                    </li>
                  ))}
                </ul>
                <Link href={`/servicos/${s.slug}`} className="btn btn--dark reveal">
                  Saiba mais <span className="sr-only">sobre {s.title}</span>
                  <ArrowRight size={18} className="btn-arrow" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Process />
      <CtaSection />
    </>
  );
}
