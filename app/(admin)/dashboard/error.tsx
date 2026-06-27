// app/(admin)/dashboard/error.tsx
"use client";

import { useEffect } from "react";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void; // دالة مدمجة لإعادة محاولة رندر الصفحة دون عمل ريفريش كامل للموقع
}

export default function DashboardError({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // هنا في الشركات يتم إرسال تقرير بالخطأ لسيرفرات المراقبة مثل Sentry
    console.error("تم رصد خطأ كارثي في الداشبورد:", error);
  }, [error]);

  return (
    <div className="bg-red-50 border border-red-200 p-8 rounded-2xl max-w-xl mx-auto text-center my-10 shadow-sm">
      <div className="text-4xl mb-4">⚠️</div>
      <h2 className="text-xl font-black text-red-950 mb-2">
        عذراً، فشل تحميل بيانات الإحصائيات!
      </h2>
      <p className="text-red-750 text-sm mb-6 leading-relaxed">
        حدث خطأ غير متوقع أثناء الاتصال بسيرفر المبيعات. نرجو معذرتنا، تم عزل المشكلة وجاري العمل على حلها.
      </p>
      
      <div className="flex gap-4 justify-center">
        {/* عند الضغط على هذا الزر، سيحاول نكست جي اس إعادة تشغيل الصفحة بسلاسة */}
        <button
          onClick={() => reset()}
          className="bg-red-600 hover:bg-red-700 text-white font-bold px-5 py-2.5 rounded-xl text-sm transition shadow-sm"
        >
          إعادة المحاولة من جديد 🔄
        </button>
        <a
          href="/"
          className="bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold px-5 py-2.5 rounded-xl text-sm transition"
        >
          العودة للمتجر الرئيسي
        </a>
      </div>
    </div>
  );
}