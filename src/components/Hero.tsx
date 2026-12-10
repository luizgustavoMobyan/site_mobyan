import Link from "next/link";
import { stats } from "@/lib/site";
import { HeroSlider } from "./HeroSlider";
import { CountUp } from "./CountUp";

export function Hero() {
  return (
    <section className="bg-ink py-10 text-white md:py-5">
      <div className="container-page grid items-start gap-12 lg:grid-cols-2">
        {/* Esquerda: textos */}
        <div>
          <h1 className="text-4xl leading-tight tracking-normal font-bold md:text-[2.625rem]">
            Controle total e inteligência para cada equipamento da sua operação
          </h1>
          <p className="mt-6 max-w-[85%] text-lg text-white/75">
            Com uma malha logística de cobertura nacional, garantimos a jornada completa dos seus aparelhos eletrônicos, do reparo em laboratório à distribuição no ponto final.
          </p>
          <Link href="/solucoes" className="btn btn-light mt-8">Conheça nossas soluções</Link>
          <dl className="mt-10 grid gap-4 sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col items-center text-center">
                <dd className="font-display text-4xl font-bold text-signal">
                <CountUp value={s.value} /></dd>
                <dt className="text-sm text-white/70">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        {/* Direita: carrossel */}
        <HeroSlider />
      </div>
    </section>
  );
}