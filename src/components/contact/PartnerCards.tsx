import Link from "next/link";
import { Section } from "@/components/Section";
import { Photo } from "@/components/about/Photo";
import { contactPage as c } from "@/lib/contact-pages";

export function PartnerCards() {
  return (
    <Section align="center" tone="line" compact title={c.growTitle} intro={c.growIntro}>
      <div className="grid gap-6 text-left md:grid-cols-2">
        {c.cards.map((card) => (
          <article key={card.title} className="overflow-hidden rounded-2xl border border-line bg-paper">
            <Photo src={card.image.src} alt={card.image.alt} className="aspect-[16/9] w-full rounded-none" />
            <div className="p-8">
              <h3 className="text-2xl font-bold">{card.title}</h3>
              <p className="mt-3 text-ink/80">{card.text}</p>
              <Link href={card.cta.href} className="btn mt-6">{card.cta.label}</Link>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
