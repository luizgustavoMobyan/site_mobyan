import Link from "next/link";
import { Section } from "@/components/Section";
import { Photo } from "@/components/about/Photo";
import { solutionBlocks } from "@/lib/solutions-page";

type Block = (typeof solutionBlocks)[number];

// reverse = imagem à direita. tone alterna o fundo entre as seções.
export function SolutionBlock({ block, reverse = false, tone = "white" }: {
  block: Block; reverse?: boolean; tone?: React.ComponentProps<typeof Section>["tone"];
}) {
  return (
    <Section id={block.slug} tone={tone}>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Photo
          src={block.image.src}
          alt={block.image.alt}
          className={`aspect-[4/3] w-full ${reverse ? "lg:order-2" : ""}`}
        />
        <div>
          <h2 className="text-3xl font-bold md:text-4xl">{block.title}</h2>
          <p className="mt-4 text-lg font-semibold">{block.lead}</p>
          <p className="mt-4 text-ink/80">{block.text}</p>
          <Link href={`/solucoes/${block.slug}`} className="btn mt-6">Saiba mais</Link>
        </div>
      </div>
    </Section>
  );
}
