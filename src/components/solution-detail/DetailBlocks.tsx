import { Section } from "@/components/Section";
import { Photo } from "@/components/about/Photo";
import type { SolutionDetailData } from "@/lib/solution-details";

// Blocos de imagem + texto que alternam de lado
export function DetailBlocks({ title, details }: { title: string; details: SolutionDetailData["details"] }) {
  return (
    <Section tone="paper" align="center" title={title}>
      <div className="space-y-16 text-left">
        {details.map((d, i) => (
          <div key={i} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <Photo src={d.image.src} alt={d.image.alt}
              className={`aspect-[4/3] w-full ${i % 2 === 1 ? "lg:order-2" : ""}`} />
            <div>
              <h3 className="text-2xl font-bold md:text-3xl">{d.title}</h3>
              <p className="mt-4 text-ink/80">{d.text}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
