import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { fetchProduct } from "@/lib/services/products";
import { ADD_PARAM, hasIntent, PRODUCT_PARAM } from "@/lib/guestIntent";
import { isUuid } from "@/lib/uuid";

// A guest signed in to do something; the picker says what happens once the markets are saved.
export function usePendingIntent(active: boolean): { pending: boolean; productName: string | null } {
  const params = useSearchParams();
  const id = params.get(PRODUCT_PARAM);
  const productId = active && params.has(ADD_PARAM) && id && isUuid(id) ? id : null;
  const [named, setNamed] = useState<{ id: string; name: string } | null>(null);

  useEffect(() => {
    if (!productId) return;
    let cancelled = false;
    fetchProduct(productId)
      .then((product) => !cancelled && product && setNamed({ id: productId, name: product.productName }))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [productId]);

  return { pending: active && hasIntent(params), productName: named?.id === productId ? named.name : null };
}
