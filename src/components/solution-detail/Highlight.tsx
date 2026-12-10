import { Photo } from "@/components/about/Photo";
import type { SolutionDetailData } from "@/lib/solution-details";

// Bloco de destaque em fundo escuro (ex.: aplicativo)
export function Highlight({ data }: { data: NonNullable<SolutionDetailData["highlight"]> }) {
  return (
    <section className="bg-line py-16 text-ink md:py-20">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold md:text-4xl">{data.title}</h2>
          <p className="mt-4 text-lg text-ink/75">{data.text}</p>
          <a href="#contato" className="btn mt-8 bg-brand">{data.cta}</a>
        </div>
        <Photo src={data.image.src} alt={data.image.alt} className="mx-auto aspect-square w-full max-w-md" />
      </div>
    </section>
  );
}
