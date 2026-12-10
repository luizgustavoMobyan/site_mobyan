import { Section } from "@/components/Section";
import { contactPage as c } from "@/lib/contact-pages";

export function OperationalCenter() {
  return (
    <Section tone="white">
      <h2 className="text-3xl font-bold md:text-4xl">{c.center.title}</h2>
      <div className="mt-6 max-w-xl rounded-3xl bg-white p-8">
        <h3 className="text-xl font-bold">{c.center.city}</h3>
        <address className="mt-2 not-italic text-ink/80">{c.center.address}</address>
        <p className="mt-2 text-sm text-ink/70">{c.center.cnpj}</p>
      </div>
    </Section>
  );
}
