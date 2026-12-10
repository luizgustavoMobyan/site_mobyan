import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/Section";
import { LeadForm } from "@/components/forms/LeadForm";
import { dsrPage as p } from "@/lib/dsr";

export const metadata: Metadata = {
  title: p.meta.title,
  description: p.meta.description,
};

export default function DireitosDoTitular() {
  return (
    <>
      <section className="bg-paper py-14 md:py-20">
        <div className="container-page">
          <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-5xl">{p.title}</h1>
          <p className="mt-6 max-w-3xl text-lg text-ink/80">{p.intro}</p>
        </div>
      </section>

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Esquerda: como funciona */}
          <div>
            <h2 className="text-3xl font-bold">Como funciona</h2>
            <ol className="mt-8 space-y-6">
              {p.steps.map((s, i) => (
                <li key={i} className="flex gap-4">
                  <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand font-bold text-ink">{i + 1}</span>
                  <div>
                    <h3 className="text-lg font-bold">{s.title}</h3>
                    <p className="mt-1 text-ink/80">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-sm text-ink/70">{p.note}</p>
            <p className="mt-2 text-sm text-ink/70">
              Veja também a nossa <Link href="/politica-de-privacidade" className="underline">Política de Privacidade</Link>.
            </p>
          </div>

          {/* Direita: formulário */}
          <div id="formulario" className="rounded-3xl border border-line bg-white p-6 md:p-8">
            <LeadForm
              form="titular"
              submitLabel="Enviar solicitação"
              successTitle={p.success.title}
              successText={p.success.text}
              consentLabel={
                <>
                  Declaro que as informações são verdadeiras e autorizo o uso dos meus dados para atender a esta
                  solicitação, conforme a <Link href="/politica-de-privacidade" className="underline">Política de Privacidade</Link>.
                </>
              }
              steps={[[
                { name: "tipo_solicitacao", label: "Tipo de solicitação", type: "select", required: true, options: p.requestTypes },
                { name: "quem_solicita", label: "Quem está fazendo a solicitação?", type: "select", required: true, options: p.holders },
                { name: "relacao", label: "Qual é a sua relação com a empresa?", type: "select", required: true, options: p.relations },
                { name: "nome", label: "Nome completo", required: true, autoComplete: "name" },
                { name: "email", label: "E-mail", type: "email", required: true, autoComplete: "email" },
                {
                  name: "cpf",
                  label: "CPF do titular",
                  required: true,
                  inputMode: "numeric",
                  placeholder: "000.000.000-00",
                  pattern: "\\d{3}\\.?\\d{3}\\.?\\d{3}-?\\d{2}",
                  hint: "Usamos o CPF apenas para confirmar a identidade do titular. Informe o número com ou sem pontos e traço.",
                },
                { name: "telefone", label: "Telefone (opcional)", type: "tel", autoComplete: "tel" },
                {
                  name: "descricao",
                  label: "Descreva a sua solicitação",
                  type: "textarea",
                  required: true,
                  hint: "Se você é representante do titular, informe aqui o nome do titular e a sua relação com ele.",
                },
              ]]}
            />
          </div>
        </div>
      </Section>
    </>
  );
}
