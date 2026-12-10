"use client";
import Image from "next/image";
import { useState } from "react";

type Img = { src: string; alt: string };

// Duas imagens com um divisor que se arrasta: a da esquerda aparece até o divisor, a da direita no resto
export function CompareSlider({ left, right, className = "" }: { left: Img; right: Img; className?: string }) {
  const [pos, setPos] = useState(50);
  const sizes = "(min-width: 768px) 50vw, 100vw";

  return (
    <div className={`relative select-none overflow-hidden ${className}`}>
      <Image src={right.src} alt={right.alt} fill sizes={sizes} draggable={false} className="object-cover" />

      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={left.src} alt={left.alt} fill sizes={sizes} draggable={false} className="object-cover" />
      </div>

      {/* Controle: um input de faixa invisível cobre a área toda e cuida do mouse, do toque e do teclado */}
      <input
        type="range"
        min={0}
        max={100}
        step={0.5}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Arraste para comparar as duas cores"
        className="peer absolute inset-0 z-10 h-full w-full cursor-ew-resize appearance-none bg-transparent opacity-0 [&::-moz-range-thumb]:h-full [&::-moz-range-thumb]:w-0 [&::-moz-range-thumb]:border-0 [&::-webkit-slider-thumb]:h-full [&::-webkit-slider-thumb]:w-0 [&::-webkit-slider-thumb]:appearance-none"
      />

      {/* Linha e botão redondo do divisor */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-white" style={{ left: `${pos}%`, transform: "translateX(-50%)" }}>
        <span className="absolute left-1/2 top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-md peer-focus-visible:ring-2">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M4 12h16" />
          </svg>
        </span>
      </div>
    </div>
  );
}