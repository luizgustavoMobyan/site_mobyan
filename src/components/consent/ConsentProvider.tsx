"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { CONSENT_VERSION, optionalIds, readConsent, writeConsent, type Consent } from "@/lib/consent";

type Ctx = {
  ready: boolean;                                  // true depois de ler o armazenamento do navegador
  consent: Consent | null;                         // null = o visitante ainda não escolheu
  allowed: (category: string) => boolean;          // pode usar essa categoria?
  acceptAll: () => void;
  rejectAll: () => void;
  save: (choices: Record<string, boolean>) => void;
  panelOpen: boolean;
  openPreferences: () => void;
  closePreferences: () => void;
};

const ConsentContext = createContext<Ctx | null>(null);

export function useConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error("useConsent precisa estar dentro de <ConsentProvider>");
  return ctx;
}

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [consent, setConsent] = useState<Consent | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);

  // Lê a escolha anterior só no navegador (evita diferença entre servidor e cliente)
  useEffect(() => {
    setConsent(readConsent());
    setReady(true);
  }, []);

  const save = useCallback((choices: Record<string, boolean>) => {
    const only: Record<string, boolean> = {};
    for (const id of optionalIds) only[id] = !!choices[id];
    const c: Consent = { version: CONSENT_VERSION, timestamp: Date.now(), choices: only };
    writeConsent(c);
    setConsent(c);
    setPanelOpen(false);
  }, []);

  const acceptAll = useCallback(() => save(Object.fromEntries(optionalIds.map((id) => [id, true]))), [save]);
  const rejectAll = useCallback(() => save(Object.fromEntries(optionalIds.map((id) => [id, false]))), [save]);

  const value = useMemo<Ctx>(
    () => ({
      ready,
      consent,
      allowed: (category) => !!consent?.choices[category],
      acceptAll,
      rejectAll,
      save,
      panelOpen,
      openPreferences: () => setPanelOpen(true),
      closePreferences: () => setPanelOpen(false),
    }),
    [ready, consent, acceptAll, rejectAll, save, panelOpen]
  );

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
}
