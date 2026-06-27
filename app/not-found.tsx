import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-6xl font-bold text-primary">404</p>
      <h1 className="text-2xl font-semibold">الصفحة غير موجودة</h1>
      <p className="max-w-sm text-muted-foreground">
        المنتج أو الصفحة التي تبحث عنها غير موجودة.
      </p>
      <Button asChild>
        <Link href="/">العودة للمتجر</Link>
      </Button>
    </div>
  );
}
