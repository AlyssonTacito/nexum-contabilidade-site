import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

type Crumb = { name: string; path: string };

/** Topo escuro padrão das páginas internas, com breadcrumbs + schema. */
export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  children,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  crumbs: Crumb[];
  children?: React.ReactNode;
}) {
  const all = [{ name: "Início", path: "/" }, ...crumbs];
  return (
    <section className="page-hero on-dark">
      <div className="page-hero__glow" aria-hidden="true" />
      <div className="container">
        <nav className="breadcrumbs" aria-label="Você está em">
          <ol>
            {all.map((c, i) => (
              <li key={c.path}>
                {i === all.length - 1 ? (
                  <span aria-current="page">{c.name}</span>
                ) : (
                  <Link href={c.path}>{c.name}</Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div style={{ marginTop: "2rem" }}>
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1>{title}</h1>
          {lead && <p className="page-hero__lead">{lead}</p>}
          {children}
        </div>
      </div>
      <JsonLd data={breadcrumbJsonLd(all)} />
    </section>
  );
}
