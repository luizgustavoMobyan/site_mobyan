"use client";
import { useEffect, useRef, useState } from "react";

// Separa "+1,3M" em prefixo "+", número 1.3 e sufixo "M"
function parse(value: string) {
  const m = value.match(/^(\D*)([\d.,]+)(.*)$/);
  if (!m) return null;
  const [, prefix, raw, suffix] = m;
  let n: number;
  let decimals = 0;
  if (raw.includes(",")) {
    // 1,3 ou 1.300,5 (vírgula = decimal, ponto = milhar)
    decimals = raw.split(",")[1].length;
    n = parseFloat(raw.replace(/\./g, "").replace(",", "."));
  } else if (/\.\d{3}(?!\d)/.test(raw)) {
    n = parseFloat(raw.replace(/\./g, "")); // 1.300 (ponto de milhar)
  } else {
    decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
    n = parseFloat(raw); // 1.3 (ponto decimal)
  }
  return { prefix, n, decimals, suffix };
}

export function CountUp({ value, duration = 1600 }: { value: string; duration?: number }) {
  const parsed = parse(value);
  const ref = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || !parsed) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setCurrent(parsed.n);
      return;
    }

    let raf = 0;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        obs.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3); // começa rápido e desacelera
          setCurrent(parsed.n * eased);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration]);

  if (!parsed) return <>{value}</>;

  const text = current.toLocaleString("pt-BR", {
    minimumFractionDigits: parsed.decimals,
    maximumFractionDigits: parsed.decimals,
  });

  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only">{value}</span>
      <span aria-hidden>{parsed.prefix}{text}{parsed.suffix}</span>
    </span>
  );
}