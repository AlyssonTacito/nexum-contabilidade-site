import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { services } from "@/content/services";
import { segments } from "@/content/segments";
import { articles } from "@/content/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string) => `${site.url}${path}`;
  const staticRoutes: [string, number][] = [
    ["/", 1],
    ["/sobre", 0.8],
    ["/servicos", 0.9],
    ["/para-quem-atendemos", 0.8],
    ["/conteudos", 0.7],
    ["/contato", 0.8],
    ["/simulador", 0.6],
    ["/dashboard-demonstrativo", 0.5],
    ["/politica-de-privacidade", 0.3],
  ];
  return [
    ...staticRoutes.map(([path, priority]) => ({ url: u(path), changeFrequency: "monthly" as const, priority })),
    ...services.map((s) => ({ url: u(`/servicos/${s.slug}`), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...segments.map((s) => ({ url: u(`/para-quem-atendemos/${s.slug}`), changeFrequency: "monthly" as const, priority: 0.7 })),
    ...articles.map((a) => ({ url: u(`/conteudos/${a.slug}`), lastModified: a.date, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
