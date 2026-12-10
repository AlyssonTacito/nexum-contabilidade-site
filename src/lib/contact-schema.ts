import { z } from "zod";
import { services } from "@/content/services";
import { segments } from "@/content/segments";

/** Opções exibidas nos selects (também validadas no servidor). */
export const profileOptions = [...segments.map((s) => s.title), "Outro"] as const;
export const serviceOptions = [...services.map((s) => s.title), "Ainda não sei"] as const;

// Remove caracteres de controle e sinais usados em injeção de HTML.
const clean = (v: string) =>
  v
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .trim();

const text = (min: number, max: number, label: string) =>
  z
    .string()
    .transform(clean)
    .pipe(
      z
        .string()
        .min(min, `Informe ${label}.`)
        .max(max, `${label[0].toUpperCase()}${label.slice(1)} deve ter no máximo ${max} caracteres.`),
    );

export const contactSchema = z.object({
  name: text(2, 80, "seu nome"),
  company: z
    .string()
    .transform(clean)
    .pipe(z.string().max(120, "O nome da empresa deve ter no máximo 120 caracteres."))
    .optional()
    .default(""),
  email: z
    .string()
    .trim()
    .max(160, "E-mail muito longo.")
    .pipe(z.email("Informe um e-mail válido, como nome@empresa.com.br.")),
  phone: z
    .string()
    .trim()
    .refine((v) => {
      const d = v.replace(/\D/g, "");
      return d.length >= 10 && d.length <= 13;
    }, "Informe um telefone com DDD, como (11) 91234-5678."),
  profile: z.enum(profileOptions, { error: "Selecione o perfil do negócio." }),
  service: z.enum(serviceOptions, { error: "Selecione o serviço de interesse." }),
  message: text(10, 2000, "uma mensagem com pelo menos 10 caracteres"),
  consent: z.literal(true, { error: "É necessário concordar com a Política de Privacidade para enviar." }),
  // Anti-spam
  website: z.string().max(0).optional().default(""), // honeypot: deve ficar vazio
  startedAt: z.number().int().positive(),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;

/** Converte erros do Zod em { campo: mensagem }. */
export function fieldErrors(error: z.ZodError) {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

export function formatPhone(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}
