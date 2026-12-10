import { PageHero } from "@/components/ui/PageHero";
import { BlogList } from "@/components/blog/BlogList";
import { sortedArticles } from "@/content/articles";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Conteúdos",
  description:
    "Artigos sobre contabilidade, empreendedorismo, gestão empresarial, tributação, organização financeira, departamento pessoal e legislação.",
  path: "/conteudos",
});

export default function ConteudosPage() {
  return (
    <>
      <PageHero
        eyebrow="Conteúdos"
        title="Informação que ajuda sua empresa a evoluir."
        lead="Contabilidade, gestão, tributação e rotina empresarial explicadas de forma clara e objetiva."
        crumbs={[{ name: "Conteúdos", path: "/conteudos" }]}
      />
      <section className="section section--muted">
        <div className="container">
          <BlogList articles={sortedArticles()} />
        </div>
      </section>
    </>
  );
}
