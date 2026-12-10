import { Section } from "@/components/Section";
import { Differentials } from "@/components/Differentials";

export function DifferentialsSection() {
  return (
    <Section tone="dark" align="center" tracking-tight wideIntro compact
    title="Mais que um fornecedor: inteligência e economia para sua operação"
    intro="Nossos diferenciais são a base para uma operação segura, flexível e orientada a resultados."
    >
      <Differentials />
    </Section>
  );
}