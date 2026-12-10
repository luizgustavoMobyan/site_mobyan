import type { Block, PolicySection } from "@/lib/privacy";
import Link from "next/link";

function renderBlock(b: Block, i: number) {
  switch (b.type) {
    case "h":
      return <h3 key={i} className="mt-8 text-xl font-bold">{b.text}</h3>;
    case "list":
      return (
        <ul key={i} className="mt-4 list-disc space-y-2 pl-6 text-ink/80">
          {b.items.map((it, j) => <li key={j}>{it}</li>)}
        </ul>
      );
    case "link": {
        const external = /^https?:/.test(b.href);
        return (
          <p key={i} className="mt-4 text-ink/80">
            {b.before}
            {external ? (
              <a href={b.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline">{b.label}</a>
            ) : (
              <Link href={b.href} className="font-semibold text-ink underline">{b.label}</Link>
            )}
            {b.after}
          </p>
        );
        }
    default:
      return <p key={i} className="mt-4 text-ink/80">{b.text}</p>;
  }
}

export function PolicyContent({ sections }: { sections: PolicySection[] }) {
  return (
    <div className="space-y-14">
      {sections.map((s, i) => (
        <section key={s.id} id={s.id}>
          <h2 className="text-2xl font-bold md:text-3xl">{i + 1}. {s.title}</h2>
          {s.blocks.map(renderBlock)}
        </section>
      ))}
    </div>
  );
}
