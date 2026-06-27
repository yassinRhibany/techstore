"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";

export function CartBadge() {
  const { count } = useCart();

  return (
    <Link
      href="/products"
      className="relative rounded-full bg-muted p-2.5 transition hover:bg-muted/80"
      aria-label={`السلة — ${count} منتج`}
    >
      <ShoppingBag className="size-5 text-foreground" />
      {count > 0 && (
        <span className="absolute -top-1 -left-1 flex size-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
          {count > 9 ? "9+" : count}
        </span>
      )}
    </Link>
  );
}
