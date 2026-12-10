import { Section } from "@/components/Section";
import { Icon } from "@/components/Icon";
import { geePage as p } from "@/lib/sustainability-pages";

export function Initiatives() {
  return (
    <Section compact>
      <div className="text-center itens-center">
        <h2 className="text-4xl font-bold leading-tight tracking-wide md:text-[2.625rem]">
          Como a Mobyan pode ajudar a diminuir<br/>a Pegada de Carbono da sua empresa?
        </h2>
      </div>

      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {p.initiatives.map((it, i) => (
        <article
          key={i}
          className="rounded-xl border border-line bg-paper/20 p-5">
          <div className="flex items-center gap-3">
            {it.icon && (
              <Icon
                src={it.icon}
                className="h-11 w-11 text-[#1BB3BC]/70 flex-shrink-0"/> )}

            <h3 className="text-base font-bold tracking-wide"> {it.title} </h3>
          </div>
          <div className="my-4 h-px w-5/5 bg-line" />
          <p className="text-sm tracking-wide text-ink/80"> {it.text} </p>
        </article>
  ))}
        </div>
    </Section>
  );
}
