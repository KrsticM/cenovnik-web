import { useEffect, useRef } from "react";
import type { Product } from "@/types/product";
import { Button } from "@/components/ui/button";
import { WideQuantityStepper } from "@/components/QuantityStepper/WideQuantityStepper";
import { useProductListControl } from "../../hooks/useProductListControl";
import { JustSignedNote } from "./JustSignedNote";

interface DetailAddControlProps {
  product: Product;
  price?: number;
  // Back from sign-in to add this product: nothing is added for them, so the button takes focus and one tap adds it.
  justSigned?: boolean;
}

export function DetailAddControl({ product, price, justSigned = false }: DetailAddControlProps) {
  const { quantity, increment, decrement } = useProductListControl(product, price);
  const addRef = useRef<HTMLButtonElement>(null);
  const focusAdd = justSigned && quantity === 0;

  useEffect(() => {
    if (!focusAdd) return;
    // After the dialog's own open focus, which runs on the same frame.
    const frame = requestAnimationFrame(() => addRef.current?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(frame);
  }, [focusAdd]);

  if (quantity === 0) {
    return (
      <>
        {focusAdd && <JustSignedNote />}
        <div className={focusAdd ? "mt-3" : "mt-5"}>
          <Button ref={addRef} variant="sage" size="pill-xl" onClick={increment} className="w-full">
            Dodaj u listu
          </Button>
        </div>
      </>
    );
  }

  return (
    <div className="mt-5">
      <WideQuantityStepper label={`${quantity} na listi`} onIncrement={increment} onDecrement={decrement} />
    </div>
  );
}
