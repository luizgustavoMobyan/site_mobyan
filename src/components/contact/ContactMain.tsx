import { LeadForm } from "@/components/forms/LeadForm";
import { contactPage as c } from "@/lib/contact-pages";
import { site, whatsappLink } from "@/lib/site";

const iconClass = "h-6 w-6";

function Channel({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-4">
      <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand text-ink">{icon}</span>
      <div>
        <h2 className="text-lg font-bold">{label}</h2>
        <div className="mt-1 text-ink/80">{children}</div>
      </div>
    </li>
  );
}

export function ContactMain() {
  return (
    <section className="bg-paper py-14 md:py-20">
      <div className="container-page grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* Esquerda: canais de contato */}
        <div>
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">{c.title}</h1>
          <p className="mt-4 text-lg text-ink/80">{c.intro}</p>

          <ul className="mt-10 space-y-8">
            <Channel
              label={c.channels.email.label}
              icon={<svg viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>}
            >
              <a href={`mailto:${c.channels.email.address}`} className="underline hover:text-ink">{c.channels.email.address}</a>
            </Channel>

            <Channel
              label={c.channels.whatsapp.label}
              icon={<svg viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 20l1.3-4.2A8 8 0 1 1 8.4 18.8z" /></svg>}
            >
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">{c.channels.whatsapp.text}</a>
            </Channel>

            <Channel
              label={c.channels.linkedin.label}
              icon={<svg viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v6M8 7.5v.01M12 16v-6M12 12.5a2.5 2.5 0 0 1 5 0V16" /></svg>}
            >
              <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">{c.channels.linkedin.text}</a>
            </Channel>
          </ul>
        </div>

        {/* Direita: formulário de mensagem */}
        <div className="rounded-3xl bg-white p-6 md:p-8">
          <h2 className="text-2xl font-bold">{c.form.title}</h2>
          <div className="mt-6">
            <LeadForm
              form="contato"
              steps={[[
                { name: "nome", label: "Nome", required: true, autoComplete: "name" },
                { name: "email", label: "E-mail", type: "email", required: true, autoComplete: "email" },
                { name: "telefone", label: "Telefone", type: "tel", required: true, autoComplete: "tel" },
                { name: "mensagem", label: "Escreva sua mensagem", type: "textarea", required: true },
              ]]}
            />
          </div>
          <p className="mt-6 text-sm text-ink/70">{c.form.text}</p>
        </div>
      </div>
    </section>
  );
}
