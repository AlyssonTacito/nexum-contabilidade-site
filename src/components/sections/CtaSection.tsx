import { ArrowRight } from "lucide-react";
import { LogoSymbol } from "@/components/brand/Logo";
import { whatsappLink } from "@/lib/whatsapp";

export function CtaSection({
  title = "Sua empresa merece uma contabilidade mais inteligente.",
  text = "Conheça uma nova forma de organizar sua gestão contábil e conte com uma equipe preparada para acompanhar as necessidades do seu negócio.",
  message,
}: {
  title?: string;
  text?: string;
  message?: string;
}) {
  return (
    <section className="cta on-dark" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta__box reveal">
          <div className="cta__mark" aria-hidden="true">
            <LogoSymbol tone="light" size={340} />
          </div>
          <div className="cta__content">
            <h2 id="cta-title">{title}</h2>
            <p>{text}</p>
            <a className="btn btn--primary" href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
              Quero conhecer a NEXUM <ArrowRight size={18} className="btn-arrow" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
