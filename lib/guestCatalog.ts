import type { BrowseCursor, BrowseFilters, BrowseSort } from "@/lib/services/products";
import { GUEST_STORE_IDS } from "@/lib/guestStores";

const SORTS: BrowseSort[] = ["relevance", "price_asc", "price_desc", "name"];
export const GUEST_MAX_LIMIT = 24;
export const FIRST_PAGE_SIZE = 20;
const MAX_QUERY_LENGTH = 80;
const MAX_PRICE = 1_000_000;

// Prices refresh once a day, so a guest answer may be cached for an hour and served stale for a day.
export const GUEST_CACHE_CONTROL = "public, s-maxage=3600, stale-while-revalidate=86400";

export type GuestBrowseRequest = {
  filters: BrowseFilters;
  sort: BrowseSort;
  limit: number;
  after: BrowseCursor | null;
};

function price(value: string | null): number | null {
  if (value === null || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? Math.min(n, MAX_PRICE) : null;
}

// The store scope is always the fixed guest set, whatever the request says.
export function parseGuestFilters(params: URLSearchParams): BrowseFilters {
  const query = (params.get("q") ?? "").trim().slice(0, MAX_QUERY_LENGTH);
  return {
    query: query || undefined,
    storeIds: [...GUEST_STORE_IDS],
    priceMin: price(params.get("min")),
    priceMax: price(params.get("max")),
    dealsOnly: params.get("akcije") === "1",
  };
}

export function parseGuestBrowse(params: URLSearchParams): GuestBrowseRequest {
  const sort = params.get("sort") as BrowseSort;
  const limit = Math.trunc(Number(params.get("limit")));
  const num = params.get("num");
  const id = params.get("id");
  const after =
    num !== null && id !== null && Number.isFinite(Number(num))
      ? { num: Number(num), text: params.get("text") ?? "", id }
      : null;
  return {
    filters: parseGuestFilters(params),
    sort: SORTS.includes(sort) ? sort : "relevance",
    limit: limit > 0 ? Math.min(limit, GUEST_MAX_LIMIT) : GUEST_MAX_LIMIT,
    after,
  };
}

// The same query string from every guest, so the CDN can share one cached answer.
export function guestBrowseQuery(
  filters: BrowseFilters,
  options: { sort: BrowseSort; limit: number; after?: BrowseCursor | null }
): string {
  const params = new URLSearchParams();
  if (filters.query?.trim()) params.set("q", filters.query.trim().toLowerCase());
  if (filters.priceMin != null) params.set("min", String(filters.priceMin));
  if (filters.priceMax != null) params.set("max", String(filters.priceMax));
  if (filters.dealsOnly) params.set("akcije", "1");
  params.set("sort", options.sort);
  params.set("limit", String(options.limit));
  if (options.after) {
    params.set("num", String(options.after.num));
    params.set("text", options.after.text);
    params.set("id", options.after.id);
  }
  return params.toString();
}

// "Preporučeno" shuffles by seed; one seed per day keeps guest pages cacheable and stable while scrolling.
export function guestSeed(now: Date = new Date()): string {
  return `guest-${now.toISOString().slice(0, 10)}`;
}
