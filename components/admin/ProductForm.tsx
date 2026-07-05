"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { createProduct } from "@/actions/product.actions"

// 1. Zod Schema
const productSchema = z.object({
  name: z.string().min(2, { message: "الاسم مطلوب" }),
  slug: z.string().min(2, { message: "الرابط مطلوب" }).regex(/^[a-z0-9-]+$/, { message: "أحرف إنجليزية وشرطات فقط" }),
  description: z.string().min(10, { message: "الوصف يجب أن يكون 10 أحرف على الأقل" }),
  price: z.coerce.number().min(0.01, { message: "السعر يجب أن يكون أكبر من صفر" }),
  stock: z.coerce.number().int().min(0, { message: "الكمية لا يمكن أن تكون سالبة" }),
  categoryId: z.string().min(1, { message: "الرجاء اختيار تصنيف" }),
  images: z.string().min(5, { message: "الرجاء إدخال رابط صورة واحد على الأقل" }),
})

type ProductFormValues = z.infer<typeof productSchema>

// نستقبل التصنيفات كـ Props من الصفحة الأب (Server Component)
export default function ProductForm({ categories }: { categories: { id: string, name: string }[] }) {
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error", text: string } | null>(null)

  const { register, handleSubmit, formState: { errors }, reset } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: { name: "", slug: "", description: "", price: 0, stock: 0, categoryId: "", images: "" },
  })

  async function onSubmit(data: ProductFormValues) {
    setIsLoading(true)
    setMessage(null)

    try {
      // تحويل النص الذي يحتوي على الروابط إلى مصفوفة (Array)
      const imagesArray = data.images.split(",").map(url => url.trim()).filter(url => url !== "")

      const result = await createProduct({
        ...data,
        images: imagesArray,
      })

      if (result.success) {
        setMessage({ type: "success", text: "تم إضافة المنتج بنجاح!" })
        reset()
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
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md border border-gray-200 mt-10">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">إضافة منتج جديد</h2>
      
      {message && (
        <div className={`p-3 mb-4 rounded ${message.type === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">اسم المنتج</label>
          <input {...register("name")} className="w-full p-2 border rounded-md" placeholder="مثال: لابتوب ديل XPS" />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">الرابط اللطيف (Slug)</label>
          <input {...register("slug")} className="w-full p-2 border rounded-md" placeholder="dell-xps-15" />
          {errors.slug && <p className="text-red-500 text-sm mt-1">{errors.slug.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">التصنيف</label>
          <select {...register("categoryId")} className="w-full p-2 border rounded-md bg-white">
            <option value="">اختر التصنيف...</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
          {errors.categoryId && <p className="text-red-500 text-sm mt-1">{errors.categoryId.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">السعر ($)</label>
          <input type="number" step="0.01" {...register("price")} className="w-full p-2 border rounded-md" />
          {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">المخزون المتوفر</label>
          <input type="number" {...register("stock")} className="w-full p-2 border rounded-md" />
          {errors.stock && <p className="text-red-500 text-sm mt-1">{errors.stock.message}</p>}
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">الوصف</label>
          <textarea {...register("description")} rows={3} className="w-full p-2 border rounded-md" />
          {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>}
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">روابط الصور (افصل بينها بفاصلة , )</label>
          <input {...register("images")} className="w-full p-2 border rounded-md" placeholder="https://image1.jpg, https://image2.jpg" />
          {errors.images && <p className="text-red-500 text-sm mt-1">{errors.images.message}</p>}
        </div>

        <button type="submit" disabled={isLoading} className="md:col-span-2 mt-4 bg-blue-600 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50">
          {isLoading ? "جاري الحفظ..." : "حفظ المنتج"}
        </button>
      </form>
    </div>
  )
}