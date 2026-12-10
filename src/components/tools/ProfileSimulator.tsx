"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Info, RotateCcw } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/Icon";
import { services } from "@/content/services";
import { whatsappLink } from "@/lib/whatsapp";

type Answers = {
  business: string;
  revenue: string;
  employees: string;
  city: string;
  state: string;
  service: string;
};

const UFS = [
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA",
  "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO",
];

const steps = [
  {
    key: "business",
    title: "Qual é o tipo do seu negócio?",
    help: "Escolha a opção que melhor descreve a sua empresa hoje.",
    options: ["MEI", "Prestação de serviços", "Comércio e varejo", "Indústria", "Ainda vou abrir a empresa", "Outro"],
  },
  {
    key: "revenue",
    title: "Qual é o faturamento mensal aproximado?",
    help: "Uma faixa aproximada é suficiente. Essa informação ajuda a entender o porte do negócio.",
    options: ["Ainda não faturo", "Até R$ 6.750", "De R$ 6.750 a R$ 30 mil", "De R$ 30 mil a R$ 100 mil", "De R$ 100 mil a R$ 400 mil", "Acima de R$ 400 mil"],
  },
  {
    key: "employees",
    title: "Quantos funcionários a empresa tem?",
    help: "Considere colaboradores registrados.",
    options: ["Nenhum", "1 a 5", "6 a 20", "21 a 50", "Mais de 50"],
  },
  { key: "location", title: "Onde a empresa está localizada?", help: "Informe a cidade e o estado (UF)." },
  {
    key: "service",
    title: "Qual serviço mais interessa a você?",
    help: "Você poderá conversar sobre outros serviços depois.",
    options: [...services.map((s) => s.title), "Ainda não sei"],
  },
] as const;

const empty: Answers = { business: "", revenue: "", employees: "", city: "", state: "", service: "" };

const summaryLabels: [keyof Answers | "location", string][] = [
  ["business", "Tipo de negócio"],
  ["revenue", "Faturamento mensal"],
  ["employees", "Funcionários"],
  ["location", "Cidade / UF"],
  ["service", "Serviço de interesse"],
];

export function ProfileSimulator() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>(empty);
  const [error, setError] = useState("");
  const headingRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const total = steps.length;
  const done = step === total;

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  const valid = (i: number) => {
    const s = steps[i];
    if (s.key === "location") return answers.city.trim().length >= 2 && UFS.includes(answers.state);
    return Boolean(answers[s.key as keyof Answers]);
  };

  const next = () => {
    if (!valid(step)) {
      setError(steps[step].key === "location" ? "Informe a cidade e selecione o estado." : "Selecione uma opção para continuar.");
      return;
    }
    setError("");
    setStep((s) => s + 1);
  };

  const back = () => {
    setError("");
    setStep((s) => Math.max(0, s - 1));
  };

  const value = (k: keyof Answers | "location") =>
    k === "location" ? `${answers.city.trim()} / ${answers.state}` : answers[k];

  const message = [
    "Olá! Usei o simulador de perfil empresarial no site da NEXUM Contabilidade.",
    "",
    ...summaryLabels.map(([k, l]) => `• ${l}: ${value(k)}`),
    "",
    "Gostaria de conversar sobre como vocês podem ajudar minha empresa.",
  ].join("\n");

  const progress = Math.round((Math.min(step, total) / total) * 100);

  return (
    <div className="sim">
      <div className="sim__progress">
        <div className="sim__progress-top">
          <span>
            {done ? (
              <strong>Resumo do perfil</strong>
            ) : (
              <>
                Etapa <strong>{step + 1}</strong> de {total}
              </>
            )}
          </span>
          <span aria-hidden="true">{progress}%</span>
        </div>
        <div
          className="sim__bar"
          role="progressbar"
          aria-label="Progresso do simulador"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
        >
          <span style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div ref={headingRef} tabIndex={-1} style={{ outline: "none" }}>
        {!done ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              next();
            }}
            noValidate
          >
            <fieldset className="sim__step" key={step} aria-describedby={`sim-help-${step} ${error ? "sim-err" : ""}`}>
              <legend>{steps[step].title}</legend>
              <p className="sim__help" id={`sim-help-${step}`}>
                {steps[step].help}
              </p>

              {"options" in steps[step] && steps[step].options ? (
                <div className="options">
                  {steps[step].options!.map((opt) => {
                    const k = steps[step].key as keyof Answers;
                    return (
                      <label key={opt} className="option">
                        <input
                          type="radio"
                          name={k}
                          value={opt}
                          checked={answers[k] === opt}
                          onChange={() => {
                            setAnswers((a) => ({ ...a, [k]: opt }));
                            setError("");
                          }}
                        />
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </div>
              ) : (
                <div className="form__grid">
                  <div className="field">
                    <label htmlFor="sim-city">Cidade</label>
                    <input
                      id="sim-city"
                      type="text"
                      autoComplete="address-level2"
                      maxLength={60}
                      value={answers.city}
                      onChange={(e) => setAnswers((a) => ({ ...a, city: e.target.value.replace(/[<>]/g, "") }))}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="sim-state">Estado (UF)</label>
                    <select
                      id="sim-state"
                      autoComplete="address-level1"
                      value={answers.state}
                      onChange={(e) => setAnswers((a) => ({ ...a, state: e.target.value }))}
                    >
                      <option value="">Selecione</option>
                      {UFS.map((uf) => (
                        <option key={uf}>{uf}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {error && (
                <p className="field__error" id="sim-err" role="alert">
                  {error}
                </p>
              )}
            </fieldset>

            <div className="sim__nav">
              <button type="button" className="btn btn--ghost" onClick={back} disabled={step === 0}>
                <ArrowLeft size={18} aria-hidden="true" /> Voltar
              </button>
              <button type="submit" className="btn btn--dark">
                {step === total - 1 ? "Ver resumo" : "Continuar"} <ArrowRight size={18} className="btn-arrow" aria-hidden="true" />
              </button>
            </div>
          </form>
        ) : (
          <div className="sim__step">
            <h2 className="sim__done-title" style={{ fontSize: "var(--fs-xl)" }}>
              Confira o resumo do seu perfil
            </h2>
            <dl className="sim__summary">
              {summaryLabels.map(([k, label], i) => (
                <div key={k}>
                  <dt>{label}</dt>
                  <dd>{value(k)}</dd>
                  <dd className="sim__edit-wrap">
                    <button type="button" className="sim__edit" onClick={() => setStep(i)} aria-label={`Editar ${label}`}>
                      Editar
                    </button>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="notice">
              <Info size={18} aria-hidden="true" />
              <span>
                Este resumo serve apenas para iniciar a conversa. Ele <strong>não é um diagnóstico tributário</strong>: a
                análise do enquadramento e dos serviços adequados é feita pela equipe a partir das informações completas
                da empresa.
              </span>
            </p>
            <div className="sim__nav">
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => {
                  setAnswers(empty);
                  setStep(0);
                }}
              >
                <RotateCcw size={17} aria-hidden="true" /> Recomeçar
              </button>
              <a className="btn btn--primary" href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={18} /> Enviar resumo pelo WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
