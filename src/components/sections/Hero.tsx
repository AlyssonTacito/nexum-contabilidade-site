import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DashboardPreview } from "@/components/dashboard/DashboardPreview";
import { WhatsAppIcon } from "@/components/ui/Icon";
import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";

/**
 * Assinatura visual: a "malha de conexões" — linhas de razão contábil
 * (ledger) atravessadas por um traço turquesa que liga nós, desenhado
 * na entrada. Ela conecta o título ao painel, como o nome NEXUM sugere.
 */
function ConnectionMesh() {
  return (
    <svg className="hero__mesh" viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g className="hero__mesh-ledger">
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={i} x1="0" x2="1440" y1={60 + i * 56} y2={60 + i * 56} />
        ))}
      </g>
      <path
        className="hero__mesh-path"
        pathLength={1}
        d="M-20 620 C 110 620, 170 500, 260 500 S 360 400, 410 400 M 1030 400 C 1100 400, 1150 270, 1230 270 S 1360 150, 1460 150"
      />
      <g className="hero__mesh-nodes">
        <circle cx="260" cy="500" r="5" />
        <circle cx="410" cy="400" r="5" />
        <circle cx="1030" cy="400" r="5" />
        <circle cx="1230" cy="270" r="5" />
      </g>
    </svg>
  );
}

export function Hero() {
  return (
    <section className="hero on-dark" aria-labelledby="hero-title">
      <ConnectionMesh />
      <div className="container hero__inner">
        <p className="hero__eyebrow">
          <span className="hero__pill">NEXUM</span>
          Contabilidade digital e consultoria empresarial
        </p>
        <h1 id="hero-title" className="hero__title">
          Contabilidade <span className="hero__em">inteligente</span> para impulsionar seus negócios.
        </h1>
        <p className="hero__lead">
          Mais do que números: tecnologia, estratégia e inteligência contábil para simplificar sua gestão e
          ajudar sua empresa a crescer.
        </p>
        <div className="hero__actions">
          <Link href="/servicos" className="btn btn--primary">
            Conheça nossas soluções <ArrowRight size={18} className="btn-arrow" aria-hidden="true" />
          </Link>
          <a
            href={whatsappLink(site.whatsappMessages.specialist)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--ghost-light"
          >
            <WhatsAppIcon size={18} /> Fale com um especialista
          </a>
        </div>
      </div>
      <div className="container hero__stage">
        <div className="hero__horizon" aria-hidden="true" />
        <DashboardPreview />
      </div>
    </section>
  );
}
