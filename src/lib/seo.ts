import type { Metadata } from "next";
import { site } from "@/config/site";

type MetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
};

/** Gera title, description, canonical e Open Graph de cada página. */
export function buildMetadata({ title, description, path, image, type = "website", publishedTime }: MetaInput): Metadata {
  const url = `${site.url}${path}`;
  const images = image ? [{ url: image, width: 1200, height: 630, alt: title }] : undefined;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url,
      title: `${title} | ${site.name}`,
      description,
      siteName: site.name,
      locale: site.locale,
      ...(images ? { images } : {}),
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

/** Dados estruturados da empresa (AccountingService ⊂ LocalBusiness). */
export function organizationJsonLd() {
  const c = site.contact;
  const base: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    "@id": `${site.url}/#organization`,
    name: site.name,
    description: site.description,
    url: site.url,
    logo: `${site.url}/icon.svg`,
    image: `${site.url}/opengraph-image`,
    areaServed: "BR",
    knowsLanguage: "pt-BR",
  };
  // Dados de contato só entram no schema quando forem reais (SEO local).
  if (site.contactConfigured) {
    Object.assign(base, {
      telephone: c.phone,
      email: c.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: `${c.address.street}, ${c.address.district}`,
        addressLocality: c.address.city,
        addressRegion: c.address.state,
        postalCode: c.address.zip,
        addressCountry: c.address.country,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "08:00",
          closes: "17:00",
        },
      ],
      sameAs: [c.instagram.url, c.linkedin.url].filter(Boolean),
    });
  }
  return base;
}

export function serviceJsonLd(s: { title: string; short: string; slug: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.short,
    url: `${site.url}/servicos/${s.slug}`,
    serviceType: s.title,
    areaServed: "BR",
    provider: { "@id": `${site.url}/#organization` },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function articleJsonLd(a: { title: string; excerpt: string; slug: string; date: string; author: string; cover: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: a.title,
    description: a.excerpt,
    datePublished: a.date,
    author: { "@type": "Organization", name: a.author },
    publisher: { "@id": `${site.url}/#organization` },
    image: `${site.url}${a.cover}`,
    mainEntityOfPage: `${site.url}/conteudos/${a.slug}`,
  };
}
