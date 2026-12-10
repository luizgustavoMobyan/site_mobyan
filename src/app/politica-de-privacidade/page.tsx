import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { PolicyContent } from "@/components/privacy/PolicyContent";
import { TableOfContents } from "@/components/privacy/TableOfContents";
import { privacyPolicy as p } from "@/lib/privacy";

export const metadata: Metadata = {
  title: p.meta.title,
  description: p.meta.description,
};

export default function PoliticaDePrivacidade() {
  return (
    <>
      <section className="bg-paper py-14 md:py-20">
        <div className="container-page">
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">{p.title}</h1>
          <p className="mt-3 text-sm text-ink/70">Última atualização: {p.updatedAt}</p>
          <p className="mt-6 max-w-3xl text-lg text-ink/80">{p.intro}</p>
        </div>
      </section>

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[16rem_1fr] lg:gap-16">
          <TableOfContents sections={p.sections} />
          <div className="max-w-3xl">
            <PolicyContent sections={p.sections} />
          </div>
        </div>
      </Section>
    </>
  );
}
