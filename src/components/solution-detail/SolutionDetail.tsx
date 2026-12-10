import { Section } from "@/components/Section";
import { Coverage } from "@/components/Coverage";
import { CtaContact } from "@/components/CtaContact";
import type { SolutionDetailData } from "@/lib/solution-details";
import { DetailHero } from "./DetailHero";
import { FeaturesAndDetails } from "./FeaturesAndDetails";
import { Highlight } from "./Highlight";
import { Benefits } from "./Benefits";
import { OtherSolutions } from "./OtherSolutions";
import { CoverageSection } from "@/components/home/CoverageSection";

// Monta a página de uma solução. Seções opcionais só aparecem se houver dados.
export function SolutionDetail({ data }: { data: SolutionDetailData }) {
  return (
    <>
      <DetailHero data={data} />
      <FeaturesAndDetails features={data.features} detailsTitle={data.detailsTitle} details={data.details} />
      {data.highlight && <Highlight data={data.highlight} />}
      {data.showCoverage && <CoverageSection />}
      <Benefits title={data.benefitsTitle} items={data.benefits} />
      <CtaContact />
      <OtherSolutions currentSlug={data.slug} />
    </>
  );
}