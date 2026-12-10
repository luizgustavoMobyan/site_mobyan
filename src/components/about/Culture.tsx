import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/Section";
import { culture, gallery } from "@/lib/about";

export function Culture() {
  return (
    <Section compact>
      <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        {/* Esquerda: texto */}
        <div className="space-y-8 text-ink/90">
          <h2 className="text-3xl font-bold text-ink md:text-4xl tracking-normal whitespace-pre-line">{culture.title}</h2>
          {culture.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          <Link href={culture.cta.href} className="btn mt-2">{culture.cta.label}</Link>
        </div>

        {/* Direita: duas colunas de fotos */}
        <div className="grid grid-cols-2 items-start gap-3">
          {[gallery.left, gallery.right].map((column, c) => (
            <div key={c} className="flex flex-col gap-3">
              {column.map((g) => (
                <Image
                  key={g.src}
                  src={g.src}
                  alt={g.alt}
                  width={g.width}
                  height={g.height}
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="h-auto w-full rounded-lg"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}