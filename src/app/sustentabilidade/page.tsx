import type { Metadata } from "next";
import { SustainabilityHero } from "@/components/sustainability/SustainabilityHero";
import { Commitment } from "@/components/sustainability/Commitment";
import { Materiality } from "@/components/sustainability/Materiality";
import { Goals } from "@/components/sustainability/Goals";
import { Seals } from "@/components/sustainability/Seals";
import { Documents } from "@/components/sustainability/Documents";
import { Explore } from "@/components/sustainability/Explore";

export const metadata: Metadata = {
  title: "Sustentabilidade",
  description: "[Resumo das práticas ESG em até 160 caracteres, para buscadores e redes sociais.]",
};

export default function Sustentabilidade() {
  return (
    <>
      <SustainabilityHero />
      <Commitment />
      <Materiality />
      <Goals />
      <Seals />
      <Documents />
      <Explore />
    </>
  );
}
