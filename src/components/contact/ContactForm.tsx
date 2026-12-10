"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/Icon";
import { contactSchema, fieldErrors, formatPhone, profileOptions, serviceOptions } from "@/lib/contact-schema";
import { whatsappLink } from "@/lib/whatsapp";

type Status = "idle" | "loading" | "success" | "error";

const initial = {
  name: "",
  company: "",
  email: "",
  phone: "",
  profile: "",
  service: "",
  message: "",
  consent: false,
  website: "",
};

const labels: Record<string, string> = {
  name: "Nome",
  email: "E-mail",
  phone: "Telefone",
  profile: "Perfil do negócio",
  service: "Serviço de interesse",
  message: "Mensagem",
  consent: "Consentimento",
};

export function ContactForm({ defaultService }: { defaultService?: string }) {
  const [values, setValues] = useState({ ...initial, service: defaultService ?? "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState("");
  const [attempted, setAttempted] = useState(false);
  // Momento da primeira interação (anti-spam: envios rápidos demais são bloqueados)
  const [startedAt, setStartedAt] = useState(0);
  const summaryRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const payload = (v = values) => ({ ...v, startedAt: startedAt || 1 });

  const validateField = (name: string, v = values) => {
    const r = contactSchema.safeParse(payload(v));
    const all = r.success ? {} : fieldErrors(r.error);
    setErrors((prev) => {
      const next = { ...prev };
      if (all[name]) next[name] = all[name];
      else delete next[name];
      return next;
    });
  };

  const set = (name: keyof typeof initial, value: string | boolean) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) validateField(name, next);
  };

  const blur = (name: string) => {
    setTouched((t) => ({ ...t, [name]: true }));
    validateField(name);
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "loading") return;
    const parsed = contactSchema.safeParse(payload());
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      setTouched(Object.fromEntries(Object.keys(labels).map((k) => [k, true])));
      setStatus("idle");
      setAttempted(true);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    setStatus("loading");
    setServerMsg("");
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15000);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload()),
        signal: controller.signal,
      });
      clearTimeout(timeout);
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: Record<string, string> };

      // Só confirma o envio quando o servidor confirma o recebimento.
      if (res.ok && data.ok) {
        setStatus("success");
        setServerMsg(data.message ?? "Mensagem enviada com sucesso.");
        setValues({ ...initial });
        setTouched({});
        setErrors({});
        setAttempted(false);
        setStartedAt(0);
      } else {
        if (data.errors) setErrors(data.errors);
        setStatus("error");
        setServerMsg(data.message ?? "Não foi possível enviar a mensagem agora.");
      }
    } catch {
      setStatus("error");
      setServerMsg("A conexão demorou ou falhou. Verifique sua internet e tente novamente.");
    }
    requestAnimationFrame(() => resultRef.current?.focus());
  }

  const visibleErrors = Object.entries(errors).filter(([k]) => labels[k]);
  const err = (name: string) => (touched[name] && errors[name] ? errors[name] : "");
  const fieldProps = (name: keyof typeof initial) => ({
    id: `cf-${name}`,
    name,
    "aria-invalid": err(name) ? true : undefined,
    "aria-describedby": err(name) ? `cf-${name}-err` : undefined,
    onBlur: () => blur(name),
  });

  if (status === "success") {
    return (
      <div className="form-result form-result--success" role="status" tabIndex={-1} ref={resultRef}>
        <CircleCheck size={28} aria-hidden="true" />
        <div>
          <h3>Mensagem enviada</h3>
          <p>{serverMsg}</p>
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => setStatus("idle")}>
            Enviar outra mensagem
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      className="form"
      noValidate
      onSubmit={onSubmit}
      aria-describedby="cf-required-note"
      onFocus={() => {
        if (!startedAt) setStartedAt(Date.now());
      }}
    >
      {attempted && visibleErrors.length > 0 && (
        <div className="form-summary" role="alert" tabIndex={-1} ref={summaryRef}>
          <p>
            <CircleAlert size={18} aria-hidden="true" /> Revise {visibleErrors.length === 1 ? "o campo" : "os campos"} abaixo:
          </p>
          <ul>
            {visibleErrors.map(([k, m]) => (
              <li key={k}>
                <a href={`#cf-${k}`}>
                  {labels[k]}: {m}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {status === "error" && (
        <div className="form-result form-result--error" role="alert" tabIndex={-1} ref={resultRef}>
          <CircleAlert size={22} aria-hidden="true" />
          <div>
            <p>
              <strong>Não foi possível enviar.</strong> {serverMsg}
            </p>
            <a className="link-arrow" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={16} /> Fale conosco pelo WhatsApp
            </a>
          </div>
        </div>
      )}

      <p id="cf-required-note" className="form__note">
        Campos marcados com <span aria-hidden="true">*</span>
        <span className="sr-only">asterisco</span> são obrigatórios.
      </p>

      <div className="form__grid">
        <div className="field">
          <label htmlFor="cf-name">
            Nome <span aria-hidden="true">*</span>
          </label>
          <input {...fieldProps("name")} type="text" autoComplete="name" required value={values.name} onChange={(e) => set("name", e.target.value)} maxLength={80} />
          {err("name") && <p className="field__error" id="cf-name-err">{err("name")}</p>}
        </div>

        <div className="field">
          <label htmlFor="cf-company">Nome da empresa</label>
          <input {...fieldProps("company")} type="text" autoComplete="organization" value={values.company} onChange={(e) => set("company", e.target.value)} maxLength={120} />
        </div>

        <div className="field">
          <label htmlFor="cf-email">
            E-mail <span aria-hidden="true">*</span>
          </label>
          <input {...fieldProps("email")} type="email" inputMode="email" autoComplete="email" required value={values.email} onChange={(e) => set("email", e.target.value)} maxLength={160} />
          {err("email") && <p className="field__error" id="cf-email-err">{err("email")}</p>}
        </div>

        <div className="field">
          <label htmlFor="cf-phone">
            Telefone / WhatsApp <span aria-hidden="true">*</span>
          </label>
          <input
            {...fieldProps("phone")}
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            required
            placeholder="(00) 00000-0000"
            value={values.phone}
            onChange={(e) => set("phone", formatPhone(e.target.value))}
          />
          {err("phone") && <p className="field__error" id="cf-phone-err">{err("phone")}</p>}
        </div>

        <div className="field">
          <label htmlFor="cf-profile">
            Perfil do negócio <span aria-hidden="true">*</span>
          </label>
          <select {...fieldProps("profile")} required value={values.profile} onChange={(e) => set("profile", e.target.value)}>
            <option value="">Selecione</option>
            {profileOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          {err("profile") && <p className="field__error" id="cf-profile-err">{err("profile")}</p>}
        </div>

        <div className="field">
          <label htmlFor="cf-service">
            Serviço de interesse <span aria-hidden="true">*</span>
          </label>
          <select {...fieldProps("service")} required value={values.service} onChange={(e) => set("service", e.target.value)}>
            <option value="">Selecione</option>
            {serviceOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          {err("service") && <p className="field__error" id="cf-service-err">{err("service")}</p>}
        </div>

        <div className="field field--full">
          <label htmlFor="cf-message">
            Mensagem <span aria-hidden="true">*</span>
          </label>
          <textarea
            {...fieldProps("message")}
            rows={5}
            required
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
            maxLength={2000}
            placeholder="Conte brevemente sobre o seu negócio e como podemos ajudar."
          />
          <p className="field__hint" aria-live="off">
            {values.message.length}/2000
          </p>
          {err("message") && <p className="field__error" id="cf-message-err">{err("message")}</p>}
        </div>

        {/* Honeypot anti-spam: invisível para pessoas */}
        <div className="hp" aria-hidden="true">
          <label htmlFor="cf-website">Não preencha este campo</label>
          <input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => set("website", e.target.value)} />
        </div>

        <div className="field field--full field--check">
          <input
            {...fieldProps("consent")}
            type="checkbox"
            checked={values.consent}
            onChange={(e) => {
              set("consent", e.target.checked);
              setTouched((t) => ({ ...t, consent: true }));
            }}
          />
          <label htmlFor="cf-consent">
            Concordo com o uso dos meus dados para retorno deste contato, conforme a{" "}
            <Link href="/politica-de-privacidade">Política de Privacidade</Link>. <span aria-hidden="true">*</span>
          </label>
          {err("consent") && <p className="field__error" id="cf-consent-err">{err("consent")}</p>}
        </div>
      </div>

      <button type="submit" className="btn btn--primary form__submit" disabled={status === "loading"} aria-busy={status === "loading"}>
        {status === "loading" ? (
          <>
            <LoaderCircle size={18} className="spin" aria-hidden="true" /> Enviando…
          </>
        ) : (
          <>
            Enviar mensagem <Send size={17} aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
