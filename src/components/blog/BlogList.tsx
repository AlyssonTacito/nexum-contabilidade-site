"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { ArticleCard } from "./ArticleCard";
import { articleCategories, type Article } from "@/content/articles";

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

/** Busca por texto + filtro por categoria (client-side, sem dependências). */
export function BlogList({ articles }: { articles: Article[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("Todos");
  const q = useDeferredValue(query);

  const counts = useMemo(() => {
    const m: Record<string, number> = {};
    articles.forEach((a) => (m[a.category] = (m[a.category] ?? 0) + 1));
    return m;
  }, [articles]);

  const filtered = useMemo(() => {
    const nq = normalize(q.trim());
    return articles.filter((a) => {
      const inCat = category === "Todos" || a.category === category;
      const inText = !nq || normalize(`${a.title} ${a.excerpt} ${a.category}`).includes(nq);
      return inCat && inText;
    });
  }, [articles, q, category]);

  const cats = ["Todos", ...articleCategories];

  return (
    <div className="blog-list">
      <div className="blog-list__controls">
        <div className="search">
          <label htmlFor="blog-search" className="sr-only">
            Buscar artigos
          </label>
          <Search size={18} aria-hidden="true" className="search__icon" />
          <input
            id="blog-search"
            type="search"
            placeholder="Buscar por tema, título ou palavra-chave"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
          />
          {query && (
            <button type="button" className="search__clear" onClick={() => setQuery("")} aria-label="Limpar busca">
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="chips" role="group" aria-label="Filtrar por categoria">
          {cats.map((c) => {
            const n = c === "Todos" ? articles.length : counts[c] ?? 0;
            return (
              <button
                key={c}
                type="button"
                className="chip"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
              >
                {c} <span className="chip__count">{n}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="blog-list__status" role="status" aria-live="polite">
        {filtered.length === 0
          ? "Nenhum artigo encontrado."
          : `${filtered.length} ${filtered.length === 1 ? "artigo encontrado" : "artigos encontrados"}`}
      </p>

      {filtered.length > 0 ? (
        <div className="post-grid">
          {filtered.map((a) => (
            <ArticleCard key={a.slug} article={a} headingLevel={2} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <p className="empty__title">Ainda não há conteúdos para esse filtro.</p>
          <p>Novos artigos serão publicados em breve. Tente outra categoria ou termo de busca.</p>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => {
              setQuery("");
              setCategory("Todos");
            }}
          >
            Limpar filtros
          </button>
        </div>
      )}
    </div>
  );
}
