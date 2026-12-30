export interface AdSize {
  width: number;
  height: number;
}

export const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "";

export const AD_SLOTS = {
  grid: process.env.NEXT_PUBLIC_ADSENSE_SLOT_GRID ?? "",
  detail: process.env.NEXT_PUBLIC_ADSENSE_SLOT_DETAIL ?? "",
};

// Vercel previews are production builds, so NODE_ENV alone would give them real ads.
export const AD_TEST = process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_VERCEL_ENV === "preview";

// A blocked or failed script never reports a status, so an empty slot gives up after this long.
export const AD_TIMEOUT_MS = 6000;

export const ROWS_BETWEEN_ADS = 3;

const BANNER: AdSize = { width: 320, height: 100 };

export function gridAdSize(wide: boolean): AdSize {
  return wide ? { width: 728, height: 90 } : BANNER;
}

// On a phone the detail is full screen, so a 250px tall ad would take most of the view.
export function detailAdSize(phone: boolean): AdSize {
  return phone ? BANNER : { width: 300, height: 250 };
}

interface AdViewer {
  guest: boolean;
  isPremium: boolean | null;
}

// Premium is null while unknown; a signed-in user's ads wait for a definite "not Premium".
export function shouldShowAds(
  { guest, isPremium }: AdViewer,
  ids: string[] = [ADSENSE_CLIENT, AD_SLOTS.grid, AD_SLOTS.detail]
): boolean {
  return ids.every(Boolean) && (guest || isPremium === false);
}

export type GridEntry<T> = { kind: "item"; item: T } | { kind: "ad"; index: number };

// An ad row follows every few complete rows, so it never splits a row of cards.
export function withAdRows<T>(items: T[], columns: number, enabled: boolean): GridEntry<T>[] {
  const every = columns * ROWS_BETWEEN_ADS;
  const entries: GridEntry<T>[] = [];
  items.forEach((item, i) => {
    entries.push({ kind: "item", item });
    if (enabled && (i + 1) % every === 0) entries.push({ kind: "ad", index: (i + 1) / every - 1 });
  });
  return entries;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}
