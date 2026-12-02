import { useEffect, useMemo, useState } from "react";
import { useFavouriteStores } from "@/contexts/ShoppingListContext";
import { useGuestAccess } from "@/components/GuestAccess/GuestAccessProvider";
import { fetchGuestProduct } from "@/lib/services/guestCatalog";
import { ServiceError } from "@/lib/services/serviceError";
import { fetchProduct, fetchProductOffers, type ProductOffer } from "@/lib/services/products";
import { isUuid } from "@/lib/uuid";
import type { Product } from "@/types/product";
import { groupOffers, type OfferGroup } from "../components/detail/groupOffers";

export type ProductOffersState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "no-stores" }
  | { status: "stores-failed" }
  | { status: "ready"; groups: OfferGroup[]; cheapestPrice: number | null };

type DetailData = {
  key: string;
  product: Product | null;
  offers: ProductOffer[];
  error: string | null;
};

const EMPTY: DetailData = { key: "", product: null, offers: [], error: null };
const NOT_FOUND = "Proizvod nije pronađen.";
const UNAVAILABLE = "Detalji proizvoda trenutno nisu dostupni.";
const NO_OFFERS = { offers: {} as Record<string, ProductOffer[]> };

export function useProductDetail(productId: string | null, known: Product | null) {
  const { guest } = useGuestAccess();
  const favourites = useFavouriteStores();
  // Guests have no stores of their own; the server prices them in the fixed guest set.
  const storeIds = guest ? [] : favourites.storeIds;
  const storesReady = guest || favourites.ready;
  const storesFailed = !guest && favourites.failed;
  const storeKey = guest ? "guest" : storeIds.join(",");
  const validId = productId !== null && isUuid(productId);
  const requestKey = productId ? `${productId}|${storeKey}` : "";
  const [data, setData] = useState<DetailData>(EMPTY);

  useEffect(() => {
    if (!productId || !validId || !storesReady) return;
    let cancelled = false;
    const scopedStoreIds = storeKey && !guest ? storeKey.split(",") : [];

    (async () => {
      try {
        if (guest) {
          const found = await fetchGuestProduct(productId);
          if (!cancelled) setData({ key: requestKey, product: found.product, offers: found.offers, error: null });
          return;
        }
        const [product, priced] = await Promise.all([
          known?.id === productId ? known : fetchProduct(productId),
          scopedStoreIds.length > 0 ? fetchProductOffers([productId], scopedStoreIds) : NO_OFFERS,
        ]);
        if (cancelled) return;
        setData({
          key: requestKey,
          product,
          offers: priced.offers[productId] ?? [],
          error: product ? null : NOT_FOUND,
        });
      } catch (err) {
        const notFound = err instanceof ServiceError && err.code === "404";
        if (!notFound) console.error("[useProductDetail] Failed to load product:", err);
        if (!cancelled) setData({ ...EMPTY, key: requestKey, error: notFound ? NOT_FOUND : UNAVAILABLE });
      }
    })();

    return () => {
      cancelled = true;
    };
    // `known` only seeds the request; a new object for the same product must not refetch.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId, validId, storeKey, storesReady, requestKey, guest]);

  const product = known?.id === productId ? known : data.key === requestKey ? data.product : null;

  const offers = useMemo<ProductOffersState>(() => {
    if (productId !== null && !validId) return { status: "error", message: NOT_FOUND };
    if (!storesReady || data.key !== requestKey) return { status: "loading" };
    if (data.error) return { status: "error", message: data.error };
    if (storesFailed) return { status: "stores-failed" };
    if (storeKey === "") return { status: "no-stores" };

    const groups = groupOffers(data.offers);
    return {
      status: "ready",
      groups,
      cheapestPrice: groups[0]?.price ?? null,
    };
  }, [productId, validId, storesReady, storesFailed, storeKey, requestKey, data]);

  return { product, offers, favouriteCount: storeIds.length };
}
