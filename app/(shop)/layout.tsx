import Link from "next/link";
import { CartProvider } from "@/lib/cart-context";
import { CartBadge } from "@/components/shop/cart-badge";
import { Button } from "@/components/ui/button";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col">
        <header className="sticky top-0 z-50 border-b border-border bg-background/90 px-6 py-4 backdrop-blur-lg">
          <div className="mx-auto flex max-w-6xl items-center justify-between">
            <div className="flex items-center gap-8">
              <Link
                href="/"
                className="text-xl font-black tracking-tight text-primary"
              >
                TECH<span className="text-foreground">STORE</span>
              </Link>
              <nav className="hidden items-center gap-1 md:flex">
                <Link
                  href="/"
                  className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground"
                >
                  الرئيسية
                </Link>
                <Link
                  href="/products"
                  className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground"
                >
                  المنتجات
                </Link>
              </nav>
            </div>

            <div className="flex items-center gap-3">
              <CartBadge />
              <Button asChild size="sm" variant="outline">
                <Link href="/dashboard">لوحة التحكم</Link>
              </Button>
            </div>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-border bg-muted/30 px-6 py-8 text-center text-sm text-muted-foreground">
          <p>مشروع تجريبي لعرض مهارات تطوير المتاجر الإلكترونية © {new Date().getFullYear()}</p>
        </footer>
      </div>
    </CartProvider>
  );
}
