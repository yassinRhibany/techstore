import Link from "next/link";
import { ArrowLeft, Package, Shield, Truck } from "lucide-react";
import { ProductCard } from "@/components/shop/product-card";
import { Button } from "@/components/ui/button";
import { getFeaturedProducts, products } from "@/data/products";

const features = [
  { icon: Truck, title: "شحن سريع", desc: "توصيل خلال 1–3 أيام عمل" },
  { icon: Shield, title: "ضمان أصلي", desc: "منتجات أصلية 100%" },
  { icon: Package, title: "إرجاع مجاني", desc: "خلال 14 يوم من الشراء" },
];

export default function ShopHomePage() {
  const featured = getFeaturedProducts();

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-16 md:py-24">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-bl from-primary/10 via-transparent to-violet-500/5" />
        <div className="mx-auto max-w-6xl text-center">
          <p className="mb-4 text-sm font-medium text-primary">
            متجر إلكتروني تجريبي — مشروع عرض
          </p>
          <h1 className="text-4xl font-black leading-tight tracking-tight md:text-6xl">
            أحدث التقنيات
            <br />
            <span className="bg-gradient-to-l from-primary to-violet-400 bg-clip-text text-transparent">
              بأفضل الأسعار
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-lg">
            متجر إلكتروني كامل مبني بـ Next.js — واجهة متجر، صفحات منتجات، سلة
            تسوق، ولوحة إدارة.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/products">تصفح {products.length} منتج</Link>
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-border bg-muted/20 px-6 py-12">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-4 rounded-xl p-4">
              <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
                <Icon className="size-5" />
              </div>
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold md:text-3xl">منتجات مميزة</h2>
              <p className="mt-1 text-muted-foreground">الأكثر طلباً هذا الشهر</p>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link href="/products">
                عرض الكل
                <ArrowLeft className="size-4" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
