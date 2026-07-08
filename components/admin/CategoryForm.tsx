"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { createCategory } from "@/actions/category.actions"
import { Button } from "../ui/button"

// 1. بناء "حارس الأمن" (Zod Schema) للتحقق من صحة المدخلات
const categorySchema = z.object({
  name: z.string().min(2, { message: "اسم التصنيف يجب أن يكون حرفين على الأقل" }),
  slug: z.string()
    .min(2, { message: "الرابط يجب أن يكون حرفين على الأقل" })
    .regex(/^[a-z0-9-]+$/, { message: "الرابط يجب أن يحتوي على أحرف إنجليزية صغيرة وأرقام وشرطات فقط (-)" }),
})

// استخراج نوع البيانات تلقائياً من Zod لتوفير الدعم لـ TypeScript
type CategoryFormValues = z.infer<typeof categorySchema>

export default function CategoryForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error", text: string } | null>(null)

  // 2. تهيئة React Hook Form وربطه بـ Zod
  const { register, handleSubmit, formState: { errors }, reset } = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: { name: "", slug: "" },
  })

  // 3. دالة معالجة الإرسال
  async function onSubmit(data: CategoryFormValues) {
    setIsLoading(true)
    setMessage(null)

    try {
      // تحويل البيانات إلى FormData لأن الـ Server Action الخاص بنا يستقبلها هكذا
      const formData = new FormData()
      formData.append("name", data.name)
      formData.append("slug", data.slug)

      // استدعاء الـ Server Action الذي كتبناه مسبقاً
      const result = await createCategory(formData)

      if (result.success) {
        setMessage({ type: "success", text: "تم إضافة التصنيف بنجاح!" })
        reset() // تفريغ الحقول بعد النجاح
      } else {
        setMessage({ type: "error", text: result.error || "حدث خطأ غير معروف" })
      }
    } catch (error) {
      setMessage({ type: "error", text: "فشل الاتصال بالخادم" })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-md  p-6 rounded-lg bg-card text-card-foreground border-border ">
      {/* <h2 className="text-2xl font-bold mb-6 text-foreground">إضافة تصنيف جديد</h2> */}
      
      {/* رسالة النجاح أو الخطأ */}
      {message && (
        <div className={`p-3 mb-4 rounded ${message.type === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
          {message.text}
        </div>
      )}

      {/* نموذج الإدخال */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        
        {/* حقل اسم التصنيف */}
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-1">اسم التصنيف</label>
          <input
            {...register("name")}
            placeholder="مثال: لابتوبات، هواتف..."
            className={`w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.name ? "border-red-500" : "border-gray-300"}`}
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
        </div>

        {/* حقل الرابط (Slug) */}
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-1">الرابط اللطيف (Slug)</label>
          <input
            {...register("slug")}
            placeholder="مثال: laptops"
            className={`w-full p-2 border bg-background rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.slug ? "border-red-500" : "border-input"}`}
          />
          {errors.slug && <p className="text-red-500 text-sm mt-1">{errors.slug.message}</p>}
          <p className="text-gray-400 text-xs mt-1">يُستخدم في الرابط: yoursite.com/category/laptops</p>
        </div>

        {/* زر الإرسال */}
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full"
        >
          {isLoading ? "جاري الحفظ..." : "حفظ التصنيف"}
        </Button>
      </form>
    </div>
  )
}