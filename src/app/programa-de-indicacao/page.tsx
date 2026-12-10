import type { Metadata } from "next";
import { Banner } from "@/components/sustainability/Banner";
import { Benefits } from "@/components/solution-detail/Benefits";
import { FormSection } from "@/components/contact/FormSection";
import { CtaContact } from "@/components/CtaContact";
import { LeadForm } from "@/components/forms/LeadForm";
import { referralPage as p } from "@/lib/contact-pages";

export const metadata: Metadata = {
  title: p.meta.title,
  description: p.meta.description,
};

export default function ProgramaDeIndicacao() {
  const { cta, ...banner } = p.banner;
  return (
    <>
      <Banner {...banner}>
        <a href="#formulario" className="btn mt-8">{cta}</a>
      </Banner>

      <Benefits title={p.benefitsTitle} items={p.benefits} />

      <FormSection title={p.form.title} text={p.form.text}>
        <LeadForm
          form="indicacao"
          successTitle="Indicação enviada!"
          successText="Obrigado por indicar. Nossa equipe comercial entrará em contato com a pessoa indicada."
          steps={[
            [
              { name: "seu_nome", label: "Seu nome completo", required: true, autoComplete: "name" },
              { name: "seu_email", label: "Seu e-mail", type: "email", required: true, autoComplete: "email" },
              { name: "seu_telefone", label: "Seu telefone", type: "tel", required: true, autoComplete: "tel" },
            ],
            [
              { name: "nome_indicado", label: "Nome da pessoa indicada", required: true },
              { name: "empresa_indicada", label: "Empresa" },
              { name: "contato_indicado", label: "E-mail ou telefone da pessoa indicada", required: true },
              { name: "observacao", label: "Observação (opcional)", type: "textarea" },
            ],
          ]}
        />
      </FormSection>

      {/* <CtaContact /> */}
    </>
  );
}
