import { useShoppingList } from "@/contexts/ShoppingListContext";
import { useGuestAccess } from "@/components/GuestAccess/GuestAccessProvider";
import type { Product } from "@/types/product";

// Quantity of one product on the active list, plus +/−/remove. Changes show immediately;
// the context saves them in order and surfaces errors. A guest is asked to sign in instead.
export function useProductListControl(product: Product, price?: number) {
  const { getItemByProductId, setQuantity, removeItem } = useShoppingList();
  const { guest, askToSignIn } = useGuestAccess();
  const quantity = getItemByProductId(product.id)?.quantity ?? 0;

  const increment = () => {
    if (guest) {
      askToSignIn("dodaj", { product });
      return;
    }
    setQuantity(product.id, quantity + 1, {
      productName: product.productName,
      primaryBarcode: product.barcodes[0] ?? null,
      hasImage: product.hasImage,
      price: price ?? null,
    });
  };

  return {
    quantity,
    increment,
    decrement: () => setQuantity(product.id, quantity - 1),
    remove: () => removeItem(product.id),
  };
}
