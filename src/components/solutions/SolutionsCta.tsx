import Link from "next/link";
import { Photo } from "@/components/about/Photo";
import { solutionsCta } from "@/lib/solutions-page";

export function SolutionsCta() {
  return (
    <section className="bg-line py-16 text-ink md:py-20">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold md:text-4xl">{solutionsCta.title}</h2>
          <p className="mt-4 text-lg text-ink/75">{solutionsCta.text}</p>
          <Link href={solutionsCta.button.href} className="btn mt-8">
            {solutionsCta.button.label}
          </Link>
        </div>
        <Photo src={solutionsCta.image.src} alt={solutionsCta.image.alt} className="aspect-[16/10] w-full" />
      </div>
    </section>
  );
}
