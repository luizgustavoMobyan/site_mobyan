"use client";
import Link from "next/link";
import { useState } from "react";

export type FormField = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  required?: boolean;
  options?: string[]; // para type "select"
  autoComplete?: string;
  placeholder?: string;
  hint?: string; // texto de ajuda abaixo do campo
  pattern?: string; // validação do navegador (expressão regular)
  inputMode?: "text" | "numeric" | "tel" | "email";
};

type Props = {
  form: "contato" | "parceria" | "indicacao" | "titular"; // identifica a origem do envio
  steps: FormField[][]; // cada item é uma etapa; use um só para formulário simples
  submitLabel?: string;
  successTitle?: string;
  successText?: string;
  consentLabel?: React.ReactNode; // texto do aceite; sem ele, usa o padrão
  privacyHref?: string;
};

const fieldClass = "mt-1 w-full rounded-lg border border-line bg-white px-3 py-2.5";

export function LeadForm({
  form,
  steps,
  submitLabel = "Enviar",
  successTitle = "Recebemos seus dados!",
  successText = "Um de nossos executivos entrará em contato em breve.",
  consentLabel,
  privacyHref = "/politica-de-privacidade",
}: Props) {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Record<string, string>>({});
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const last = step === steps.length - 1;

  const set = (name: string, value: string) => setValues((v) => ({ ...v, [name]: value }));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); // o navegador já validou os campos visíveis
    if (!last) {
      setStep(step + 1);
      return;
    }
    const website = String(new FormData(e.currentTarget).get("website") ?? ""); // isca para robôs
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ form, values, consent, website }),
      });
      if (!res.ok) {
        // Erros de validação (422) trazem uma mensagem útil, como "CPF inválido"
        const json = await res.json().catch(() => null);
        if (res.status === 422 && json?.error) setErrorMsg(String(json.error));
        throw new Error("falha");
      }
      setStatus("ok");
    } catch {
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <div role="status" className="py-6 text-center">
        <h3 className="text-2xl font-bold">{successTitle}</h3>
        <p className="mt-3 text-ink/80">{successText}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      {steps.length > 1 && (
        <p className="text-sm font-semibold text-ink/70">Etapa {step + 1} de {steps.length}</p>
      )}

      {steps[step].map((f) => (
        <label key={f.name} className="block text-sm font-semibold">
          {f.label}
          {f.required && <span aria-hidden> *</span>}
          {f.type === "textarea" ? (
            <textarea
              name={f.name}
              required={f.required}
              rows={5}
              placeholder={f.placeholder}
              value={values[f.name] ?? ""}
              onChange={(e) => set(f.name, e.target.value)}
              className={fieldClass}
            />
          ) : f.type === "select" ? (
            <select
              name={f.name}
              required={f.required}
              value={values[f.name] ?? ""}
              onChange={(e) => set(f.name, e.target.value)}
              className={fieldClass}
            >
              <option value="">Selecione</option>
              {f.options?.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
          ) : (
            <input
              name={f.name}
              type={f.type ?? "text"}
              required={f.required}
              autoComplete={f.autoComplete}
              placeholder={f.placeholder}
              pattern={f.pattern}
              inputMode={f.inputMode}
              title={f.hint}
              value={values[f.name] ?? ""}
              onChange={(e) => set(f.name, e.target.value)}
              className={fieldClass}
            />
          )}
          {f.hint && <span className="mt-1 block text-xs font-normal text-ink/70">{f.hint}</span>}
        </label>
      ))}

      {/* Campo isca: invisível para pessoas, preenchido por robôs */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      {last && (
        <label className="flex items-start gap-3 text-sm text-ink/80">
          <input
            type="checkbox"
            required
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0"
          />
          <span>
            {consentLabel ?? (
              <>
                Ao enviar este formulário, você concorda com nossa{" "}
                <Link href={privacyHref} className="underline">Política de Privacidade</Link>.
              </>
            )}
          </span>
        </label>
      )}

      <div className="flex flex-wrap gap-3">
        {step > 0 && (
          <button type="button" onClick={() => setStep(step - 1)} className="btn btn-outline">Voltar</button>
        )}
        <button type="submit" disabled={status === "sending"} className="btn disabled:opacity-60">
          {last ? (status === "sending" ? "Enviando..." : submitLabel) : "Próximo"}
        </button>
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm text-[#B42318]">
          {errorMsg || "Não foi possível enviar agora. Tente novamente em instantes ou fale pelo WhatsApp."}
        </p>
      )}
    </form>
  );
}
