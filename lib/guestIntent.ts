import { MY_MARKETS_PARAM } from "@/components/MyMarketsDialog/myMarkets";

// What a guest tried to do; it rides through sign-in in `next` and resumes afterwards.
export type SignInReason = "dodaj" | "lista" | "marketi";

export const PRODUCT_PARAM = "proizvod";
export const ADD_PARAM = "dodaj";
export const LIST_PARAM = "lista";

export const PROMPT_TITLES: Record<SignInReason, string> = {
  dodaj: "Prijavi se da dodaš u listu za kupovinu",
  lista: "Prijavi se da vidiš svoju listu za kupovinu",
  marketi: "Prijavi se da izabereš svoje markete",
};

const INTENT_PARAMS = [ADD_PARAM, LIST_PARAM, MY_MARKETS_PARAM];

// Path + query of `href` with the guest's intent added, for `next`; the page and its search stay.
export function intentNext(href: string, reason: SignInReason, productId?: string): string {
  const url = new URL(href);
  for (const name of INTENT_PARAMS) url.searchParams.delete(name);
  if (reason === "dodaj" && productId) {
    url.searchParams.set(PRODUCT_PARAM, productId);
    url.searchParams.set(ADD_PARAM, "1");
  } else if (reason === "lista") {
    url.searchParams.set(LIST_PARAM, "1");
  } else if (reason === "marketi") {
    url.searchParams.set(MY_MARKETS_PARAM, "1");
  }
  return url.pathname + url.search;
}

export function signInHref(next: string, reason: SignInReason, step?: "email"): string {
  const params = new URLSearchParams({ next, razlog: reason });
  if (step) params.set("korak", step);
  return `/prijava?${params.toString()}`;
}

export function parseReason(value: string | null): SignInReason | null {
  return value === "dodaj" || value === "lista" || value === "marketi" ? value : null;
}

// Where "Nazad na proizvode" goes: the page the guest came from, without the pending action.
export function withoutIntent(next: string): string {
  const url = new URL(next, "http://localhost");
  for (const name of [...INTENT_PARAMS, PRODUCT_PARAM]) url.searchParams.delete(name);
  return url.pathname + url.search;
}

export function hasIntent(params: URLSearchParams): boolean {
  return INTENT_PARAMS.some((name) => params.has(name));
}
