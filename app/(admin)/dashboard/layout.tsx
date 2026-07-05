import { ReactNode } from "react";
import Link from "next/link";
import Navbar from "@/components/admin/Navbar";
import Sidebar from "@/components/admin/Sidebar";

// في Next.js، أي Layout يجب أن يستقبل children كـ Prop لكي يعرض محتوى الصفحات داخله
export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    // استخدام dir="rtl" لضمان دعم اللغة العربية والاتجاه من اليمين لليسار
    <div className=" min-h-screen bg-gray-50" dir="rtl">
      <Navbar/>
      <div className="flex">
      <Sidebar/>

      {/* المحتوى الرئيسي المتغير (حيث ستظهر صفحة إضافة التصنيف وغيرها) */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          {children}
        </div>
      </main>

    </div>
    </div>
  );
}