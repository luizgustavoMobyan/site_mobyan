import { Section } from "@/components/Section";
import { timeline } from "@/lib/about";
import { Reveal } from "@/components/Reveal";

export function Timeline() {
  return (
    <Section
      align="center"
      compact
      title={<><span className="text-[#9E3667] md:text-[2.725rem] font-bold tracking-normal">Nosso movimento de evolução</span></>}
    >
      {/* --linha = posição da linha, em % da largura. Diminua para mover à esquerda, aumente para mover à direita */}
      <ol
        className="relative mx-auto max-w-5xl space-y-12 text-left"
        style={{ "--linha": "30%" } as React.CSSProperties}
      >
        {/* Linha vertical: à esquerda no celular, na posição --linha a partir de md */}
        <span
          aria-hidden
          className="absolute -top-2 -bottom-8 left-[15px] w-0.5 bg-ink/40 md:-bottom-10 md:left-[var(--linha)] md:-translate-x-1/2"
        />

        {timeline.map((m, i) => (
          <Reveal as="li" key={i} className="relative pl-8 md:grid md:grid-cols-[var(--linha)_1fr] md:pl-0">
            {/* Marcador na linha */}
            <span
              aria-hidden
              className="absolute left-2 top-2 h-4 w-4 rounded-full border-4 border-paper bg-ink md:left-[var(--linha)] md:-translate-x-1/2"
            />

            {/* Ano: à esquerda da linha */}
            <p className="font-display text-4xl font-bold text-[#1BB3BC] md:pr-12 md:text-right">{m.year}</p>

            {/* Descrições: à direita da linha */}
            <div className="mt-2 space-y-4 md:mt-0 md:pl-12">
              {m.items.map((it, j) => (
                <div key={j}>
                  <h3 className="text-xl font-bold tracking-wide">{it.title}</h3>
                  <p className="mt-1 text-ink/70 tracking-wide">{it.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}