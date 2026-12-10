import { Section } from "@/components/Section";

// Seção com título e texto à esquerda e o formulário em um cartão à direita
export function FormSection({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <Section id="formulario" tone="line">
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold tracking-normal leading-tight md:text-[2.625rem]">{title}</h2>
          <p className="mt-4 text-lg text-ink/80">{text}</p>
        </div>
        <div className="rounded-3xl bg-white p-6 md:p-8">{children}</div>
      </div>
    </Section>
  );
}
