import type { Product } from "@/types/product";
import { guestBrowseQuery } from "@/lib/guestCatalog";
import { ServiceError } from "@/lib/services/serviceError";
import type { BrowseCursor, BrowseFilters, BrowseSort, CatalogItem, ProductOffer } from "@/lib/services/products";

export type GuestStore = { retailer: string; address: string | null };

async function getJson<T>(path: string, signal?: AbortSignal): Promise<T> {
  let response: Response;
  try {
    response = await fetch(path, { signal });
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") throw err;
    throw new ServiceError({ message: `fetch failed: ${(err as Error).message}` });
  }
  if (!response.ok) throw new ServiceError({ message: `${path} answered ${response.status}`, code: String(response.status) });
  return (await response.json()) as T;
}

// Same answers as the signed-in catalog, scoped by the server to the fixed guest stores.
export function browseGuestProducts(
  filters: BrowseFilters,
  options: { sort: BrowseSort; limit: number; after?: BrowseCursor | null; signal?: AbortSignal }
): Promise<{ items: CatalogItem[]; nextCursor: BrowseCursor | null }> {
  return getJson(`/api/katalog?${guestBrowseQuery(filters, options)}`, options.signal);
}

export async function countGuestProducts(filters: BrowseFilters, signal?: AbortSignal): Promise<number> {
  const query = guestBrowseQuery(filters, { sort: "relevance", limit: 1 });
  const { count } = await getJson<{ count: number }>(`/api/katalog/broj?${query}`, signal);
  return count;
}

export function fetchGuestProduct(productId: string): Promise<{ product: Product; offers: ProductOffer[] }> {
  return getJson(`/api/katalog/proizvod/${encodeURIComponent(productId)}`);
}

export async function fetchGuestStores(): Promise<GuestStore[]> {
  const { stores } = await getJson<{ stores: GuestStore[] }>("/api/katalog/prodavnice");
  return stores;
}
