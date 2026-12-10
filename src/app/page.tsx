import { Hero } from "@/components/Hero";
import { ClientsSection } from "@/components/home/ClientsSection";
import { SolutionsSection } from "@/components/home/SolutionsSection";
import { CoverageSection } from "@/components/home/CoverageSection";
import { DifferentialsSection } from "@/components/home/DifferentialsSection";
//import { BlogSection } from "@/components/home/BlogSection";
import { CtaContact } from "@/components/CtaContact";

export default function Home() {
  return (
    <>
      <Hero />
      <ClientsSection />
      <SolutionsSection />
      <CoverageSection />
      <DifferentialsSection />
      <CtaContact />
    </>
  );
}
