// Configuração e armazenamento do consentimento de cookies.
//
// Deixe aqui só as categorias que o site REALMENTE usa. Se não houver ferramenta de marketing,
// apague a categoria "marketing". Ao mudar as categorias, aumente CONSENT_VERSION: quem já respondeu
// verá o aviso de novo.

export const CONSENT_VERSION = 1;
export const CONSENT_MAX_AGE_DAYS = 365; // depois disso, o aviso volta a aparecer

const STORAGE_KEY = "cookie-consent";

export type Category = {
  id: string;
  title: string;
  text: string;
  locked?: boolean; // true = sempre ativa, o visitante não pode desligar
};

export const categories: Category[] = [
  {
    id: "necessary",
    title: "Cookies necessários",
    text: "Garantem o funcionamento do site e a segurança da navegação. Não podem ser desativados.",
    locked: true,
  },
  {
    id: "preferences",
    title: "Cookies de preferências",
    text: "Lembram escolhas feitas por você para personalizar a experiência de navegação.",
  },
  {
    id: "analytics",
    title: "Cookies de análise",
    text: "Mostram como o site é usado, para que possamos medir o desempenho e melhorar o conteúdo.",
  },
//  {
//    id: "marketing",
//    title: "Cookies de marketing",
//    text: "Permitem mostrar conteúdos e anúncios mais relevantes e medir o resultado das campanhas.",
//  },
];

export type Consent = {
  version: number;
  timestamp: number;
  choices: Record<string, boolean>; // só as categorias opcionais
};

export const optionalIds = categories.filter((c) => !c.locked).map((c) => c.id);

export function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const c = JSON.parse(raw) as Consent;
    if (c.version !== CONSENT_VERSION) return null;
    if (Date.now() - c.timestamp > CONSENT_MAX_AGE_DAYS * 86_400_000) return null;
    return c;
  } catch {
    return null; // navegação privada ou armazenamento bloqueado
  }
}

export function writeConsent(c: Consent) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(c));
  } catch {
    /* sem armazenamento: o aviso reaparece na próxima visita */
  }
}
