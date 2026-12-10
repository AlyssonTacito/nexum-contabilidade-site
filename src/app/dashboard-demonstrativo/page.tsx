import { PageHero } from "@/components/ui/PageHero";
import { DemoDashboard } from "@/components/dashboard/DemoDashboard";
import { CtaSection } from "@/components/sections/CtaSection";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Dashboard demonstrativo",
  description:
    "Veja um exemplo de painel com receita, despesas, saldo, fluxo de caixa e evolução financeira. Dados fictícios para demonstração.",
  path: "/dashboard-demonstrativo",
});

export default function DashboardPage() {
  return (
    <>
      <PageHero
        eyebrow="Demonstração"
        title="Indicadores financeiros apresentados com clareza."
        lead="Um exemplo de como receitas, despesas, saldo e fluxo de caixa podem ser acompanhados mês a mês. Todos os dados desta página são fictícios."
        crumbs={[{ name: "Dashboard demonstrativo", path: "/dashboard-demonstrativo" }]}
      />
      <section className="demo on-dark">
        <div className="container">
          <DemoDashboard />
        </div>
      </section>
      <CtaSection
        title="Quer entender os números da sua empresa?"
        text="Converse com a nossa equipe sobre como organizar as informações financeiras do seu negócio."
      />
    </>
  );
}
