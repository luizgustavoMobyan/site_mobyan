import Image from "next/image";
import { Section } from "@/components/Section";
import { behaviors } from "@/lib/about";

export function Behaviors() {
  return (
    <Section tone="linetwo" align="center" compact>
      <h2 className="text-3xl font-bold tracking-wide">{behaviors.title}</h2>
      <p className="mx-auto mt-6 max-w-4xl text-base tracking-normal text-ink/90">{behaviors.intro}</p>

      <div className="mt-8 grid gap-3 text-left md:grid-cols-3">
        {behaviors.items.map((b, i) => (
          <article key={i} className="rounded-2xl bg-white/50 p-4">
            <div className="grid h-10 w-10 place-items-center bg-line/40">
              <Image src={b.icon} alt="" width={32} height={32} className="h-8 w-8" />
            </div>
            <h3 className="mt-4 text-2xl font-bold">{b.title}</h3>
            <p className="mt-2 text-ink/90">{b.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}