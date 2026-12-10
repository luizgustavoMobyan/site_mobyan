"use client";
import Script from "next/script";
import { useEffect } from "react";
import { useConsent } from "./ConsentProvider";

// Exemplo de ferramenta que só carrega com autorização: Google Analytics 4.
// Para ativar, defina NEXT_PUBLIC_GA_ID no .env.local (ex.: G-XXXXXXXXXX). Sem o ID, não faz nada.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export function Analytics() {
  const { ready, allowed } = useConsent();
  const on = ready && allowed("analytics");

  // Se o visitante retirar a autorização, desliga a coleta (vale por completo após recarregar a página)
  useEffect(() => {
    if (!GA_ID) return;
    (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = !on;
  }, [on]);

  if (!GA_ID || !on) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
