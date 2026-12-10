/**
 * Logotipo NEXUM.
 * Símbolo: um "N" formado por duas hastes e uma diagonal turquesa
 * que conecta dois nós — conexão, integração e fluxo de informação.
 * A haste direita é mais alta que a esquerda, sugerindo crescimento.
 *
 * Variantes:
 *  - "horizontal": símbolo + NEXUM + CONTABILIDADE
 *  - "symbol": apenas o símbolo (versão reduzida)
 */
type Props = {
  variant?: "horizontal" | "symbol";
  tone?: "dark" | "light"; // dark = para fundos claros; light = para fundos escuros
  className?: string;
  size?: number;
};

export function LogoSymbol({
  tone = "dark",
  size = 40,
  className,
}: {
  tone?: "dark" | "light";
  size?: number;
  className?: string;
}) {
  const stem = tone === "light" ? "#FFFFFF" : "#101D32";
  const ring = tone === "light" ? "#101D32" : "#FFFFFF";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* haste esquerda */}
      <path d="M10 33V13" stroke={stem} strokeWidth="5.2" strokeLinecap="round" />
      {/* haste direita (mais alta = crescimento) */}
      <path d="M30 27V6" stroke={stem} strokeWidth="5.2" strokeLinecap="round" />
      {/* diagonal de conexão */}
      <path d="M10 13L30 27" stroke="#29A8A0" strokeWidth="5.2" strokeLinecap="round" />
      {/* nós */}
      <circle cx="10" cy="13" r="4.6" fill="#29A8A0" stroke={ring} strokeWidth="2.2" />
      <circle cx="30" cy="27" r="4.6" fill="#29A8A0" stroke={ring} strokeWidth="2.2" />
    </svg>
  );
}

export function Logo({ variant = "horizontal", tone = "dark", className, size = 38 }: Props) {
  if (variant === "symbol") return <LogoSymbol tone={tone} size={size} className={className} />;
  return (
    <span className={`logo logo--${tone} ${className ?? ""}`}>
      <LogoSymbol tone={tone} size={size} />
      <span className="logo__type">
        <span className="logo__name">NEXUM</span>
        <span className="logo__sub">CONTABILIDADE</span>
      </span>
    </span>
  );
}
