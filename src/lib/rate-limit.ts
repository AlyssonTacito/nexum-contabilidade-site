/**
 * Limite simples de requisições em memória (janela deslizante).
 * Suficiente para um site institucional em uma instância. Em
 * produção com várias instâncias, substitua por um store
 * compartilhado (ex.: Upstash Redis) ou pelas regras de rate limit
 * do firewall da hospedagem — veja o README.
 */
const hits = new Map<string, number[]>();

export function rateLimit(key: string, limit = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return { ok: false, retryAfter: Math.ceil((windowMs - (now - recent[0])) / 1000) };
  }
  recent.push(now);
  hits.set(key, recent);
  // limpeza ocasional
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= windowMs)) hits.delete(k);
  }
  return { ok: true, retryAfter: 0 };
}
