import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { InstagramIcon, LinkedinIcon, WhatsAppIcon } from "@/components/ui/Icon";
import { fullAddress, mainNav, site, toolsNav } from "@/config/site";
import { services } from "@/content/services";
import { segments } from "@/content/segments";
import { whatsappLink } from "@/lib/whatsapp";
import { CurrentYear } from "./CurrentYear";

export function Footer() {
  const c = site.contact;
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo tone="light" size={40} />
            <p>{site.description}</p>
            <div className="footer__social">
              {c.instagram.url && (
                <a href={c.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Instagram da NEXUM">
                  <InstagramIcon size={18} />
                </a>
              )}
              {c.linkedin.url && (
                <a href={c.linkedin.url} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn da NEXUM">
                  <LinkedinIcon size={17} />
                </a>
              )}
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp da NEXUM">
                <WhatsAppIcon size={18} />
              </a>
            </div>
          </div>

          <nav className="footer__col" aria-label="Institucional">
            <h2>Navegação</h2>
            <ul>
              {mainNav.map((i) => (
                <li key={i.href}>
                  <Link href={i.href}>{i.label}</Link>
                </li>
              ))}
              {toolsNav.map((i) => (
                <li key={i.href}>
                  <Link href={i.href}>{i.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer__col" aria-label="Serviços">
            <h2>Serviços</h2>
            <ul>
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/servicos/${s.slug}`}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer__col" aria-label="Público atendido">
            <h2>Para quem</h2>
            <ul>
              {segments.map((s) => (
                <li key={s.slug}>
                  <Link href={`/para-quem-atendemos/${s.slug}`}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col footer__contact">
            <h2>Contato</h2>
            <ul>
              <li>
                <WhatsAppIcon size={16} />
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">{c.whatsappDisplay}</a>
              </li>
              <li>
                <Phone size={16} aria-hidden="true" />
                <a href={`tel:${c.phone}`}>{c.phoneDisplay}</a>
              </li>
              <li>
                <Mail size={16} aria-hidden="true" />
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </li>
              <li>
                <MapPin size={16} aria-hidden="true" />
                <span>{fullAddress()}</span>
              </li>
              <li>
                <Clock size={16} aria-hidden="true" />
                <span>{c.hours[0].days}, {c.hours[0].time}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © <CurrentYear /> {site.legalName}. Todos os direitos reservados.
            {site.cnpj ? ` CNPJ ${site.cnpj}.` : ""}
            {site.crc ? ` CRC ${site.crc}.` : ""}
          </p>
          <div className="footer__legal">
            <Link href="/politica-de-privacidade">Política de privacidade</Link>
            <Link href="/contato">Fale conosco</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
