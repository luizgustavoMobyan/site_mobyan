"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { materiality as m } from "@/lib/sustainability";

type Pillar = {
  letter: string;
  name: string;
  sdgs?: { src: string; alt: string }[];
  items: { title: string; text: string }[];
};

// Trecho entre ** ** vira negrito
const rich = (text: string) =>
  text.split("**").map((p, i) => (i % 2 ? <strong key={i} className="font-semibold text-ink">{p}</strong> : p));

export function Materiality() {
  const pillars = m.pillars as Pillar[];
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = pillars.length;

  function onKeyDown(e: React.KeyboardEvent, i: number) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = (i + (e.key === "ArrowRight" ? 1 : -1) + n) % n;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <section className="bg-paper py-20 md:py-20">
      <div className="container-page grid items-start gap-10 lg:grid-cols-[0.6fr_1.1fr] lg:gap-6">
        {/* Esquerda: título e texto */}
        <div>
          <h2 className="text-4xl font-bold leading-tight tracking-normal md:text-4xl" style={{ lineHeight: '1.5' }}> {m.title}</h2>
          <div className="mt-6 space-y-5 text-base text-ink/80">
            {m.intro.split("\n\n").map((p, i) => <p key={i}>{rich(p)}</p>)}
          </div>
        </div>

        {/* Direita: card com abas */}
        <div className="overflow-hidden bg-white">
          <div role="tablist" aria-label="Pilares ESG" className="grid grid-cols-3">
            {pillars.map((p, i) => (
              <button
                key={p.name}
                ref={(el) => { tabs.current[i] = el; }}
                id={`pilar-tab-${i}`}
                role="tab"
                type="button"
                aria-selected={i === active}
                aria-controls={`pilar-painel-${i}`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={`px-20 py-5 text-center text-sm font-bold leading-tight transition-colors md:px-2 md:py-5 md:text-lg ${
                  i === active ? "bg-line" : "bg-white hover:bg-paper"
                }`}
              >
                ({p.letter}) {p.name}
              </button>
            ))}
          </div>

          {/* Os painéis ocupam a mesma área: o card tem a altura do maior, sem "pular" ao trocar */}
          <div className="grid p-1 md:p-5">
            {pillars.map((p, i) => (
              <div
                key={p.name}
                id={`pilar-painel-${i}`}
                role="tabpanel"
                aria-labelledby={`pilar-tab-${i}`}
                className={`col-start-1 row-start-1 ${i === active ? "" : "invisible"}`}
              >
                {p.sdgs && p.sdgs.length > 0 && (
                  <div className="flex flex-wrap gap-4">
                    {p.sdgs.map((s) => (
                      <Image key={s.src} src={s.src} alt={s.alt} width={112} height={112} className="h-24 w-24 object-contain md:h-21 md:w-21" />
                    ))}
                  </div>
                )}

                <div className={`space-y-8 ${p.sdgs?.length ? "mt-6" : ""}`}>
                  {p.items.map((it, j) => (
                    <article key={j}>
                      <h3 className="text-xl font-bold">{it.title}</h3>
                      <p className="mt-1 text-ink/80">{it.text}</p>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}