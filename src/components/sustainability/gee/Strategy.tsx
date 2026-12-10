import { geePage as p } from "@/lib/sustainability-pages";
import { SquaresPattern } from "./SquaresPattern";
import Image from "next/image";

export function Strategy() {
  return (
    <section className="relative overflow-hidden bg-[#F2F6F9] py-15 md:py-16 compact">
      <SquaresPattern/>
      <div className="container-page relative grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Esquerda: título */}
        <h2 className="text-4xl whitespace-pre-line font-bold leading-tight tracking-wide md:text-[2.625rem]" style={{ lineHeight: '1.5' }}>{p.strategy.title}</h2>

        {/* Direita: parágrafos */}
        <div className="space-y-6 text-base text-ink/90">
          {p.strategy.paragraphs.map((t, i) => <p key={i}>{t}</p>)}
        </div>
      </div>
    </section>
  );
}