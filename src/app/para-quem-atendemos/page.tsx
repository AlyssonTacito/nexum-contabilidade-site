import { PageHero } from "@/components/ui/PageHero";
import { Segments } from "@/components/sections/Segments";
import { Differentials } from "@/components/sections/Differentials";
import { CtaSection } from "@/components/sections/CtaSection";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Para quem atendemos",
  description:
    "Soluções contábeis para MEIs, pequenas e médias empresas, prestadores de serviços e comércio e varejo.",
  path: "/para-quem-atendemos",
});

export default function PublicoPage() {
  return (
    <>
      <PageHero
        eyebrow="Para quem atendemos"
        title="Contabilidade adaptada ao momento de cada empresa."
        lead="Do primeiro CNPJ à empresa em expansão, cada perfil tem desafios próprios. Conheça como apoiamos cada um deles."
        crumbs={[{ name: "Para quem atendemos", path: "/para-quem-atendemos" }]}
      />
      <Segments />
      <Differentials />
      <CtaSection />
    </>
  );
}
