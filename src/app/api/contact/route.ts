import { contactSchema, fieldErrors, type ContactData } from "@/lib/contact-schema";
import { rateLimit } from "@/lib/rate-limit";
import { site } from "@/config/site";

/**
 * POST /api/contact
 * 1. Verifica origem, tamanho e tipo do conteúdo
 * 2. Limita envios por IP
 * 3. Valida e sanitiza com o mesmo schema do front-end (Zod)
 * 4. Bloqueia spam (honeypot + tempo mínimo de preenchimento)
 * 5. Envia por e-mail via Resend (credenciais em variáveis de ambiente)
 * Nenhum dado é armazenado pelo site.
 */

const MAX_BODY = 16 * 1024;
const MIN_FILL_MS = 3000;

const json = (status: number, body: Record<string, unknown>, headers: Record<string, string> = {}) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true; // alguns clientes não enviam Origin em same-origin
  try {
    const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return json(403, { ok: false, message: "Origem não permitida." });
  }
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json(415, { ok: false, message: "Formato de envio inválido." });
  }

  const ip = (request.headers.get("x-forwarded-for")?.split(",")[0] ?? request.headers.get("x-real-ip") ?? "anon").trim();
  const limited = rateLimit(`contact:${ip}`);
  if (!limited.ok) {
    return json(
      429,
      { ok: false, message: "Muitas tentativas em pouco tempo. Aguarde alguns minutos ou fale conosco pelo WhatsApp." },
      { "Retry-After": String(limited.retryAfter) },
    );
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY) {
    return json(413, { ok: false, message: "Mensagem muito grande." });
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, message: "Não foi possível ler os dados enviados." });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const errors = fieldErrors(parsed.error);
    // Honeypot preenchido: resposta genérica, sem revelar o motivo.
    if (errors.website) return json(400, { ok: false, message: "Não foi possível enviar a mensagem." });
    return json(422, { ok: false, message: "Alguns campos precisam de revisão.", errors });
  }

  const data = parsed.data;
  const elapsed = Date.now() - data.startedAt;
  if (elapsed < MIN_FILL_MS || elapsed > 24 * 60 * 60 * 1000) {
    return json(400, { ok: false, message: "Não foi possível validar o envio. Recarregue a página e tente novamente." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    // Sem integração configurada: NÃO simulamos sucesso.
    console.warn("[contact] Envio de e-mail não configurado (RESEND_API_KEY / CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL).");
    return json(503, {
      ok: false,
      message:
        "O envio pelo formulário ainda não está disponível. Por favor, fale conosco pelo WhatsApp ou e-mail enquanto finalizamos a configuração.",
    });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()),
        reply_to: data.email,
        subject: `Novo contato pelo site — ${data.name}${data.company ? ` (${data.company})` : ""}`,
        text: plainText(data),
        html: html(data),
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!res.ok) {
      console.error("[contact] Falha no provedor de e-mail:", res.status, await res.text().catch(() => ""));
      return json(502, { ok: false, message: "O serviço de envio não respondeu como esperado. Tente novamente em instantes." });
    }
  } catch (err) {
    console.error("[contact] Erro ao enviar e-mail:", err);
    return json(502, { ok: false, message: "O serviço de envio está indisponível no momento. Tente novamente em instantes." });
  }

  return json(200, {
    ok: true,
    message: "Recebemos sua mensagem. Nossa equipe retornará pelo e-mail ou telefone informado.",
  });
}

export function GET() {
  return json(405, { ok: false, message: "Método não permitido." }, { Allow: "POST" });
}

function rows(d: ContactData): [string, string][] {
  return [
    ["Nome", d.name],
    ["Empresa", d.company || "—"],
    ["E-mail", d.email],
    ["Telefone", d.phone],
    ["Perfil do negócio", d.profile],
    ["Serviço de interesse", d.service],
    ["Consentimento LGPD", "Sim"],
  ];
}

function plainText(d: ContactData) {
  return `${rows(d)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n")}\n\nMensagem:\n${d.message}\n\n— Enviado pelo formulário do site ${site.name}`;
}

function html(d: ContactData) {
  const tr = rows(d)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px;color:#526274">${k}</td><td style="padding:6px 12px;color:#101D32;font-weight:600">${escapeHtml(v)}</td></tr>`,
    )
    .join("");
  return `<div style="font-family:Arial,sans-serif">
<h2 style="color:#101D32">Novo contato pelo site</h2>
<table style="border-collapse:collapse">${tr}</table>
<h3 style="color:#101D32">Mensagem</h3>
<p style="white-space:pre-wrap;color:#263442">${escapeHtml(d.message)}</p>
<p style="color:#8296ab;font-size:12px">Enviado pelo formulário do site ${escapeHtml(site.name)}.</p>
</div>`;
}
