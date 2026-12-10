type Doc = { label: string; href: string };

// Lista de documentos para baixar ou abrir (PDF)
export function DocLinkList({ items }: { items: Doc[] }) {
  return (
    <ul className="space-y-3">
      {items.map((d, i) => (
        <li key={i}>
          <a
            href={d.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-[#9CC3D4] p-5 transition hover:border-brand"
          >
            <span className="flex items-center gap-4">
              <svg viewBox="0 0 24 24" aria-hidden className="h-6 w-6 shrink-0 text-brand-dark" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" />
                <path d="M14 3v5h5M9 13h6M9 17h6" />
              </svg>
              <span className="font-semibold">{d.label}</span>
            </span>
            <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
            <span className="sr-only">(abre em uma nova aba)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
