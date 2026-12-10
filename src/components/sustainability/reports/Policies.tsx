import { Section } from "@/components/Section";
import { DocLinkList } from "../DocLinkList";
import { reportsPage as p } from "@/lib/sustainability-pages";

export function Policies() {
  return (
    <Section compact>
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold tracking-wide md:text-5xl "style={{ lineHeight: '1.3' }}>{p.policies.title}</h2>
          <p className="mt-6 text-ink/90 whitespace-pre-line">{p.policies.text}</p>
        </div>
        <DocLinkList items={p.policies.items} />
      </div>
    </Section>
  );
}
