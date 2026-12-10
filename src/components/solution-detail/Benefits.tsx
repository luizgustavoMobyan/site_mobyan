import { Section } from "@/components/Section";
import Image from "next/image";
import type { SolutionDetailData } from "@/lib/solution-details";

export function Benefits({ title, items }: { title: string; items: SolutionDetailData["benefits"] }) {
  return (
    <Section tone="paper" align="center" compact>
      <h2 className="mx-auto mb-10 max-w-4xl text-4xl font-bold leading-6 whitespace-pre-line tracking-wide md:text-4xl">{title}</h2>

      <div className="grid gap-6 text-left sm:grid-cols-2 lg:grid-cols-4">
        {items.map((b, i) => (
          <article key={i} className="rounded-2xl bg-white p-6 border-line border transition duration-300 ease-in-out hover:shadow-lg">
            {b.icon && <Image src={b.icon} alt="" width={40} height={40} className="h-10 w-10" />}
            <h3 className="mt-4 text-lg font-bold">{b.title}</h3>
            <p className="mt-2 text-ink/80">{b.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}