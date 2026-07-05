import CategoryForm from "@/components/admin/CategoryForm"

export default function categories() {
  return (
    <div className="p-8 bg-gray-50 min-h-screen" dir="rtl">
      <h1 className="text-3xl font-bold mb-4">ادارة التصنيفات</h1>
      <CategoryForm />
    </div>
  )
}