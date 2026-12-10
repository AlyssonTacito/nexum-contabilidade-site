import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CircleAlert } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ServiceIcon, WhatsAppIcon } from "@/components/ui/Icon";
import { CtaSection } from "@/components/sections/CtaSection";
import { getSegment, segments } from "@/content/segments";
import { getService } from "@/content/services";
import { buildMetadata } from "@/lib/seo";
import { segmentWhatsappMessage, whatsappLink } from "@/lib/whatsapp";

export function generateStaticParams() {
  return segments.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/para-quem-atendemos/[slug]">) {
  const { slug } = await params;
  const s = getSegment(slug);
  if (!s) return {};
  return buildMetadata({
    title: `Contabilidade para ${s.title}`,
    description: `${s.short} ${s.intro.slice(0, 90)}…`,
    path: `/para-quem-atendemos/${s.slug}`,
    image: s.image,
  });
}

export default async function SegmentPage({ params }: PageProps<"/para-quem-atendemos/[slug]">) {
  const { slug } = await params;
  const s = getSegment(slug);
  if (!s) notFound();
  const related = s.services.map(getService).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const others = segments.filter((o) => o.slug !== s.slug);

  return (
    <>
      <PageHero
        eyebrow={`Soluções para ${s.title}`}
        title={s.headline}
        lead={s.short}
        crumbs={[
          { name: "Para quem atendemos", path: "/para-quem-atendemos" },
          { name: s.title, path: `/para-quem-atendemos/${s.slug}` },
        ]}
      >
        <div className="page-hero__actions">
          <a className="btn btn--primary" href={whatsappLink(segmentWhatsappMessage(s.title))} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={18} /> Falar com um especialista
          </a>
          <Link className="btn btn--ghost-light" href="/simulador">
            Usar o simulador de perfil
          </Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container seg-detail">
          <div className="seg-detail__media reveal">
            <Image src={s.image} alt={s.imageAlt} fill priority sizes="(min-width: 960px) 560px, 100vw" />
          </div>
          <div className="seg-detail__text">
            <span className="eyebrow reveal">{s.label}</span>
            <h2 className="section-title reveal">Como apoiamos {s.title.toLowerCase().startsWith("mei") ? "os MEIs" : s.title.toLowerCase()}</h2>
            <p className="section-lead reveal">{s.intro}</p>
            <div className="challenges reveal">
              <h3>Desafios comuns</h3>
              <ul>
                {s.challenges.map((c) => (
                  <li key={c}>
                    <CircleAlert size={16} aria-hidden="true" /> {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--muted" aria-labelledby="help-title">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow reveal">Como ajudamos</span>
            <h2 id="help-title" className="section-title reveal">
              Acompanhamento pensado para o seu perfil.
            </h2>
          </div>
          <ol className="help-steps">
            {s.howWeHelp.map((h, i) => (
              <li key={h.title} className="reveal" style={{ "--delay": `${i * 90}ms` } as React.CSSProperties}>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </li>
            ))}
          </ol>

          <h2 className="detail__h2" style={{ marginTop: "4rem" }}>
            Serviços relacionados
          </h2>
          <ul className="related">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/servicos/${r.slug}`} className="related__card">
                  <span className="svc-card__icon" style={{ margin: 0 }}>
                    <ServiceIcon name={r.icon} size={22} strokeWidth={1.8} />
                  </span>
                  <span>
                    <strong>{r.title}</strong>
                    <span>{r.short}</span>
                  </span>
                  <ArrowUpRight size={18} aria-hidden="true" className="related__arrow" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="others-title">
        <div className="container">
          <h2 id="others-title" className="detail__h2">
            Outros perfis atendidos
          </h2>
          <ul className="others">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/para-quem-atendemos/${o.slug}`}>
                  {o.title} <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaSection message={segmentWhatsappMessage(s.title)} />
    </>
  );
}
