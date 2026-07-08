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
    // استخدام bg-card و text-card-foreground للخلفية والنصوص
    <div className="max-w-2xl mx-auto p-6 bg-card text-card-foreground rounded-lg shadow-sm border border-border mt-10">
      <h2 className="text-2xl font-bold mb-6 text-foreground">إضافة منتج جديد</h2>
      
      {/* تحديث ألوان رسائل النجاح والخطأ لتتناسب مع الدارك مود */}
      {message && (
        <div className={`p-3 mb-4 rounded-md text-sm font-medium ${message.type === "success" ? "bg-green-500/15 text-green-600 dark:text-green-400" : "bg-destructive/15 text-destructive"}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-foreground mb-1">اسم المنتج</label>
          <input 
            {...register("name")} 
            className="w-full p-2 border border-input bg-background rounded-md focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" 
            placeholder="مثال: لابتوب ديل XPS" 
          />
          {errors.name && <p className="text-destructive text-sm mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1">الرابط اللطيف (Slug)</label>
          <input 
            {...register("slug")} 
            className="w-full p-2 border border-input bg-background rounded-md focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" 
            placeholder="dell-xps-15" 
          />
          {errors.slug && <p className="text-destructive text-sm mt-1">{errors.slug.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1">التصنيف</label>
          <select 
            {...register("categoryId")} 
            className="w-full p-2 border border-input bg-background rounded-md focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <option value="">اختر التصنيف...</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
          {errors.categoryId && <p className="text-destructive text-sm mt-1">{errors.categoryId.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1">السعر ($)</label>
          <input 
            type="number" 
            step="0.01" 
            {...register("price")} 
            className="w-full p-2 border border-input bg-background rounded-md focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" 
          />
          {errors.price && <p className="text-destructive text-sm mt-1">{errors.price.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1">المخزون المتوفر</label>
          <input 
            type="number" 
            {...register("stock")} 
            className="w-full p-2 border border-input bg-background rounded-md focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" 
          />
          {errors.stock && <p className="text-destructive text-sm mt-1">{errors.stock.message}</p>}
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-foreground mb-1">الوصف</label>
          <textarea 
            {...register("description")} 
            rows={3} 
            className="w-full p-2 border border-input bg-background rounded-md focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" 
          />
          {errors.description && <p className="text-destructive text-sm mt-1">{errors.description.message}</p>}
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-foreground mb-1">روابط الصور (افصل بينها بفاصلة , )</label>
          <input 
            {...register("images")} 
            className="w-full p-2 border border-input bg-background rounded-md focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" 
            placeholder="https://image1.jpg, https://image2.jpg" 
          />
          {errors.images && <p className="text-destructive text-sm mt-1">{errors.images.message}</p>}
        </div>

        {/* استخدام bg-primary بدل الألوان الثابتة للزر */}
        <button 
          type="submit" 
          disabled={isLoading} 
          className="md:col-span-2 mt-4 bg-primary text-primary-foreground font-bold py-2 px-4 rounded-md hover:bg-primary/90 disabled:opacity-50 transition-colors"
        >
          {isLoading ? "جاري الحفظ..." : "حفظ المنتج"}
        </button>
      </form>
    </div>
  )
}