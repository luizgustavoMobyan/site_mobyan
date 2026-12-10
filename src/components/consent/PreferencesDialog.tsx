"use client";
import { useEffect, useRef, useState } from "react";
import { categories, optionalIds } from "@/lib/consent";
import { useConsent } from "./ConsentProvider";

// Usa o <dialog> nativo: já prende o foco, fecha com Esc e funciona com leitores de tela
export function PreferencesDialog() {
  const { panelOpen, consent, save, acceptAll, rejectAll, closePreferences } = useConsent();
  const ref = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (panelOpen && !d.open) {
      // Começa com a escolha atual; sem escolha anterior, tudo desligado (nada vem marcado)
      setDraft(Object.fromEntries(optionalIds.map((id) => [id, !!consent?.choices[id]])));
      d.showModal();
    }
    if (!panelOpen && d.open) d.close();
  }, [panelOpen, consent]);

  return (
    <dialog
      ref={ref}
      onClose={closePreferences}
      onClick={(e) => { if (e.target === e.currentTarget) closePreferences(); }} // clique fora fecha
      aria-labelledby="cookie-dialog-title"
      className="m-auto max-h-[90vh] w-[min(92vw,40rem)] overflow-y-auto rounded-3xl bg-ink p-0 text-white shadow-sm shadow-white/50 backdrop:bg-black/50"
    >
      <div className="p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 id="cookie-dialog-title" className="text-2xl tracking-normal font-bold">Preferências de cookies</h2>
          <button type="button" onClick={closePreferences} aria-label="Fechar" className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line hover:bg-white/10">
            <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
        <p className="mt-2 text-sm text-white/80">Escolha quais categorias de cookies podemos usar. Você pode mudar isso quando quiser.</p>

        <ul className="mt-6 divide-y divide-line border-y border-line">
          {categories.map((c) => {
            const checked = c.locked ? true : !!draft[c.id];
            return (
              <li key={c.id} className="flex items-start justify-between gap-6 py-5">
                <div>
                  <h3 className="font-semibold tracking-normal">{c.title}</h3>
                  <p className="mt-1 text-sm text-white/80">{c.text}</p>
                </div>
                <label className="relative mt-1 inline-flex shrink-0 cursor-pointer items-center">
                  <input
                    type="checkbox"
                    role="switch"
                    aria-label={c.title}
                    checked={checked}
                    disabled={c.locked}
                    onChange={(e) => setDraft((d) => ({ ...d, [c.id]: e.target.checked }))}
                    className="peer sr-only"
                  />
                  <span className="h-6 w-11 rounded-full border border-line bg-ink/25 transition peer-checked:bg-brand peer-disabled:opacity-60 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition peer-checked:after:translate-x-5" />
                </label>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <button type="button" onClick={() => save(draft)} className="btn px-4 py-2 font-semibold text-sm">Salvar minhas escolhas</button>
          <button type="button" onClick={rejectAll} className="btn btn-outline px-4 py-2 font-semibold text-sm bg-white">Rejeitar não essenciais</button>
          <button type="button" onClick={acceptAll} className="btn btn-outline px-4 py-2 font-semibold text-sm bg-white">Aceitar todos</button>
        </div>
      </div>
    </dialog>
  );
}
