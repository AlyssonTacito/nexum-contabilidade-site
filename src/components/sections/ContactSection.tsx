import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/Icon";
import { fullAddress, site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";

export function ContactInfo() {
  const c = site.contact;
  const items = [
    { icon: <WhatsAppIcon size={18} />, label: "WhatsApp", value: c.whatsappDisplay, href: whatsappLink(), external: true },
    { icon: <Phone size={18} aria-hidden="true" />, label: "Telefone", value: c.phoneDisplay, href: `tel:${c.phone}` },
    { icon: <Mail size={18} aria-hidden="true" />, label: "E-mail", value: c.email, href: `mailto:${c.email}` },
    ...(c.instagram.url
      ? [{ icon: <InstagramIcon size={18} />, label: "Instagram", value: c.instagram.handle, href: c.instagram.url, external: true }]
      : []),
    { icon: <MapPin size={18} aria-hidden="true" />, label: "Endereço", value: fullAddress() },
  ];
  return (
    <div className="contact-info">
      {!site.contactConfigured && (
        <p className="badge badge--placeholder contact-info__flag">Dados de contato a configurar</p>
      )}
      <ul className="contact-info__list">
        {items.map((it) => (
          <li key={it.label}>
            <span className="contact-info__icon">{it.icon}</span>
            <span>
              <span className="contact-info__label">{it.label}</span>
              {it.href ? (
                <a
                  href={it.href}
                  {...(it.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="contact-info__value"
                >
                  {it.value}
                </a>
              ) : (
                <span className="contact-info__value">{it.value}</span>
              )}
            </span>
          </li>
        ))}
        <li>
          <span className="contact-info__icon">
            <Clock size={18} aria-hidden="true" />
          </span>
          <span>
            <span className="contact-info__label">Horário de atendimento</span>
            {c.hours.map((h) => (
              <span key={h.days} className="contact-info__value contact-info__hours">
                {h.days}: {h.time}
              </span>
            ))}
          </span>
        </li>
      </ul>
      <MapEmbed />
    </div>
  );
}

/** O mapa só carrega (iframe de terceiros) quando o endereço real for configurado. */
export function MapEmbed() {
  if (!site.contactConfigured) {
    return (
      <div className="map map--placeholder" role="note">
        <MapPin size={22} aria-hidden="true" />
        <p>O mapa do Google será exibido aqui após a configuração do endereço em <code>src/config/site.ts</code>.</p>
      </div>
    );
  }
  const q = encodeURIComponent(fullAddress());
  return (
    <div className="map">
      <iframe
        title={`Mapa: localização da ${site.name}`}
        src={`https://www.google.com/maps?q=${q}&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}

export function ContactSection() {
  return (
    <section className="section section--muted contact" id="contato" aria-labelledby="contact-title">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow reveal">Contato</span>
          <h2 id="contact-title" className="section-title reveal">
            Vamos conversar sobre o seu negócio.
          </h2>
          <p className="section-lead reveal">
            Envie sua mensagem pelo formulário ou fale diretamente com a nossa equipe pelo WhatsApp.
          </p>
        </div>
        <div className="contact__grid">
          <div className="reveal">
            <ContactInfo />
          </div>
          <div className="contact__form reveal">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
