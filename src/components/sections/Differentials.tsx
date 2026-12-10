import { BrainCircuit, Layers, MessagesSquare, Waypoints } from "lucide-react";

const items = [
  {
    icon: Waypoints,
    title: "Tecnologia aplicada",
    text: "Utilização de soluções digitais para simplificar processos e melhorar a organização.",
  },
  {
    icon: MessagesSquare,
    title: "Atendimento próximo",
    text: "Comunicação clara e acompanhamento conforme as necessidades dos clientes.",
  },
  {
    icon: BrainCircuit,
    title: "Inteligência contábil",
    text: "Informações organizadas para apoiar a gestão empresarial.",
  },
  {
    icon: Layers,
    title: "Organização e transparência",
    text: "Processos estruturados e comunicação objetiva.",
  },
];

export function Differentials() {
  return (
    <section className="section diff on-dark" aria-labelledby="diff-title">
      <div className="diff__lines" aria-hidden="true" />
      <div className="container diff__grid">
        <div className="diff__intro">
          <span className="eyebrow reveal">Diferenciais</span>
          <h2 id="diff-title" className="section-title reveal">
            Uma nova forma de cuidar da <span className="accent">contabilidade</span>.
          </h2>
          <p className="section-lead reveal">
            Unimos método, tecnologia e proximidade para que a contabilidade deixe de ser apenas uma obrigação e passe a
            apoiar a gestão.
          </p>
        </div>
        <ul className="diff__list">
          {items.map((it, i) => (
            <li key={it.title} className="diff__item reveal" style={{ "--delay": `${i * 90}ms` } as React.CSSProperties}>
              <span className="diff__icon">
                <it.icon size={22} aria-hidden="true" />
              </span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
