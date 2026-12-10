import { Section } from "@/components/Section";
import { ClientLogos } from "@/components/ClientLogos";

export function ClientsSection() {
  return (
    <Section align="center" tone="line" wideTitle tracking-tight compact
      title="A confiança de quem precisa de uma operação impecável"
      intro="Atendemos os setores mais exigentes do mercado, que dependem de uma gestão e distribuição de equipamentos com segurança e excelência."
    >
      <ClientLogos />
    </Section>
  );
}