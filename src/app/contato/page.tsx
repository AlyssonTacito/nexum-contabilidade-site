import { PageHero } from "@/components/ui/PageHero";
import { ContactInfo } from "@/components/sections/ContactSection";
import { ContactForm } from "@/components/contact/ContactForm";
import { FaqSection } from "@/components/sections/FaqSection";
import { WhatsAppIcon } from "@/components/ui/Icon";
import { site } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata = buildMetadata({
  title: "Contato",
  description:
    "Fale com a NEXUM Contabilidade pelo formulário, WhatsApp, telefone ou e-mail. Solicite uma proposta para a sua empresa.",
  path: "/contato",
});

export default function ContatoPage() {
  return (
    <>
      <PageHero
        eyebrow="Contato"
        title="Vamos conversar sobre o seu negócio."
        lead="Envie sua mensagem pelo formulário ou fale diretamente com a nossa equipe."
        crumbs={[{ name: "Contato", path: "/contato" }]}
      >
        <div className="page-hero__actions">
          <a className="btn btn--primary" href={whatsappLink(site.whatsappMessages.specialist)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={18} /> Falar pelo WhatsApp
          </a>
        </div>
      </PageHero>
      <section className="section section--muted">
        <div className="container contact__grid">
          <ContactInfo />
          <div className="contact__form">
            <h2 className="detail__h2" style={{ marginTop: 0 }}>
              Envie uma mensagem
            </h2>
            <ContactForm />
          </div>
        </div>
      </section>
      <FaqSection />
    </>
  );
}
