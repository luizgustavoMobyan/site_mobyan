import Image from "next/image";
import { sustainabilityHero as h } from "@/lib/sustainability";

export function SustainabilityHero() {
  // Trecho entre ** ** fica na cor da marca
  const title = h.title.split("**").map((part, i) =>
    i % 2 ? <span key={i} className="text-brand">{part}</span> : part
  );

  return (
    <section className="relative overflow-hidden bg-charcoal text-white">
      {h.image.src && (
        <Image src={h.image.src} alt={h.image.alt} fill priority sizes="100vw" className="object-cover object-right" />
      )}
      {/* <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/75 to-charcoal/40 lg:from-charcoal lg:via-charcoal/70 lg:to-transparent" /> */}

      <div className="container-page relative z-10 flex min-h-[26rem] items-center py-14 md:min-h-[32rem]">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-normal md:text-4xl" style={{ lineHeight: '1.5' }}> {title} </h1>
          <p className="mt-6 max-w-xl text-lg text-white/90">{h.text}</p>
          <a href="#compromisso" className="text-sm btn px-3 py-3 mt-8 gap-1 bg-[#9CC3D4] text-ink hover:bg-[#9CC3D4]/90 animate-bounce">
            Explore
            <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
          </a>
        </div>
      </div>
    </section>
  );
}
