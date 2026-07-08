import { getCategories } from "@/actions/category.actions"
import ProductForm from "@/components/admin/ProductForm"

export default async function ProductsPage() {
  // جلب التصنيفات مباشرة من السيرفر قبل عرض الصفحة
  const categories = await getCategories()

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">إدارة المنتجات</h1>
      
      {categories.length === 0 ? (
        <div className="p-4 bg-destructive text-destructive-foreground  rounded-md">
          يجب إضافة تصنيف واحد على الأقل قبل التمكن من إضافة المنتجات.
        </div>
      ) : (
        <ProductForm categories={categories} />
      )}
    </div>
  )
}