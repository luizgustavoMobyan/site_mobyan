import type { MetadataRoute } from "next";
import { site, solutions } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = ["", "/quem-somos", "/solucoes", "/sustentabilidade", "/blog", "/contato"];
  const paths = [...base, ...solutions.map((s) => `/solucoes/${s.slug}`)];
  return paths.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date() }));
}
