import Image from "next/image";
import Link from "next/link";
import type { SolutionDetailData } from "@/lib/solution-details";

// Escolhe texto escuro ou branco conforme a cor de fundo, para o botão continuar legível
function textOn(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const lin = (c: number) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  const lum = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return lum > 0.3 ? "#323232" : "#FFFFFF";
}

export function DetailHero({ data }: { data: SolutionDetailData }) {
  const { image } = data.hero;
  const accent = data.hero.accent ?? "#9E3667";

  // Deixa na cor de destaque o trecho entre ** **
  const title = data.hero.title.split("**").map((part, i) =>
    i % 2 ? <span key={i} style={{ color: accent }}>{part}</span> : part
  );

  return (
    <section className="relative overflow-hidden bg-charcoal text-white">
      {/* Imagem de fundo */}
      {image.src && (
        <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover object-right" />
      )}

      {/* Escurecimento para o texto ficar legível: forte à esquerda, some à direita */}
      {/* <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/80 to-charcoal/60 lg:from-charcoal lg:via-charcoal/70 lg:to-transparent"
      /> */}

      <div className="container-page relative z-10 min-h-[28rem] py-10 md:min-h-[34rem] md:py-14">
        {/* Trilha de navegação */}
        <nav aria-label="Você está em" className="text-base">
          <ol className="flex items-center gap-3">
            <li><Link href="/solucoes" className="hover:underline">Soluções</Link></li>
            <li aria-hidden>&gt;</li>
            <li aria-current="page" className="underline">{data.name}</li>
          </ol>
        </nav>

        <div className="mt-10 max-w-3xl">
          <h1 className="text-4xl font-bold leading-tight md:text-5xl lg:text-[3.5rem]">{title}</h1>
          <p className="mt-6 max-w-xl text-lg text-white/90">{data.hero.text}</p>
          <a
            href="#contato"
            className="btn mt-8 hover:opacity-90"
            style={{ backgroundColor: accent, color: textOn(accent) }}
          >
            Entre em contato
          </a>
        </div>
      </div>
    </section>
  );
}