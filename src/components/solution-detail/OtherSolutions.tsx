import Link from "next/link";
import { Section } from "@/components/Section";
import { Photo } from "@/components/about/Photo";
import { solutions } from "@/lib/site";
import { cardImages } from "@/lib/solution-details";

export function OtherSolutions({ currentSlug }: { currentSlug: string }) {
  const others = solutions.filter((s) => s.slug !== currentSlug);
  return (
    <Section align="center" title="Conheça outras soluções">
      <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
        {others.map((s) => {
          const img = cardImages[s.slug];
          return (
            <Link key={s.slug} href={`/solucoes/${s.slug}`} className="group block text-left">
              <Photo src={img?.src ?? null} alt={img?.alt ?? s.title}
                className="aspect-[16/10] w-full transition duration-500 group-hover:opacity-90" />
              <h3 className="mt-4 text-xl font-bold group-hover:underline">{s.title}</h3>
            </Link>
          );
        })}
      </div>
    </Section>
  );
}
