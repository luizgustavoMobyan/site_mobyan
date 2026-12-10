import { Section } from "@/components/Section";
import { Photo } from "@/components/about/Photo";
import { socialPage as p } from "@/lib/sustainability-pages";

export function Program() {
  return (
    <Section tone="paper" compact>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Photo src={p.program.image.src} alt={p.program.image.alt} className="aspect-[6/4] w-full" />
        <div className="space-y-4 text-ink/90">
          <h2 className="text-3xl font-bold tracking-normal text-ink md:text-4xl">{p.program.title}</h2>
          {p.program.paragraphs.map((t, i) => <p key={i}>{t}</p>)}
        </div>
      </div>
    </Section>
  );
}
