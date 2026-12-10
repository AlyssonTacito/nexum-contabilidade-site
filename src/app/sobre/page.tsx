import Image from "next/image";
import { Compass, Eye, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { About } from "@/components/sections/About";
import { Differentials } from "@/components/sections/Differentials";
import { Process } from "@/components/sections/Process";
import { CtaSection } from "@/components/sections/CtaSection";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Sobre a NEXUM",
  description:
    "Conheça a NEXUM Contabilidade: contabilidade digital e consultoria empresarial que conecta conhecimento contábil, tecnologia e atendimento próximo.",
  path: "/sobre",
});

const principles = [
  {
    icon: Compass,
    title: "Propósito",
    text: "Tornar a gestão contábil mais simples, inteligente e estratégica para empreendedores e empresas.",
  },
  {
    icon: Eye,
    title: "Visão",
    text: "Ser reconhecida como uma contabilidade moderna, que usa tecnologia e conhecimento para apoiar o crescimento dos clientes.",
  },
  {
    icon: ShieldCheck,
    title: "Valores",
    text: "Transparência, responsabilidade técnica, proximidade, organização e respeito à confiança de cada cliente.",
  },
];

export default function SobrePage() {
  return (
    <>
      <PageHero
        eyebrow="Sobre nós"
        title="Contabilidade que conecta números, pessoas e decisões."
        lead="A NEXUM é uma contabilidade digital e consultiva: unimos conhecimento técnico, tecnologia e atendimento próximo para simplificar a rotina das empresas."
        crumbs={[{ name: "Sobre nós", path: "/sobre" }]}
      />
      <About showLink={false} />

      <section className="section section--muted" aria-labelledby="principios-title">
        <div className="container principles">
          <div className="principles__media reveal">
            <Image
              src="/images/sobre-reuniao.jpg"
              alt="Profissionais em uma sala de reunião acompanhando uma apresentação"
              fill
              sizes="(min-width: 960px) 520px, 100vw"
            />
          </div>
          <div>
            <span className="eyebrow reveal">O que nos guia</span>
            <h2 id="principios-title" className="section-title reveal" style={{ margin: "1rem 0 2rem" }}>
              Princípios que orientam o nosso trabalho.
            </h2>
            <ul className="principles__list">
              {principles.map((p, i) => (
                <li key={p.title} className="reveal" style={{ "--delay": `${i * 90}ms` } as React.CSSProperties}>
                  <span className="pillar__icon">
                    <p.icon size={22} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Differentials />
      <Process />
      <CtaSection />
    </>
  );
}
