import Link from "next/link";
import { Section } from "@/components/Section";
import { Photo } from "@/components/about/Photo";

// Banner clicável que leva a outra página (ex.: "Indique um parceiro")
export function CrossLink({ title, cta, href, image }: {
  title: string; cta: string; href: string;
  image: { src: string | null; alt: string; ratio?: string; position?: string };
}) {
  return (
    <Section>
      <Link href={href} className="group  relative block overflow-hidden rounded-3xl">
        <Photo src={image.src} alt={image.alt} position={image.position} className={`${image.ratio ?? "aspect-[16/9] md:aspect-[21/8]"} w-full object-top rounded-none transition duration-500 group-hover:scale-[1.02]`}/>
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-10">
          <h2 className="text-2xl font-bold md:text-4xl">{title}</h2>
          <p className="mt-2 text-lg font-semibold underline underline-offset-4 group-hover:no-underline">{cta}</p>
        </div>
      </Link>
    </Section>
  );
}
