import { MessageCircle } from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";
import { JsonLd } from "@/components/ui/JsonLd";
import { faq } from "@/content/faq";
import { faqJsonLd } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";

export function FaqSection() {
  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <div className="container faq__grid">
        <div className="faq__intro">
          <span className="eyebrow reveal">FAQ</span>
          <h2 id="faq-title" className="section-title reveal">
            Dúvidas frequentes.
          </h2>
          <p className="section-lead reveal">
            Reunimos respostas para as perguntas mais comuns. Se a sua dúvida não estiver aqui, fale com a nossa equipe.
          </p>
          <a
            className="btn btn--ghost reveal"
            href={whatsappLink("Olá! Tenho uma dúvida sobre os serviços da NEXUM Contabilidade.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={18} aria-hidden="true" /> Enviar minha dúvida
          </a>
        </div>
        <div className="reveal">
          <Accordion items={faq} />
        </div>
      </div>
      <JsonLd data={faqJsonLd(faq)} />
    </section>
  );
}
