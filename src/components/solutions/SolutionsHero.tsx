import { solutionsHero as h } from "@/lib/solutions-page";
import { Photo } from "@/components/about/Photo";

// Transforma **trecho** em negrito
const bold = (text: string) =>
  text.split("**").map((p, i) =>
    i % 2 ? <strong key={i} className="font-semibold text-white">{p}</strong> : p
  );

const sizes = "(min-width: 1024px) 25vw, 33vw";

export function SolutionsHero() {
  return (
    <section className="overflow-hidden bg-charcoal pb-14 pt-12 text-white md:pb-20 md:pt-16">
      <div className="container-page text-center">
        <h1 className="mx-auto max-w-3xl text-3xl font-bold leading-tight md:text-5xl">{h.title}</h1>
        <p className="mx-auto mt-5 max-w-xl text-base text-white/75">{bold(h.intro)}</p>
      </div>

      <div className="mt-10 px-5 lg:px-0">
        {/* Celular: 3 colunas centrais. A partir de lg: 5 colunas, mais larga que a tela (as pontas são cortadas) */}
        <div className="mx-auto grid grid-cols-[0.9fr_1.9fr_0.9fr] gap-3 lg:relative lg:left-1/2 lg:mx-0 lg:w-[min(112vw,1280px)] lg:-translate-x-1/2 lg:grid-cols-[1fr_0.9fr_1.9fr_0.9fr_1fr]">
          {/* Coluna 1 */}
          <Photo src={h.left.src} alt={h.left.alt} sizes={sizes}
            className="hidden aspect-[5/8] w-full self-center rounded-lg lg:block" />

          {/* Coluna 2 */}
          <div className="flex flex-col gap-3 self-stretch">
            {h.midLeft.map((m, i) => (
              <Photo key={i} src={m.src} alt={m.alt} sizes={sizes} className="min-h-0 flex-1 rounded-lg" />
            ))}
          </div>

          {/* Coluna 3 (centro): define a altura da fileira */}
          <Photo src={h.center.src} alt={h.center.alt} sizes="(min-width: 1024px) 33vw, 50vw" priority
            className="aspect-[1571/1989] w-full self-center rounded-lg" />

          {/* Coluna 4 */}
          <div className="flex flex-col gap-3 self-stretch">
            {h.midRight.map((m, i) => (
              <Photo key={i} src={m.src} alt={m.alt} sizes={sizes} className="min-h-0 flex-1 rounded-lg" />
            ))}
          </div>

          {/* Coluna 5 */}
          <Photo src={h.right.src} alt={h.right.alt} sizes={sizes}
            className="hidden aspect-[5/8] w-full self-center rounded-lg lg:block" />
        </div>
      </div>
    </section>
  );
}