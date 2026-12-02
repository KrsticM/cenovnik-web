import { useSearchParams } from "next/navigation";
import { useHistoryParam } from "@/hooks/useHistoryParam";
import { ADD_PARAM } from "@/lib/guestIntent";
import { withParam } from "@/lib/urlParam";
import type { CatalogItem } from "@/lib/services/products";

// hold: the required store picker comes first; the product opens once the markets are saved.
export function useProductDetailParam(loaded: CatalogItem[], { hold = false, signedIn = false } = {}) {
  const { value, open, close, restoreFocus } = useHistoryParam("proizvod");
  const addPending = useSearchParams().has(ADD_PARAM);
  const productId = hold ? null : value;
  const knownProduct = loaded.find((item) => item.product.id === productId)?.product ?? null;

  return {
    productId,
    knownProduct,
    // Back from sign-in with ?dodaj=1: the product shows with the user's prices and waits for one tap.
    justSigned: signedIn && productId !== null && addPending,
    open,
    close: () => {
      if (addPending) window.history.replaceState(null, "", withParam(window.location.href, ADD_PARAM, null));
      close();
    },
    restoreFocus,
  };
}
