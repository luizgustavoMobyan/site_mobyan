import { Section } from "@/components/Section";
import { Coverage } from "@/components/Coverage";

export function CoverageSection() {
  return (
    <Section align="center" tracking-tight wideIntro compact
      title={<>Presença que gera eficiência em todo o <span className="text-[#56BD6E]">Brasil</span></>}
      intro="Com uma cobertura nacional e milhões de movimentações anuais, temos a estrutura e a capilaridade para garantir a agilidade que seu negócio precisa em qualquer região."
    >
      <Coverage />
    </Section>
  );
}