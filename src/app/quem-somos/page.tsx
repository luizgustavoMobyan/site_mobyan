import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutBase } from "@/components/about/AboutBase";
import { Timeline } from "@/components/about/Timeline";
import { Behaviors } from "@/components/about/Behaviors";
import { Pillars } from "@/components/about/Pillars";
import { Culture } from "@/components/about/Culture";
import { CtaContact } from "@/components/CtaContact";

export const metadata: Metadata = {
  title: "Quem somos",
  description: "[Resumo da empresa em até 160 caracteres, para buscadores e redes sociais.]",
};

export default function QuemSomos() {
  return (
    <>
      <AboutHero />
      <AboutBase />
      <Timeline />
      <Behaviors />
      <Pillars />
      <Culture />
      <CtaContact />
    </>
  );
}
