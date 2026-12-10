import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BrainCircuit, Cpu, Handshake } from "lucide-react";

export const pillars = [
  {
    icon: Cpu,
    title: "Tecnologia e inovação",
    text: "Soluções digitais aplicadas para tornar processos contábeis mais simples, ágeis e organizados.",
  },
  {
    icon: BrainCircuit,
    title: "Inteligência contábil",
    text: "Conhecimento técnico para transformar números em informações úteis para a gestão.",
  },
  {
    icon: Handshake,
    title: "Parceria empresarial",
    text: "Atendimento próximo, comunicação clara e atenção às necessidades de cada negócio.",
  },
];

export function About({ showLink = true }: { showLink?: boolean }) {
  return (
    <section className="section about" id="sobre" aria-labelledby="about-title">
      <div className="container">
        <div className="about__grid">
          <div className="about__media reveal">
            <div className="about__img about__img--main">
              <Image
                src="/images/sobre-equipe.jpg"
                alt="Equipe reunida em uma mesa de trabalho analisando informações e planejando estratégias"
                fill
                sizes="(min-width: 1000px) 520px, 90vw"
              />
            </div>
            <div className="about__img about__img--sub">
              <Image
                src="/images/sobre-parceria.jpg"
                alt="Dois profissionais comemorando um resultado em reunião de trabalho"
                fill
                sizes="(min-width: 1000px) 260px, 45vw"
              />
            </div>
            <div className="about__formula" aria-hidden="true">
              <span>Contabilidade</span>
              <i>+</i>
              <span>Tecnologia</span>
              <i>+</i>
              <span>Estratégia</span>
            </div>
          </div>

          <div className="about__text">
            <span className="eyebrow reveal">Sobre a NEXUM</span>
            <h2 id="about-title" className="section-title reveal">
              Conectamos contabilidade, tecnologia e <span className="accent">estratégia</span>.
            </h2>
            <div className="about__copy reveal">
              <p>
                A NEXUM Contabilidade nasceu com o propósito de tornar a gestão contábil mais simples, inteligente e
                estratégica.
              </p>
              <p>
                Unimos conhecimento contábil, tecnologia e atendimento próximo para oferecer soluções que ajudam
                empreendedores e empresas a manterem suas operações organizadas e tomarem decisões com mais clareza.
              </p>
              <p>
                Nosso compromisso é transformar processos contábeis em uma experiência mais eficiente, transparente e
                conectada às necessidades de cada negócio.
              </p>
            </div>
            {showLink && (
              <Link href="/sobre" className="link-arrow reveal">
                Conheça a NEXUM <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>

        <ul className="pillars">
          {pillars.map((p, i) => (
            <li key={p.title} className="pillar reveal" style={{ "--delay": `${i * 90}ms` } as React.CSSProperties}>
              <span className="pillar__icon">
                <p.icon size={22} aria-hidden="true" />
              </span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
