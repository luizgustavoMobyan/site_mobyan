"use client";
import Link from "next/link";
import { useConsent } from "./ConsentProvider";
import { PreferencesDialog } from "./PreferencesDialog";

export function CookieBanner() {
  const { ready, consent, panelOpen, acceptAll, rejectAll, openPreferences } = useConsent();
  const show = ready && !consent && !panelOpen;

  return (
    <>
      {show && (
        <div
          role="region"
          aria-label="Aviso de cookies"
          className="fixed inset-x-4 bottom-1 z-50 mx-auto max-w-6xl rounded-xl bg-ink p-5 shadow-sm shadow-white/50 md:p-6"
        >
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:gap-8">
            <div className="text-sm text-white/80">
              <p className="text-base font-bold text-white">Sua privacidade importa</p>
              <p className="mt-1">
                Usamos cookies necessários para o site funcionar e, com a sua autorização, cookies de
                preferências e análise. Você pode aceitar, rejeitar ou escolher quais usar.{" "}
                <Link href="/politica-de-privacidade" className="font-medium underline">Política de Privacidade</Link>
              </p>
            </div>

            {/* "Rejeitar" e "Aceitar" têm o mesmo destaque, para a escolha ser livre */}
            <div className="flex shrink-0 flex-col gap-2 sm:flex-row md:flex-col lg:flex-row">
              <button type="button" onClick={rejectAll} className="btn px-4 py-2 text-sm font-medium">Rejeitar</button>
              <button type="button" onClick={acceptAll} className="btn px-4 py-2 text-sm font-medium">Aceitar todos</button>
              <button type="button" onClick={openPreferences} className="btn bg-white btn-outline px-4 py-2 text-sm font-semibold text-ink/90">Personalizar</button>
            </div>
          </div>
        </div>
      )}

      <PreferencesDialog />
    </>
  );
}
