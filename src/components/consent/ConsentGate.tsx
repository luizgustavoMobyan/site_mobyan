"use client";
import { useConsent } from "./ConsentProvider";

// Só mostra o conteúdo se o visitante autorizou a categoria.
// Exemplo: <ConsentGate category="marketing"><MeuPixel /></ConsentGate>
export function ConsentGate({ category, children }: { category: string; children: React.ReactNode }) {
  const { ready, allowed } = useConsent();
  return ready && allowed(category) ? <>{children}</> : null;
}
