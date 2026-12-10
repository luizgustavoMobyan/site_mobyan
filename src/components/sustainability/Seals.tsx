"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { seals as s } from "@/lib/sustainability";

const INTERVAL_MS = 6000; // tempo entre as trocas automáticas

export function Seals() {
  const n = s.items.length;
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState(0);
  const [dir, setDir] = useState(1); // 1 = próximo (conteúdo sobe), -1 = anterior (conteúdo desce)
  const [paused, setPaused] = useState(false);

  function go(d: number) {
    setDir(d);
    setPrev(active);
    setActive((a) => (a + d + n) % n);
  }

  // Troca automática: pausa com o mouse ou o foco em cima e respeita "reduzir animações"
  useEffect(() => {
    if (paused || n < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => go(1), INTERVAL_MS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, paused, n]);

  const arrow =
    "grid h-12 w-12 place-items-center rounded-full border border-brand-dark text-brand-dark transition hover:bg-brand-dark hover:text-white";

  return (
    <section
      className="relative bg-paper"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Metade direita com fundo diferente (só em telas grandes) */}
      <div aria-hidden className="absolute inset-y-0 right-0 hidden w-1/2 bg-line/40 lg:block" />

      <div className="container-page relative grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-0 lg:py-24">
        {/* Esquerda: título e texto */}
        <div className="lg:pr-28">
          <h2 className="text-4xl font-bold leading-tight tracking-wide md:text-[2.625rem]">{s.title}</h2>
          <p className="mt-6 text-base text-ink/90">{s.intro}</p>
        </div>

        {/* Direita: selo atual, começando um pouco antes do meio para o logo cruzar a divisa */}
        <div
          role="group"
          aria-roledescription="carrossel"
          aria-label="Selos e certificações"
          className="relative lg:-ml-[88px] lg:pr-20"
        >
          <div className="grid overflow-hidden py-1">
            {s.items.map((it, i) => {
              const isActive = i === active;
              const shift = isActive ? 0 : (i === prev ? -dir : dir) * 28;
              return (
                <article
                  key={i}
                  aria-hidden={!isActive}
                  className="col-start-1 row-start-1 flex flex-col items-start gap-6 transition duration-700 ease-out motion-reduce:transition-none sm:flex-row sm:items-center sm:gap-8"
                  style={{ opacity: isActive ? 1 : 0, transform: `translateY(${shift}px)` }}
                >
                  <div className="grid h-40 w-40 shrink-0 place-items-center rounded-3xl border border-line/60 bg-white">
                    {it.logo ? (
                      <Image src={it.logo} alt="" width={144} height={144} className="h-36 w-36 object-contain" />
                    ) : (
                      <span aria-hidden className="text-sm text-ink/40">logo</span>
                    )}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold md:text-2xl">{it.name}</h3>
                    <p className="mt-3 text-sm text-ink/90">{it.text}</p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Setas: à direita do selo no desktop, abaixo dele no celular */}
          <div className="mt-6 flex gap-3 lg:absolute lg:right-0 lg:top-1/2 lg:mt-0 lg:-translate-y-1/2 lg:flex-col lg:gap-4">
            <button type="button" aria-label="Selo anterior" onClick={() => go(-1)} className={arrow}>
              <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
            </button>
            <button type="button" aria-label="Próximo selo" onClick={() => go(1)} className={arrow}>
              <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}