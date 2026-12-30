import { unstable_cache } from "next/cache";
import { FIRST_PAGE_SIZE, guestSeed, parseGuestFilters } from "@/lib/guestCatalog";
import { browseProducts, countProducts, type BrowseCursor, type CatalogItem } from "@/lib/services/products";
import { createServiceClient } from "@/lib/supabase/service";

// Past this the page goes out without products and the browser loads them, as it did before.
const TIME_LIMIT_MS = 3000;

export type CatalogFirstPage = { items: CatalogItem[]; cursor: BrowseCursor | null; count: number | null };

const everything = () => parseGuestFilters(new URLSearchParams());

// Failures throw, so only good answers are cached. The seed is part of the key: a new day never gets yesterday's order.
const cachedItems = unstable_cache(
  (seed: string) => browseProducts(everything(), { sort: "relevance", seed, limit: FIRST_PAGE_SIZE }, createServiceClient()),
  ["guest-first-page"],
  { revalidate: 3600 }
);
const cachedCount = unstable_cache(
  () => countProducts(everything(), undefined, createServiceClient()),
  ["guest-count"],
  { revalidate: 3600 }
);

async function load(): Promise<CatalogFirstPage> {
  const page = await cachedItems(guestSeed());
  const count = await cachedCount().catch(() => null);
  return { items: page.items, cursor: page.nextCursor, count };
}

export async function loadGuestFirstPage(): Promise<CatalogFirstPage | null> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeUp = new Promise<null>((resolve) => {
    timer = setTimeout(() => resolve(null), TIME_LIMIT_MS);
  });
  try {
    return await Promise.race([load(), timeUp]);
  } catch (err) {
    const { code, message } = (err ?? {}) as { code?: string; message?: string };
    console.error("[katalog] first page failed", code ?? "", message ?? err);
    return null;
  } finally {
    clearTimeout(timer);
  }
}
