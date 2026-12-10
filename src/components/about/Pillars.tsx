"use client";
import { useRef, useState } from "react";
import { Section } from "@/components/Section";
import { pillars } from "@/lib/about";

// Ordem dos cards: Mob, Tech, Gente
const styles = [
  "bg-[#3366FF] text-white/90",
  "bg-charcoal text-white/90",
  "bg-brand text-white/90",
];

const arrow =
  "absolute top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/50 bg-black/10 text-white transition hover:bg-black/25";

export function Pillars() {
  const items = pillars.items;
  const n = items.length;
  const [active, setActive] = useState(0);
  const startX = useRef<number | null>(null);

  const go = (d: number) => setActive((a) => (a + d + n) % n);

  return (
    <Section tone="paper" compact>
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
        {/* Esquerda: título */}
        <h2 className="text-4xl font-bold leading-tight md:text-4xl">{pillars.title}</h2>

        {/* Direita: pilha de cards com as setas nas laterais */}
        <div className="relative [--step:1rem] md:[--step:2rem]">
          <div
            role="group"
            aria-roledescription="carrossel"
            aria-label="Direcionadores"
            className="grid touch-pan-y pr-[calc(var(--step)*2)]"
            onPointerDown={(e) => { startX.current = e.clientX; }}
            onPointerUp={(e) => {
              if (startX.current === null) return;
              const dx = e.clientX - startX.current;
              startX.current = null;
              if (dx < -40) go(1);
              else if (dx > 40) go(-1);
            }}
          >
            {items.map((p, i) => {
              const pos = (i - active + n) % n; // 0 = da frente, 1 e 2 = atrás
              return (
                <article
                  key={i}
                  aria-hidden={pos !== 0}
                  onClick={() => pos !== 0 && setActive(i)}
                  className={`col-start-1 row-start-1 min-h-[16rem] rounded-3xl px-14 py-8 shadow-lg transition-transform duration-500 ease-out motion-reduce:transition-none md:px-20 md:py-12 ${styles[i % styles.length]} ${pos !== 0 ? "cursor-pointer" : ""}`}
                  style={{
                    zIndex: n - pos,
                    transform: `translateX(calc(var(--step) * ${pos})) scale(${1 - pos * 0.05})`,
                  }}
                >
                  <h3 className="text-3xl font-bold">{p.title}</h3>
                  <p className="mt-4 text-lg leading-relaxed">{p.text}</p>
                </article>
              );
            })}
          </div>

          {/* Seta esquerda: meio da altura, na borda esquerda do card da frente */}
          <button type="button" aria-label="Anterior" onClick={() => go(-1)} className={`${arrow} left-3`}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 6l-6 6 6 6" /></svg>
          </button>

          {/* Seta direita: meio da altura, na borda direita do card da frente */}
          <button type="button" aria-label="Próximo" onClick={() => go(1)}
            className={`${arrow} right-[calc(var(--step)*2+0.75rem)]`}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 6l6 6-6 6" /></svg>
          </button>
        </div>
      </div>
    </Section>
  );
}