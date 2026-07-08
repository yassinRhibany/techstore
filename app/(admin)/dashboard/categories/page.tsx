import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import CategoryForm from "@/components/admin/CategoryForm" // استدعاء الفورم تبعنا
import { getCategoriesWithCount } from "@/actions/category.actions" // استدعاء دالة الجلب
import CategoryTable from "@/components/admin/CategoryTable";


export default async  function CategoriesPage() {

  // جلب البيانات مباشرة على السيرفر (سرعة فائقة و SEO ممتاز)
  const categories = await getCategoriesWithCount();

  return (
    <div className="p-6">
      
      {/* الترويسة العلوية للقسم */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">التصنيفات</h1>
          <p className="text-muted-foreground text-sm mt-1">إدارة تصنيفات المتجر وحالتها</p>
        </div>

        {/* المكون السحري: Dialog */}
        <Dialog>
          {/* asChild بتخلي الـ Trigger ياخد خصائص الزر تبعك بدل ما يعمل زر فوق زر */}
          <DialogTrigger asChild>
            <Button variant="default">
              + اضافة تصنيف جديد
            </Button>
          </DialogTrigger>
          
          {/* محتوى النافذة المنبثقة */}
          <DialogContent >
            <DialogHeader className="mt-6">
              <DialogTitle className="text-2xl font-bold mb-6 text-foreground">إضافة تصنيف جديد</DialogTitle>
              <DialogDescription>
                أدخل تفاصيل التصنيف الجديد. سيظهر فوراً في المتجر بعد الحفظ.
              </DialogDescription>
            </DialogHeader>
            
            {/* الفورم اللي برمجناه من قبل بينحط هون بكل بساطة */}
            <CategoryForm />
            
          </DialogContent>
        </Dialog>
      </div>

      {/* شريط البحث والجدول (Data Table) رح ينحطوا هون بالخطوة الجاية
      */}
{/* عرض جدول البيانات وتمرير التصنيفات له */}
      <CategoryTable categories={categories} />
    </div>
  )
}