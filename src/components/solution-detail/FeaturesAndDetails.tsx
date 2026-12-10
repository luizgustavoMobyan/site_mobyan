import Image from "next/image";
import { Section } from "@/components/Section";
import { Photo } from "@/components/about/Photo";
import { CompareSlider } from "./CompareSlider";
import type { SolutionDetailData } from "@/lib/solution-details";

type Detail = SolutionDetailData["details"][number];

function Media({ d, className }: { d: Detail; className: string }) {
  if (d.image.src && d.compareImage?.src) {
    return (
      <CompareSlider
        left={{ src: d.image.src, alt: d.image.alt }}
        right={{ src: d.compareImage.src, alt: d.compareImage.alt }}
        className={className}
      />
    );
  }
  return <Photo src={d.image.src} alt={d.image.alt} className={`rounded-none ${className}`} />;
}

function DetailCard({ d, wide }: { d: Detail; wide: boolean }) {
  return (
    <article className={`overflow-hidden rounded-2xl border border-line bg-paper ${wide ? "grid md:grid-cols-[0.9fr_1.1fr]" : "flex flex-col"}`}>
      <Media d={d} className={wide ? "aspect-[16/8] w-full md:aspect-auto" : "aspect-[16/7] w-full"} />
      <div className="p-2 md:p-4">
        {d.icon && <Image src={d.icon} alt="" width={40} height={40} className="h-10 w-10" />}
        <h3 className={`text-1xl font-bold tracking-wide text-lg ${d.icon ? "mt-2" : ""}`}>{d.title}</h3>
        <p className="mt-2 text-sm tracking-wide text-ink/90">{d.text}</p>
      </div>
    </article>
  );
}

export function FeaturesAndDetails({ features, detailsTitle, details }: {
  features: SolutionDetailData["features"];
  detailsTitle?: string;
  details: SolutionDetailData["details"];
}) {
  const wide = details.length === 1;
  return (
    <Section compact>
      {detailsTitle && (
        <h2 className="mx-auto mb-10 mt-1 max-w-3xl text-center text-3xl font-bold whitespace-pre-line leading-6 tracking-wide md:text-4xl">{detailsTitle}</h2>
      )}
      {/* 4 destaques */}
      <div className="grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <div className="rounded-2xl bg-paper border-line border">
          <article key={i} className="rounded-xl p-5">
            {f.icon && <Image src={f.icon} alt="" width={40} height={40} className="h-10 w-10" />}
            <h3 className="mt-2 text-lg font-bold tracking-wide">{f.title}</h3>
            <p className="mt-4 text-sm tracking-wide text-ink/90" style={{ lineHeight: '1.5' }}>
              {f.text}
            </p>
          </article>
          </div>
        ))}
      </div>

      {/* Título + cards detalhados */}
      {details.length > 0 && (
        <div className="mt-16">
          <div className={`grid gap-6 ${detailsTitle ? "mt-10" : ""} ${wide ? "" : "md:grid-cols-2"}`}>
            {details.map((d, i) => <DetailCard key={i} d={d} wide={wide} />)}
          </div>
        </div>
      )}
    </Section>
  );
}