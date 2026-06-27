import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Star } from "lucide-react";
import { AddToCartButton } from "@/components/shop/add-to-cart-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPrice, getProductById } from "@/data/products";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) notFound();

  return (
    <div className="px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <Button asChild variant="ghost" size="sm" className="mb-6">
          <Link href="/products">
            <ArrowRight className="size-4" />
            العودة للمنتجات
          </Link>
        </Button>

        <div className="grid gap-10 md:grid-cols-2">
          <div className="flex aspect-square items-center justify-center rounded-2xl bg-muted text-8xl md:text-9xl">
            {product.image}
          </div>

          <div className="flex flex-col">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">{product.category}</Badge>
              {!product.inStock && (
                <Badge variant="destructive">غير متوفر</Badge>
              )}
            </div>

            <h1 className="mt-4 text-3xl font-bold">{product.name}</h1>

            <div className="mt-2 flex items-center gap-2 text-muted-foreground">
              <Star className="size-4 fill-amber-400 text-amber-400" />
              <span>{product.rating} / 5</span>
            </div>

            <p className="mt-6 flex-1 leading-relaxed text-muted-foreground">
              {product.description}
            </p>

            <p className="mt-6 text-3xl font-bold text-primary">
              {formatPrice(product.price)}
            </p>

            <div className="mt-6">
              <AddToCartButton
                productId={product.id}
                disabled={!product.inStock}
                label="أضف للسلة"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
