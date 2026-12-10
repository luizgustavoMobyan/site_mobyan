import type { PolicySection } from "@/lib/privacy";

// Sumário: fixo ao lado no desktop e recolhível no celular
export function TableOfContents({ sections }: { sections: PolicySection[] }) {
  const list = (
    <ol className="space-y-2 text-sm">
      {sections.map((s, i) => (
        <li key={s.id}>
          <a href={`#${s.id}`} className="block rounded-lg px-3 py-1.5 text-ink/80 hover:bg-white hover:text-ink">
            {i + 1}. {s.title}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <details className="rounded-xl border border-line bg-white p-4 lg:hidden">
        <summary className="cursor-pointer font-semibold">Neste documento</summary>
        <div className="mt-3">{list}</div>
      </details>

      <nav aria-label="Neste documento" className="hidden lg:sticky lg:top-24 lg:block">
        <p className="mb-3 px-3 text-sm font-semibold text-ink">Neste documento</p>
        {list}
      </nav>
    </>
  );
}
