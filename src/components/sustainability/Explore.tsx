import Link from "next/link";
import { Section } from "@/components/Section";
import { Photo } from "@/components/about/Photo";
import { explore } from "@/lib/sustainability";

export function Explore() {
  return (
    <Section tone="paper">
      <div className="grid gap-6 md:grid-cols-2">
        {explore.map((e) => (
          <article key={e.id} id={e.id} className="overflow-hidden rounded-3xl bg-white">
            <Photo src={e.image.src} alt={e.image.alt} className="aspect-[16/10] w-full rounded-none" />
            <div className="p-8">
              <h2 className="text-2xl font-bold">{e.title}</h2>
              <p className="mt-3 text-ink/80">{e.text}</p>
              <Link href={e.cta.href} className="btn mt-6">{e.cta.label}</Link>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
