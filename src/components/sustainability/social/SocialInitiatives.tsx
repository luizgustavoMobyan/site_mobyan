import Image from "next/image";
import { Section } from "@/components/Section";
import { socialPage as p } from "@/lib/sustainability-pages";

export function SocialInitiatives() {
  const { title, paragraphs, gallery } = p.initiatives;
  return (
    <Section compact>
      <h2 className="text-3xl font-bold tracking-wide md:text-4xl">{title}</h2>
      <article className="border-t-2 border-ink/50">
      <div className="mt-6 grid gap-6 text-ink/80 md:grid-cols-3">
        {paragraphs.map((t, i) => <p key={i}>{t}</p>)}
      </div>
      </article>
      {/* Mosaico: colunas que se ajustam à altura de cada foto */}
      <div className="mt-12 columns-2 gap-3 md:columns-3">
        {gallery.map((g, i) => (
          <div key={i} className="mb-3 break-inside-avoid overflow-hidden rounded-lg">
            {g.src ? (
              <Image src={g.src} alt={g.alt} width={g.w} height={g.h} sizes="(min-width: 768px) 33vw, 50vw" className="h-auto w-full" />
            ) : (
              <div aria-hidden className="w-full bg-gradient-to-br from-brand to-charcoal" style={{ aspectRatio: `${g.w} / ${g.h}` }} />
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
