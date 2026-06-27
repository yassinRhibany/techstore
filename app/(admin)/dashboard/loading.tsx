// app/(admin)/dashboard/loading.tsx
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function AdminDashboardLoading() {
  return (
    <div className="animate-pulse">
      {/* 1. هيكل العنوان الرئيسي والوصفي */}
      <div className="h-8 w-32 rounded-lg bg-slate-800"></div>
      <div className="mt-2 h-4 w-56 rounded-lg bg-slate-800"></div>

      {/* 2. هيكل كروت الإحصائيات الأربعة (Grid) */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <Card key={idx} className="border-slate-800 bg-slate-900">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div className="h-4 w-24 rounded bg-slate-800"></div>
              <div className="size-4 rounded-full bg-slate-800"></div>
            </CardHeader>
            <CardContent>
              <div className="h-8 w-16 rounded bg-slate-800"></div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 3. هيكل جدول آخر الطلبات */}
      <div className="mt-10">
        <div className="mb-4 h-6 w-28 rounded-lg bg-slate-800"></div>
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/30">
          {/* رأس الجدول */}
          <div className="h-10 bg-slate-900"></div>
          {/* أسطر تحميل محاكية */}
          <div className="divide-y divide-slate-800 p-4 space-y-4">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="flex justify-between pt-2">
                <div className="h-4 w-12 rounded bg-slate-800"></div>
                <div className="h-4 w-24 rounded bg-slate-800"></div>
                <div className="h-4 w-16 rounded bg-slate-800"></div>
                <div className="h-4 w-14 rounded bg-slate-800"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. هيكل جدول قائمة المنتجات */}
      <div className="mt-10">
        <div className="mb-4 h-6 w-36 rounded-lg bg-slate-800"></div>
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/30">
          {/* رأس الجدول */}
          <div className="h-10 bg-slate-900"></div>
          {/* أسطر تحميل محاكية */}
          <div className="divide-y divide-slate-800 p-4 space-y-4">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="flex justify-between pt-2">
                <div className="h-4 w-40 rounded bg-slate-800"></div>
                <div className="h-4 w-16 rounded bg-slate-800"></div>
                <div className="h-4 w-16 rounded bg-slate-800"></div>
                <div className="h-4 w-12 rounded bg-slate-800"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}