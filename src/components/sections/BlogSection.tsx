import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { sortedArticles } from "@/content/articles";

export function BlogSection() {
  const posts = sortedArticles().slice(0, 3);
  return (
    <section className="section section--muted" aria-labelledby="blog-title">
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <span className="eyebrow reveal">Conteúdos</span>
            <h2 id="blog-title" className="section-title reveal" style={{ marginTop: "1rem" }}>
              Informação que ajuda sua empresa a evoluir.
            </h2>
          </div>
          <div className="reveal" style={{ justifySelf: "start" }}>
            <Link href="/conteudos" className="btn btn--ghost">
              Ver todos os conteúdos <ArrowRight size={18} className="btn-arrow" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="post-grid">
          {posts.map((p, i) => (
            <div key={p.slug} className="reveal" style={{ "--delay": `${i * 90}ms` } as React.CSSProperties}>
              <ArticleCard article={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
