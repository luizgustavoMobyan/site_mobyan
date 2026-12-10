import Image from "next/image";
import { reportsPage as p } from "@/lib/sustainability-pages";

export function ReportsBanner() {
  const { image } = p.banner;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#E9F3F7] to-[#AFCFDB]">
      {/* Fundo com os quadradinhos. Sem imagem, vale só o degradê acima
      {image.src && (
        <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover object-center" />
      )}*/}
      <Image
              src="/decoracao/asset_esquerda.svg"
              alt=""
              aria-hidden
              width={230}
              height={305}
              className="pointer-events-none absolute left-0 top-0 hidden w-40 md:block lg:w-52"
            />
            <Image
              src="/decoracao/asset_direita.svg"
              alt=""
              aria-hidden
              width={230}
              height={304}
              className="pointer-events-none absolute bottom-0 right-0 hidden w-40 md:block lg:w-56"
            />
      <div className="container-page relative z-10 flex flex-col items-center px-5 py-20 text-center md:py-32">
        <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-wide text-[#9E3667] md:text-6xl" style={{ lineHeight: '1.3' }}>
          {p.reports.title}
        </h1>

        <div className="mt-12 flex flex-wrap justify-center gap-4 md:mt-16 md:gap-6">
          {p.reports.items.map((r, i) => (
            <a
              key={i}
              href={r.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-xl bg-white/50 px-8 py-5 text-lg font-bold text-ink shadow-sm backdrop-blur-sm transition hover:bg-white/80 md:px-12 md:py-6 md:text-xl"
            >
              <svg viewBox="0 0 24 24" aria-hidden className="h-7 w-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" />
                <path d="M14 3v5h5" />
              </svg>
              {r.label}
              <span className="sr-only">(abre em uma nova aba)</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}