import { ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ProfileSimulator } from "@/components/tools/ProfileSimulator";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Simulador de perfil empresarial",
  description:
    "Informe o tipo de negócio, faturamento, funcionários, localização e serviço de interesse e envie o resumo para a NEXUM pelo WhatsApp.",
  path: "/simulador",
});

export default function SimuladorPage() {
  return (
    <>
      <PageHero
        eyebrow="Ferramenta interativa"
        title="Simulador de perfil empresarial."
        lead="Responda cinco perguntas rápidas sobre o seu negócio. No final, você confere o resumo e pode enviá-lo para a nossa equipe pelo WhatsApp."
        crumbs={[{ name: "Simulador de perfil", path: "/simulador" }]}
      />
      <section className="section section--muted">
        <div className="container narrow">
          <ProfileSimulator />
          <p className="tool-privacy">
            <ShieldCheck size={16} aria-hidden="true" /> Suas respostas ficam apenas no seu navegador e só são
            compartilhadas se você clicar em enviar.
          </p>
        </div>
      </section>
    </>
  );
}
