import Image from "next/image";
import Link from "next/link";
import type { Solution } from "@/lib/site";

export function SolutionCard({ s }: { s: Solution }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white text-left">
      <div className="relative aspect-[378/214] w-full">
        <Image
          src={s.image}
          alt={s.imageAlt}
          fill
          sizes="(min-width: 820px) 33vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold">{s.title}</h3>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-ink/70">
          {s.items.slice(0, 6).map((i) => <li key={i}>{i}</li>)}
        </ul>
        <Link href={`/solucoes/${s.slug}`} className="mt-auto pt-5 font-semibold text-brand hover:underline">
          Ver a solução
        </Link>
      </div>
    </article>
  );
}