import { Photo } from "@/components/about/Photo";
import { commitment as c } from "@/lib/sustainability";

export function Commitment() {
  return (
    <section id="compromisso" className="grid lg:grid-cols-2">
      <Photo
        src={c.image.src}
        alt={c.image.alt}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="aspect-[4/3] w-full rounded-none lg:aspect-auto lg:h-full lg:min-h-[28rem]"
      />
      <div className="flex items-center px-5 py-12 lg:px-16 lg:py-20">
        <div className="max-w-xl space-y-4 text-ink/80">
          <h2 className="text-3xl font-bold tracking-normal text-ink md:text-4xl" style={{ lineHeight: '1.5' }}> {c.title}</h2>
          {c.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </div>
    </section>
  );
}