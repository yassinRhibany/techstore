import Link from "next/link";
import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatPrice, type Product } from "@/data/products";
import { AddToCartButton } from "./add-to-cart-button";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="flex h-full flex-col transition hover:ring-primary/30">
      <CardHeader>
        <div className="mb-3 flex h-24 items-center justify-center rounded-lg bg-muted text-5xl">
          {product.image}
        </div>
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-base leading-snug">{product.name}</CardTitle>
          {!product.inStock && (
            <Badge variant="destructive" className="shrink-0">
              نفذ
            </Badge>
          )}
        </div>
        <CardDescription className="line-clamp-2">
          {product.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="mt-auto">
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-primary">
            {formatPrice(product.price)}
          </span>
          <span className="flex items-center gap-1 text-sm text-muted-foreground">
            <Star className="size-3.5 fill-amber-400 text-amber-400" />
            {product.rating}
          </span>
        </div>
      </CardContent>

      <CardFooter className="gap-2">
        <Button asChild variant="outline" size="sm" className="flex-1">
          <Link href={`/products/${product.id}`}>التفاصيل</Link>
        </Button>
        <AddToCartButton productId={product.id} disabled={!product.inStock} />
      </CardFooter>
    </Card>
  );
}
