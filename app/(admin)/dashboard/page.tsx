import { LayoutDashboard, Package, ShoppingCart, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { products } from "@/data/products";

const stats = [
  { label: "إجمالي المنتجات", value: products.length, icon: Package },
  { label: "الطلبات اليوم", value: 24, icon: ShoppingCart },
  { label: "العملاء", value: 156, icon: Users },
  { label: "الإيرادات (ر.س)", value: "48,500", icon: LayoutDashboard },
];

const recentOrders = [
  { id: "#1042", customer: "أحمد محمد", total: "5,498 ر.س", status: "مكتمل" },
  { id: "#1041", customer: "سارة علي", total: "899 ر.س", status: "قيد الشحن" },
  { id: "#1040", customer: "خالد عمر", total: "8,999 ر.س", status: "مكتمل" },
  { id: "#1039", customer: "نورة حسن", total: "549 ر.س", status: "جديد" },
];

const statusColors: Record<string, string> = {
  مكتمل: "text-emerald-400",
  "قيد الشحن": "text-amber-400",
  جديد: "text-sky-400",
};

export default function AdminDashboardPage() {

  
  return (
    <div>
      <h1 className="text-2xl font-bold">نظرة عامة</h1>
      <p className="mt-1 text-slate-400">إحصائيات المتجر — بيانات تجريبية للعرض</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <Card key={label} className="border-slate-800 bg-slate-900 text-slate-100">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">
                {label}
              </CardTitle>
              <Icon className="size-4 text-violet-400" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-10">
        <h2 className="mb-4 text-lg font-semibold">آخر الطلبات</h2>
        <div className="overflow-hidden rounded-xl border border-slate-800">
          <table className="w-full text-sm">
            <thead className="bg-slate-900 text-slate-400">
              <tr>
                <th className="px-4 py-3 text-right font-medium">رقم الطلب</th>
                <th className="px-4 py-3 text-right font-medium">العميل</th>
                <th className="px-4 py-3 text-right font-medium">المبلغ</th>
                <th className="px-4 py-3 text-right font-medium">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-900/50">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-800/50">
                  <td className="px-4 py-3 font-mono">{order.id}</td>
                  <td className="px-4 py-3">{order.customer}</td>
                  <td className="px-4 py-3">{order.total}</td>
                  <td className={`px-4 py-3 font-medium ${statusColors[order.status] ?? ""}`}>
                    {order.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="mb-4 text-lg font-semibold">المنتجات ({products.length})</h2>
        <div className="overflow-hidden rounded-xl border border-slate-800">
          <table className="w-full text-sm">
            <thead className="bg-slate-900 text-slate-400">
              <tr>
                <th className="px-4 py-3 text-right font-medium">المنتج</th>
                <th className="px-4 py-3 text-right font-medium">الفئة</th>
                <th className="px-4 py-3 text-right font-medium">السعر</th>
                <th className="px-4 py-3 text-right font-medium">المخزون</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-900/50">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-slate-800/50">
                  <td className="px-4 py-3">
                    <span className="ml-2">{p.image}</span>
                    {p.name}
                  </td>
                  <td className="px-4 py-3 text-slate-400">{p.category}</td>
                  <td className="px-4 py-3">{p.price.toLocaleString("ar-SA")} ر.س</td>
                  <td className="px-4 py-3">
                    {p.inStock ? (
                      <span className="text-emerald-400">متوفر</span>
                    ) : (
                      <span className="text-red-400">نفذ</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
