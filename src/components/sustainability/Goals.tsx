import Image from "next/image";
import { Section } from "@/components/Section";
import { goals as g } from "@/lib/sustainability";

export function Goals() {
  return (
    <Section tone="signal" compact>
      <div className="grid text-left sm:grid-cols-2 lg:grid-cols-2">
        <h2 className="text-3xl font-bold tracking-normal text-ink md:text-4xl whitespace-pre-line" style={{ lineHeight: '1.5' }}> {g.title} </h2>
        <p className="mt-2 text-base text-ink/80">{g.intro}</p>
      </div>
      <div className="grid gap-6 mt-10 text-left sm:grid-cols-2 lg:grid-cols-4">
        {g.items.map((b, i) => (
          <article
            key={i}
            className="rounded-xl bg-white p-7 md:p-6">
            {b.icon && <Image src={b.icon} alt="" width={40} height={40} className="h-10 w-10" />}
            <div className="mt-5 border-t border-ink/15 pt-5">
              <p className="text-base text-ink tracking-wide">{b.text}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}