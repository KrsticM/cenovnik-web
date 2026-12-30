import { useGuestAccess } from "@/components/GuestAccess/GuestAccessProvider";
import { browseProducts, countProducts, type BrowseCursor, type BrowseFilters, type BrowseSort, type CatalogItem } from "@/lib/services/products";
import { browseGuestProducts, countGuestProducts } from "@/lib/services/guestCatalog";

type BrowseOptions = { sort: BrowseSort; seed: string; limit: number; after?: BrowseCursor | null; signal?: AbortSignal };

export type CatalogSource = {
  browse: (filters: BrowseFilters, options: BrowseOptions) => Promise<{ items: CatalogItem[]; nextCursor: BrowseCursor | null }>;
  count: (filters: BrowseFilters, signal?: AbortSignal) => Promise<number>;
};

const memberCatalog: CatalogSource = {
  browse: (filters, options) => browseProducts(filters, options),
  count: (filters, signal) => countProducts(filters, signal),
};

// Guests go through /api/katalog, which fixes the store scope and the shuffle seed on the server.
const guestCatalog: CatalogSource = {
  browse: (filters, options) => browseGuestProducts(filters, options),
  count: countGuestProducts,
};

export function useCatalogSource(): CatalogSource {
  return useGuestAccess().guest ? guestCatalog : memberCatalog;
}
