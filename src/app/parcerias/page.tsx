import type { Metadata } from "next";
import { Banner } from "@/components/sustainability/Banner";
import { Benefits } from "@/components/solution-detail/Benefits";
import { FormSection } from "@/components/contact/FormSection";
import { CrossLink } from "@/components/contact/CrossLink";
import { CtaContact } from "@/components/CtaContact";
import { LeadForm } from "@/components/forms/LeadForm";
import { partnersPage as p } from "@/lib/contact-pages";

export const metadata: Metadata = {
  title: p.meta.title,
  description: p.meta.description,
};

export default function Parcerias() {
  const { cta, ...banner } = p.banner;
  return (
    <>
      <Banner {...banner}>
        <a href="#formulario" className="btn mt-8">{cta}</a>
      </Banner>

      <Benefits title={p.benefitsTitle} items={p.benefits} />

      <FormSection title={p.form.title} text={p.form.text}>
        <LeadForm
          form="parceria"
          steps={[[
            { name: "nome", label: "Nome", required: true, autoComplete: "name" },
            { name: "email", label: "E-mail", type: "email", required: true, autoComplete: "email" },
            { name: "telefone", label: "Telefone", type: "tel", required: true, autoComplete: "tel" },
            { name: "parceria", label: "Qual parceria gostaria de propor?", type: "select", required: true, options: p.form.options },
          ]]}
        />
      </FormSection>

      <CrossLink {...p.referral} />

      {/* Formulário que abre o WhatsApp, o mesmo das outras páginas
      <CtaContact /> */}
    </>
  );
}
