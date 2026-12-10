import Image from "next/image";
import { Section } from "@/components/Section";
import { testimonials } from "@/lib/solutions-page";

export function Testimonials() {
  return (
    <Section tone="paper" align="center" title={testimonials.title}>
      <div className="grid gap-6 text-left md:grid-cols-3">
        {testimonials.items.map((t, i) => (
          <figure key={i} className="flex flex-col rounded-3xl bg-white p-8">
            <blockquote className="text-ink/80">“{t.quote}”</blockquote>
            <figcaption className="mt-auto flex items-center gap-4 pt-6">
              {t.logo ? (
                <Image src={t.logo} alt="" width={96} height={48} className="h-10 w-auto object-contain" />
              ) : (
                <span aria-hidden className="grid h-10 w-16 place-items-center rounded-lg bg-paper text-xs text-ink/40">logo</span>
              )}
              <span>
                <span className="block font-bold">{t.name}</span>
                <span className="block text-sm text-ink/70">{t.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
