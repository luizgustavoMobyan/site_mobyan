import { NextResponse } from "next/server";

// Campos obrigatórios de cada formulário (os nomes devem bater com os usados nas páginas)
const REQUIRED: Record<string, string[]> = {
  contato: ["nome", "email", "telefone", "mensagem"],
  parceria: ["nome", "email", "telefone", "parceria"],
  indicacao: ["seu_nome", "seu_email", "seu_telefone", "nome_indicado", "contato_indicado"],
  titular: ["nome", "email", "cpf", "tipo_solicitacao", "descricao"],
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: { form?: string; values?: Record<string, unknown>; consent?: boolean; website?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  function cpfValido(raw: string) {
  const d = raw.replace(/\D/g, "");
  if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false;
  const calc = (len: number) => {
    let s = 0;
    for (let i = 0; i < len; i++) s += Number(d[i]) * (len + 1 - i);
    const r = (s * 10) % 11;
    return r === 10 ? 0 : r;
  };
  return calc(9) === Number(d[9]) && calc(10) === Number(d[10]);
}

  // Robôs preenchem o campo isca: responde "ok" e descarta
  if (body.website) return NextResponse.json({ ok: true });

  const form = body.form ?? "";
  const required = REQUIRED[form];
  if (!required || body.consent !== true || typeof body.values !== "object" || body.values === null) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // Limpa e limita o tamanho de cada valor
  const clean: Record<string, string> = {};
  for (const [k, v] of Object.entries(body.values)) {
    if (typeof v === "string") clean[k.slice(0, 60)] = v.trim().slice(0, 2000);
  }

  for (const name of required) {
    if (!clean[name]) return NextResponse.json({ ok: false, error: `Campo ${name} obrigatório` }, { status: 422 });
  }
  for (const name of ["email", "seu_email"]) {
    if (clean[name] && !EMAIL.test(clean[name])) {
      return NextResponse.json({ ok: false, error: "E-mail inválido" }, { status: 422 });
    }
  }

    if (clean.cpf && !cpfValido(clean.cpf)) {
    return NextResponse.json({ ok: false, error: "CPF inválido" }, { status: 422 });
  }

  // Encaminha para a planilha (Apps Script), CRM ou outro destino
  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) {
    if (process.env.NODE_ENV === "production") {
      // Sem destino configurado, avisa em vez de perder o contato em silêncio
      return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
    }
    console.log("[contato] (modo de desenvolvimento)", { form, ...clean });
    return NextResponse.json({ ok: true });
  }

  try {
    const secret = process.env.CONTACT_WEBHOOK_SECRET;
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // Os campos do visitante vão primeiro: assim não conseguem sobrescrever os de controle
      body: JSON.stringify({
        ...clean,
        form,
        receivedAt: new Date().toISOString(),
        ...(secret ? { secret } : {}),
      }),
      redirect: "follow",
      signal: AbortSignal.timeout(10_000),
    });

    // O Apps Script sempre responde 200, mesmo com erro: confere o "ok" do corpo da resposta
    const json = await res.json().catch(() => null);
    if (!res.ok || (json && json.ok === false)) throw new Error("webhook");

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
