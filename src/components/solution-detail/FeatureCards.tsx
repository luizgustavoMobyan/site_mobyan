import { Section } from "@/components/Section";
import type { SolutionDetailData } from "@/lib/solution-details";

export function FeatureCards({ features }: { features: SolutionDetailData["features"] }) {
  return (
    <Section>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <article key={i} className="border-t-2 border-brand pt-5">
            <h3 className="text-xl font-bold">{f.title}</h3>
            <p className="mt-2 text-ink/80">{f.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
