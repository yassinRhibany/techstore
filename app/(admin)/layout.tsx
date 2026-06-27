import Link from "next/link";
import { LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-3">
            <LayoutDashboard className="size-5 text-violet-400" />
            <span className="font-bold">لوحة تحكم TECHSTORE</span>
          </div>
          <Button asChild size="sm" variant="outline" className="border-slate-700 bg-transparent text-slate-100 hover:bg-slate-800">
            <Link href="/">← العودة للمتجر</Link>
          </Button>
        </div>
      </header>

      <main className="flex-1 px-6 py-8">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </div>
  );
}
