import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ServiceIcon, WhatsAppIcon } from "@/components/ui/Icon";
import { Accordion } from "@/components/ui/Accordion";
import { JsonLd } from "@/components/ui/JsonLd";
import { ContactForm } from "@/components/contact/ContactForm";
import { getService, services } from "@/content/services";
import { buildMetadata, faqJsonLd, serviceJsonLd } from "@/lib/seo";
import { serviceWhatsappMessage, whatsappLink } from "@/lib/whatsapp";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/servicos/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return buildMetadata({ title: s.title, description: s.short, path: `/servicos/${s.slug}`, image: s.image });
}

export default async function ServicePage({ params }: PageProps<"/servicos/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const others = services.filter((o) => o.slug !== s.slug);

  return (
    <>
      <PageHero
        eyebrow={s.title}
        title={s.headline}
        lead={s.short}
        crumbs={[
          { name: "Serviços", path: "/servicos" },
          { name: s.title, path: `/servicos/${s.slug}` },
        ]}
      >
        <div className="page-hero__actions">
          <a className="btn btn--primary" href={whatsappLink(serviceWhatsappMessage(s.title))} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={18} /> Falar sobre este serviço
          </a>
          <a className="btn btn--ghost-light" href="#proposta">
            Solicitar proposta
          </a>
        </div>
      </PageHero>

      <section className="section">
        <div className="container detail">
          <div className="detail__main">
            <div className="detail__media reveal">
              <Image src={s.image} alt={s.imageAlt} fill priority sizes="(min-width: 1040px) 720px, 100vw" />
            </div>
            <div className="prose reveal">
              <h2>Como funciona</h2>
              <p>{s.intro}</p>
            </div>

            <div className="reveal">
              <h2 className="detail__h2">O que está incluído</h2>
              <ul className="check-grid">
                {s.includes.map((it) => (
                  <li key={it}>
                    <Check size={16} aria-hidden="true" /> {it}
                  </li>
                ))}
              </ul>
              <p className="detail__footnote">O escopo final é definido em proposta, de acordo com as necessidades da empresa.</p>
            </div>

            <div className="reveal">
              <h2 className="detail__h2">Benefícios para a sua empresa</h2>
              <ul className="benefits">
                {s.benefits.map((b) => (
                  <li key={b.title}>
                    <h3>{b.title}</h3>
                    <p>{b.text}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal">
              <h2 className="detail__h2">Perguntas sobre {s.title.toLowerCase()}</h2>
              <Accordion items={s.faq} defaultOpen={null} />
            </div>
          </div>

          <aside className="detail__aside">
            <div className="aside-card aside-card--dark">
              <span className="svc-card__icon" style={{ background: "var(--teal-500)", color: "var(--navy-900)" }}>
                <ServiceIcon name={s.icon} size={24} strokeWidth={1.8} />
              </span>
              <h2>Indicado para</h2>
              <ul>
                {s.idealFor.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <a className="btn btn--primary btn--block" href={whatsappLink(serviceWhatsappMessage(s.title))} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={18} /> Conversar no WhatsApp
              </a>
            </div>
            <nav className="aside-card" aria-label="Outros serviços">
              <h2>Outros serviços</h2>
              <ul className="aside-links">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link href={`/servicos/${o.slug}`}>
                      <ServiceIcon name={o.icon} size={18} />
                      <span>{o.title}</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </section>

      <section className="section section--muted" id="proposta" aria-labelledby="proposta-title">
        <div className="container narrow">
          <div className="section-head section-head--center">
            <span className="eyebrow">Proposta</span>
            <h2 id="proposta-title" className="section-title">
              Solicite uma proposta de {s.title.toLowerCase()}.
            </h2>
            <p className="section-lead">Conte um pouco sobre o seu negócio. Nossa equipe retorna pelo canal informado.</p>
          </div>
          <div className="contact__form">
            <ContactForm defaultService={s.title} />
          </div>
        </div>
      </section>

      <JsonLd data={serviceJsonLd(s)} />
      <JsonLd data={faqJsonLd(s.faq)} />
    </>
  );
}
