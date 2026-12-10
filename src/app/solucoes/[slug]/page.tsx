import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader, Section } from "@/components/Section";
import { CtaContact } from "@/components/CtaContact";
import { solutions } from "@/lib/site";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const s = solutions.find((x) => x.slug === params.slug);
  return { title: s?.title, description: s?.summary };
}

export default function Solucao({ params }: Props) {
  const s = solutions.find((x) => x.slug === params.slug);
  if (!s) notFound();
  return (
    <>
      <PageHeader title={s.title} intro={s.summary} />
      <Section>
        <p className="max-w-2xl text-lg text-ink/70">{s.intro}</p>
        <h2 className="mt-10 text-2xl font-bold">O que está incluído</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {s.items.map((i) => <li key={i} className="rounded-xl border border-line p-4">{i}</li>)}
        </ul>
      </Section>
      <CtaContact />
    </>
  );
}
