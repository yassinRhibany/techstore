"use client"

import { useState, useTransition } from "react"
import { MoreHorizontal, Trash2, Edit, Search } from "lucide-react"
import { toggleCategoryStatus, deleteCategory } from "@/actions/category.actions"
// import { useToast } from "@/components/ui/use-toast" // في حال كنت مفعل الـ Toast من shadcn

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"

// تعريف نوع البيانات القادمة من السيرفر
type CategoryWithCount = {
  id: string;
  name: string;
  slug: string;
  isActive?: boolean; // اختياري حسب السكيما عندك
  _count: { products: number };
}

export default function CategoryTable({ categories }: { categories: CategoryWithCount[] }) {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all") // all, active, inactive
  const [isPending, startTransition] = useTransition()
  
  // حالات التحكم بـ نافذة الحذف التحذيرية
  const [isAlertOpen, setIsAlertOpen] = useState(false)
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  // 1. منطق الفلترة والبحث المشترك
  const filteredCategories = categories.filter((category) => {
    const matchesSearch = category.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          category.slug.toLowerCase().includes(searchTerm.toLowerCase())
    
    const isCategoryActive = category.isActive ?? true; // افتراضياً نشط إذا لم يوجد الحقل
    const matchesStatus = statusFilter === "all" || 
                          (statusFilter === "active" && isCategoryActive) || 
                          (statusFilter === "inactive" && !isCategoryActive)

    return matchesSearch && matchesStatus
  })

  // 2. دالة معالجة تغيير الحالة عبر الـ Switch
  const handleStatusChange = (id: string, currentStatus: boolean) => {
    startTransition(async () => {
      await toggleCategoryStatus(id, currentStatus)
    })
  }

  // 3. دالة معالجة الحذف بعد التأكيد
  const handleConfirmDelete = () => {
    if (!selectedCategoryId) return

    startTransition(async () => {
      const result = await deleteCategory(selectedCategoryId)
      if (result.success) {
        setIsAlertOpen(false)
        setSelectedCategoryId(null)
        setErrorMessage(null)
      } else {
        // في حال وجود منتجات، بنعرض رسالة الخطأ الذكية جوا الـ اليرت نفسه
        setErrorMessage(result.error || "فشل الحذف")
      }
    })
  }

  return (
    <div className="space-y-4">
      
      {/* شريط أدوات التحكم (Toolbar) */}
      <div className="flex flex-col sm:flex-row gap-3 justify-between items-center bg-card p-4 rounded-lg border">
        {/* حقل البحث */}
        <div className="relative w-full sm:w-80">
          <Search className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            placeholder="ابحث عن تصنيف..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-9 pr-9 pl-3 rounded-md border border-input bg-background text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />
        </div>

        {/* أزرار الفلترة السريعة لـ الحالة */}
        <div className="flex gap-1 bg-muted p-1 rounded-md text-sm self-end sm:self-auto">
          <button 
            onClick={() => setStatusFilter("all")}
            className={`px-3 py-1 rounded-sm transition-all ${statusFilter === "all" ? "bg-background shadow-sm font-medium" : "text-muted-foreground"}`}
          >
            الكل
          </button>
          <button 
            onClick={() => setStatusFilter("active")}
            className={`px-3 py-1 rounded-sm transition-all ${statusFilter === "active" ? "bg-background shadow-sm font-medium text-green-600" : "text-muted-foreground"}`}
          >
            المفعلة
          </button>
          <button 
            onClick={() => setStatusFilter("inactive")}
            className={`px-3 py-1 rounded-sm transition-all ${statusFilter === "inactive" ? "bg-background shadow-sm font-medium text-red-600" : "text-muted-foreground"}`}
          >
            المعطلة
          </button>
        </div>
      </div>

      {/* الجدول الذكي */}
      <div className="rounded-md border bg-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-right">التصنيف</TableHead>
              <TableHead className="text-right">عدد المنتجات</TableHead>
              <TableHead className="text-right">الحالة</TableHead>
              <TableHead className="text-left w-[100px]">الإجراءات</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCategories.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center h-24 text-muted-foreground">
                  لا توجد نتائج مطابقة للبحث.
                </TableCell>
              </TableRow>
            ) : (
              filteredCategories.map((category) => (
                <TableRow key={category.id} className="hover:bg-muted/50 transition-colors">
                  {/* عمود الاسم والـ Slug */}
                  <TableCell className="font-medium">
                    <div className="flex flex-col">
                      <span className="text-foreground font-semibold">{category.name}</span>
                      <span className="text-xs text-muted-foreground font-normal">{category.slug}</span>
                    </div>
                  </TableCell>
                  
                  {/* عمود عدد المنتجات داخل Badge */}
                  <TableCell>
                    <Badge variant="secondary" className="font-mono">
                      {category._count.products} منتج
                    </Badge>
                  </TableCell>
                  
                  {/* عمود الحالة التفاعلي عبر Switch */}
                  <TableCell>
                    <Switch
                      checked={category.isActive ?? true}
                      disabled={isPending}
                      onCheckedChange={() => handleStatusChange(category.id, category.isActive ?? true)}
                    />
                  </TableCell>
                  
                  {/* عمود قائمة الإجراءات الثلاث نقاط */}
                  <TableCell className="text-left">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-40">
                        <DropdownMenuItem className="cursor-pointer gap-2">
                          <Edit className="h-4 w-4 text-muted-foreground" />
                          تعديل
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem 
                          className="text-destructive cursor-pointer gap-2 focus:bg-destructive/10 focus:text-destructive"
                          onClick={() => {
                            setSelectedCategoryId(category.id)
                            setErrorMessage(null) // تصفير رسالة الخطأ السابقة
                            setIsAlertOpen(true)
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                          حذف
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* نافذة التأكيد قبل الحذف (AlertDialog) */}
      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-right">هل أنت متأكد تماماً من الحذف؟</AlertDialogTitle>
            <AlertDialogDescription className="text-right text-sm">
              هذا الإجراء لا يمكن التراجع عنه. سيتم إزالة التصنيف نهائياً من قاعدة البيانات.
            </AlertDialogDescription>
            {/* عرض الخطأ الذكي في حال فشل الحماية (وجود منتجات) */}
            {errorMessage && (
              <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-md text-right mt-2 font-medium">
                {errorMessage}
              </div>
            )}
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-row-reverse gap-2 justify-start">
            <AlertDialogCancel onClick={() => setIsAlertOpen(false)}>إلغاء الأمر</AlertDialogCancel>
            <AlertDialogAction 
              onClick={(e) => {
                e.preventDefault() // منع الإغلاق التلقائي لنسمح برؤية الخطأ إذا فشل الحذف
                handleConfirmDelete()
              }}
              className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
              disabled={isPending}
            >
              {isPending ? "جاري الحذف..." : "تأكيد الحذف"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

    </div>
  )
}