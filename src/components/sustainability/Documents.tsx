import Link from "next/link";
import { Section } from "@/components/Section";
import { Photo } from "@/components/about/Photo";
import { documents as d } from "@/lib/sustainability";

export function Documents() {
  return (
    <Section id="relatorios" className="bg-line">
  <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
    <div className="lg:order-2">
      <Photo
        src={d.image.src}
        alt={d.image.alt}
        className="aspect-[4/3] w-full shadow-lg"/>
    </div>
    <div>
      <h2 className="text-3xl font-bold md:text-4xl tracking-wide">{d.title}</h2>
      <p className="mt-4 text-ink/80">{d.text}</p>
      <Link href={d.cta.href} className="btn mt-8">
        {d.cta.label}
      </Link>
    </div>
  </div>
</Section>
  );
}
