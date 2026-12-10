const steps = [
  { n: "01", title: "Primeiro contato", text: "O cliente apresenta seu negócio e suas necessidades." },
  { n: "02", title: "Entendimento", text: "A equipe analisa o perfil da empresa e identifica as demandas contábeis." },
  { n: "03", title: "Estruturação", text: "São definidos os serviços e procedimentos adequados." },
  { n: "04", title: "Acompanhamento", text: "O escritório realiza o acompanhamento contábil conforme o escopo contratado." },
];

/** Linha do tempo real (sequência de etapas) com conector que se preenche. */
export function Process() {
  return (
    <section className="section process" aria-labelledby="process-title">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow reveal">Como funciona</span>
          <h2 id="process-title" className="section-title reveal">
            Simples para começar. <span className="accent">Inteligente</span> para crescer.
          </h2>
        </div>
        <ol className="timeline" data-animate>
          <span className="timeline__track" aria-hidden="true">
            <span className="timeline__fill" />
          </span>
          {steps.map((s, i) => (
            <li key={s.n} className="timeline__step" style={{ "--i": i } as React.CSSProperties}>
              <span className="timeline__node" aria-hidden="true" />
              <span className="timeline__num" aria-hidden="true">
                {s.n}
              </span>
              <h3>
                <span className="sr-only">Etapa {i + 1}: </span>
                {s.title}
              </h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
