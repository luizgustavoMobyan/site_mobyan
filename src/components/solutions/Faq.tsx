import { Section } from "@/components/Section";
import { Photo } from "@/components/about/Photo";
import { faq } from "@/lib/solutions-page";

// Usa <details>/<summary> nativos: acessível e funciona sem JavaScript.
export function Faq() {
  return (
    <Section id="faq">
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold md:text-4xl">{faq.title}</h2>
          <p className="mt-4 text-ink/80">{faq.intro}</p>
          <Photo src={faq.image.src} alt={faq.image.alt} className="mt-8 hidden aspect-[16/10] w-full lg:block" />
        </div>

        <div className="divide-y divide-line border-y border-line">
          {faq.items.map((f, i) => (
            <details key={i} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5 shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p className="mt-3 text-ink/80">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
