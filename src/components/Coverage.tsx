"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { coverage } from "@/lib/site";
import { mapPins } from "@/lib/pins";

// Ordem de queda embaralhada (sempre a mesma), para a cascata parecer natural
const delayOf = (i: number) => ((i * 17) % mapPins.length) * 0.035;

function Pin() {
  return (
    <svg viewBox="0 0 24 32" className="block h-full w-full drop-shadow-sm" aria-hidden>
      <path d="M12 0C5.4 0 0 5.4 0 12c0 9 12 20 12 20s12-11 12-20C24 5.4 18.6 0 12 0z" fill="#9D3465" />
      <circle cx="12" cy="12" r="4.6" fill="#fff" />
    </svg>
  );
}

export function Coverage() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  // Dispara a queda uma única vez, quando o mapa entra na tela
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="mx-auto w-full max-w-page">
      {/* Palco: mapa centralizado + blocos ao redor (a partir de lg) */}
      <div className="relative mx-auto aspect-[600/516] w-full max-w-[520px] lg:aspect-[1200/560] lg:max-w-none">
        {/* Mapa com os pontos dentro, mesma caixa = pontos sempre alinhados */}
        <div className="absolute inset-y-0 left-1/2 aspect-[600/516] h-full -translate-x-1/2">
          <Image
            src="/mapa/mapa-brasil.svg"
            alt="Mapa do Brasil com os pontos de cobertura"
            fill
            unoptimized
            className="object-contain"
          />
          {mapPins.map(([x, y], i) => (
            <span
              key={i}
              aria-hidden
              className="pointer-events-none absolute w-[3.6%] -translate-x-1/2 -translate-y-full"
              style={{ left: `${x}%`, top: `${y}%`, aspectRatio: "24 / 32" }}
            >
              <span
                className={`block h-full w-full ${visible ? "animate-pin-drop motion-reduce:animate-none" : "opacity-0"}`}
                style={{ animationDelay: `${delayOf(i)}s` }}
              >
                <Pin />
              </span>
            </span>
          ))}
        </div>

        {/* Blocos flutuando sobre o palco (só em telas grandes) */}
        <dl className="hidden lg:block">
          {coverage.map((c, i) => (
            <div key={c.label} className="absolute" style={{ left: c.x, top: c.y }}>
              <div
                className="animate-float min-w-40 rounded-xl bg-line px-6 py-6 text-center shadow-sm motion-reduce:animate-none"
                style={{ animationDelay: `-${i * 1.3}s` }}
              >
                <dd className="font-display text-3xl font-bold text-[#56BD6E]">{c.value}</dd>
                <dt className="mt-1 text-base text-ink/70 whitespace-pre-line">{c.label}</dt>
              </div>
            </div>
          ))}
        </dl>
      </div>

      {/* Celular e tablet: blocos em grade abaixo do mapa */}
      <dl className="mt-6 grid grid-cols-2 gap-3 lg:hidden">
        {coverage.map((c, i) => (
          <div
            key={c.label}
            className="animate-float rounded-xl bg-line px-6 py-6 text-center shadow-sm motion-reduce:animate-none"
            style={{ animationDelay: `-${i * 1.3}s` }}
          >
            <dd className="font-display text-3xl font-bold text-[#56BD6E]">{c.value}</dd>
            <dt className="mt-1 text-base text-ink/70 whitespace-pre-line">{c.label}</dt>
          </div>
        ))}
      </dl>
    </div>
  );
}
