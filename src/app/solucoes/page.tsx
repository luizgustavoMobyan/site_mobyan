import type { Metadata } from "next";
import { SolutionsHero } from "@/components/solutions/SolutionsHero";
import { SolutionBlock } from "@/components/solutions/SolutionBlock";
//import { Testimonials } from "@/components/solutions/Testimonials";
//import { Faq } from "@/components/solutions/Faq";
import { SolutionsCta } from "@/components/solutions/SolutionsCta";
import { solutionBlocks } from "@/lib/solutions-page";

export const metadata: Metadata = {
  title: "Soluções",
  description: "[Resumo das soluções em até 160 caracteres, para buscadores e redes sociais.]",
};

export default function Solucoes() {
  return (
    <>
      <SolutionsHero />
      {solutionBlocks.map((b, i) => (
        <SolutionBlock key={b.slug} block={b} reverse={i % 2 === 1} tone={i % 2 === 0 ? "white" : "line"} />
      ))}
      {/* <Testimonials /> */}
      {/* <Faq /> */}
      <SolutionsCta />
    </>
  );
}
