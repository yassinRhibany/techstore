"use client";

import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";

export function AddToCartButton({
  productId,
  disabled,
  label = "أضف",
}: {
  productId: string;
  disabled?: boolean;
  label?: string;
}) {
  const { addItem } = useCart();

  return (
    <Button
      size="sm"
      disabled={disabled}
      onClick={() => addItem(productId)}
      className="flex-1"
    >
      <ShoppingCart />
      {label}
    </Button>
  );
}
