import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Segments } from "@/components/sections/Segments";
import { Differentials } from "@/components/sections/Differentials";
import { Process } from "@/components/sections/Process";
import { TechSection } from "@/components/sections/TechSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { ContactSection } from "@/components/sections/ContactSection";
import type { Metadata } from "next";

// A home herda título e descrição do layout raiz; aqui só fixamos o canonical.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Segments />
      <Differentials />
      <Process />
      <TechSection />
      <BlogSection />
      <FaqSection />
      <CtaSection />
      <ContactSection />
    </>
  );
}
