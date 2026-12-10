"use client";
import { useConsent } from "./ConsentProvider";

// Botão para reabrir as preferências (ex.: no rodapé). Exigência de boas práticas: o visitante
// deve poder rever a escolha tão facilmente quanto a fez.
export function CookieSettingsButton({ className = "" }: { className?: string }) {
  const { openPreferences } = useConsent();
  return (
    <button type="button" onClick={openPreferences} className={className}>
      Gerenciar cookies
    </button>
  );
}
