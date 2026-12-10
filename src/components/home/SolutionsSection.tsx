import { Section } from "@/components/Section";
import { SolutionCard } from "@/components/SolutionCard";
import { solutions } from "@/lib/site";

export function SolutionsSection() {
  return (
    <Section tone="paper" align="center" tracking-tight compact
      title={<>Soluções de ponta a ponta para seus equipamentos e <span className="text-[#9E3667]">Supply Chain</span></>}
      intro={<>Atuamos em toda a <strong className="font-bold">jornada logística</strong> e de manutenção para garantir a máxima eficiência e controle da sua operação.</>}
    >
      <div className="grid gap-6 md:grid-cols-3">
        {solutions.map((s) => <SolutionCard key={s.slug} s={s} />)}
      </div>
    </Section>
  );
}