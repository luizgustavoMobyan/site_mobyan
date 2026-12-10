"use client";
import { useState } from "react";
import { whatsappLink } from "@/lib/site";

const field = "mt-1 w-full rounded-lg border border-line bg-white px-3 py-2.5";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const msg = `Olá, sou ${d.get("nome")} da ${d.get("empresa")} (${d.get("email")}, ${d.get("telefone")}). Gostaria de mais informações sobre as soluções.`;
    // TODO: enviar também o lead para seu CRM/e-mail (ex.: rota /api/lead).
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid w-full max-w-lg gap-4 rounded-2xl border border-line bg-white p-6 md:justify-self-center">
      <label className="text-sm font-semibold">Nome<input name="nome" required className={field} autoComplete="name" /></label>
      <label className="text-sm font-semibold">Telefone ou WhatsApp<input name="telefone" type="tel" required className={field} autoComplete="tel" /></label>
      <label className="text-sm font-semibold">E-mail<input name="email" type="email" required className={field} autoComplete="email" /></label>
      <label className="text-sm font-semibold">Empresa<input name="empresa" required className={field} autoComplete="organization" /></label>
      <button className="btn" type="submit">Conversar pelo WhatsApp</button>
      {sent && <p role="status" className="text-sm text-brand">Abrimos o WhatsApp em outra aba. Se não abriu, libere pop-ups para este site.</p>}
    </form>
  );
}
