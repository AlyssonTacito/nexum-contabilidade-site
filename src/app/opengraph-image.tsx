import { ImageResponse } from "next/og";

export const alt = "NEXUM Contabilidade — Contabilidade digital e consultoria empresarial";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagem Open Graph padrão, gerada no build. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#101D32",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(41,168,160,0.35), transparent 45%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 40 40">
            <path d="M10 33V13" stroke="#FFFFFF" strokeWidth="5.2" strokeLinecap="round" />
            <path d="M30 27V6" stroke="#FFFFFF" strokeWidth="5.2" strokeLinecap="round" />
            <path d="M10 13L30 27" stroke="#29A8A0" strokeWidth="5.2" strokeLinecap="round" />
            <circle cx="10" cy="13" r="4.6" fill="#29A8A0" stroke="#101D32" strokeWidth="2.2" />
            <circle cx="30" cy="27" r="4.6" fill="#29A8A0" stroke="#101D32" strokeWidth="2.2" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 44, fontWeight: 800, letterSpacing: 6 }}>NEXUM</span>
            <span style={{ fontSize: 16, letterSpacing: 10, color: "#45C2B9" }}>CONTABILIDADE</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <span style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.08, maxWidth: 900 }}>
            Contabilidade inteligente para impulsionar seus negócios.
          </span>
          <span style={{ fontSize: 26, color: "#A9B8C9" }}>Contabilidade digital e consultoria empresarial</span>
        </div>
      </div>
    ),
    size,
  );
}
