import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock, Info, UserRound } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { JsonLd } from "@/components/ui/JsonLd";
import { CtaSection } from "@/components/sections/CtaSection";
import { ShareLinks } from "@/components/blog/ShareLinks";
import { articles, formatDate, getArticle, sortedArticles } from "@/content/articles";
import { articleJsonLd, buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/conteudos/[slug]">) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return buildMetadata({
    title: a.title,
    description: a.excerpt,
    path: `/conteudos/${a.slug}`,
    image: a.cover,
    type: "article",
    publishedTime: a.date,
  });
}

export default async function ArticlePage({ params }: PageProps<"/conteudos/[slug]">) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const more = sortedArticles().filter((x) => x.slug !== a.slug).slice(0, 2);

  return (
    <>
      <PageHero
        eyebrow={a.category}
        title={a.title}
        lead={a.excerpt}
        crumbs={[
          { name: "Conteúdos", path: "/conteudos" },
          { name: a.title, path: `/conteudos/${a.slug}` },
        ]}
      >
        <ul className="article-meta">
          <li>
            <CalendarDays size={16} aria-hidden="true" /> <time dateTime={a.date}>{formatDate(a.date)}</time>
          </li>
          <li>
            <UserRound size={16} aria-hidden="true" /> {a.author}
          </li>
          <li>
            <Clock size={16} aria-hidden="true" /> {a.readingMinutes} min de leitura
          </li>
        </ul>
      </PageHero>

      <article className="section article">
        <div className="container article__container">
          <div className="article__cover">
            <Image src={a.cover} alt={a.coverAlt} fill priority sizes="(min-width: 900px) 820px, 100vw" />
          </div>

          {a.isSample && (
            <p className="notice article__sample">
              <Info size={18} aria-hidden="true" />
              <span>
                <strong>Conteúdo de exemplo.</strong> Este artigo é demonstrativo e deve ser revisado pela equipe da
                NEXUM antes da publicação definitiva.
              </span>
            </p>
          )}

          <div className="prose">
            {a.body.map((b, i) => {
              if (b.type === "h2") return <h2 key={i}>{b.text}</h2>;
              if (b.type === "ul")
                return (
                  <ul key={i}>
                    {b.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                );
              if (b.type === "note")
                return (
                  <p key={i} className="prose__note">
                    {b.text}
                  </p>
                );
              return <p key={i}>{b.text}</p>;
            })}
          </div>

          <div className="article__footer">
            <Link href="/conteudos" className="link-arrow">
              <ArrowLeft size={16} aria-hidden="true" /> Voltar para os conteúdos
            </Link>
            <ShareLinks title={a.title} path={`/conteudos/${a.slug}`} />
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section className="section section--muted" aria-labelledby="more-title">
          <div className="container">
            <h2 id="more-title" className="section-title" style={{ marginBottom: "2rem" }}>
              Continue lendo
            </h2>
            <div className="post-grid post-grid--2">
              {more.map((m) => (
                <div key={m.slug}>
                  <ArticleCard article={m} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaSection />
      <JsonLd data={articleJsonLd(a)} />
    </>
  );
}
