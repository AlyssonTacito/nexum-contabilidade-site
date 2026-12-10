"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/Icon";
import { whatsappLink } from "@/lib/whatsapp";

/** Botão flutuante de WhatsApp + botão "voltar ao topo". */
export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="floating">
      <button
        type="button"
        className={`floating__top ${showTop ? "is-visible" : ""}`}
        onClick={() => {
          const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        }}
        aria-label="Voltar ao topo"
        tabIndex={showTop ? 0 : -1}
        aria-hidden={!showTop}
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>
      <a
        className="floating__wa"
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar com a NEXUM no WhatsApp"
      >
        <WhatsAppIcon size={26} />
        <span className="floating__wa-label">Fale conosco</span>
      </a>
    </div>
  );
}
