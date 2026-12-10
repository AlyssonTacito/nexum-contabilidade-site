import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatDate, type Article } from "@/content/articles";

export function ArticleCard({ article, headingLevel = 3 }: { article: Article; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="post-card">
      <Link href={`/conteudos/${article.slug}`} className="post-card__link">
        <div className="post-card__media">
          <Image
            src={article.cover}
            alt={article.coverAlt}
            fill
            sizes="(min-width: 1000px) 380px, (min-width: 640px) 50vw, 100vw"
          />
          {article.isSample && <span className="badge badge--sample post-card__sample">Conteúdo de exemplo</span>}
        </div>
        <div className="post-card__body">
          <span className="post-card__cat">{article.category}</span>
          <H className="post-card__title">{article.title}</H>
          <p className="post-card__excerpt">{article.excerpt}</p>
          <div className="post-card__meta">
            <span>
              <time dateTime={article.date}>{formatDate(article.date)}</time> · {article.author}
            </span>
            <span className="link-arrow">
              Ler artigo <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
