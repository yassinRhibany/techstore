"use server"

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

// دالة لإنشاء تصنيف جديد
export async function createCategory(formData: FormData) {
  try {
    const name = formData.get("name") as string;
    const slug = formData.get("slug") as string;

    if (!name || !slug) {
      throw new Error("يجب إدخال اسم التصنيف والرابط (Slug)");
    }

    const category = await prisma.category.create({
      data: {
        name,
        slug,
      },
    });

    // تحديث ذاكرة التخزين المؤقت (Cache) لصفحة الإدارة لظهور البيانات الجديدة فوراً
    revalidatePath("/admin/categories");
    
    return { success: true, category };
  } catch (error) {
    console.error("Error creating category:", error);
    return { success: false, error: "حدث خطأ أثناء إنشاء التصنيف" };
  }
}

// دالة لجلب جميع التصنيفات لعرضها في نموذج المنتجات
export async function getCategories() {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { name: 'asc' } // ترتيب أبجدي
    });
    return categories;
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
}
// 1. جلب التصنيفات مع عدّ المنتجات التابعة لها برمجياً من داخل PostgreSQL
export async function getCategoriesWithCount() {
  try {
    const categories = await prisma.category.findMany({
      include: {
        _count: {
          select: { products: true } // هاد السطر بيجيب عدد المنتجات بدون ما يحمل المنتجات نفسها (أداء عالي)
        }
      },
      orderBy: { name: 'asc' }
    });
    return categories;
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
}

// 2. دالة تبديل حالة التصنيف (نشط / معطل)
export async function toggleCategoryStatus(id: string, currentStatus: boolean) {
  try {
    await prisma.category.update({
      where: { id },
      data: { isActive: !currentStatus } // إذا كان السكيما ما فيه isActive لسا، تأكد من إضافته وتشغيل npx prisma db push
    });
    revalidatePath("/dashboard/categories");
    return { success: true };
  } catch (error) {
    return { success: false, error: "فشل تحديث حالة التصنيف" };
  }
}

// 3. دالة الحذف الذكية مع الحماية
export async function deleteCategory(id: string) {
  try {
    // التأكد أولاً إذا كان التصنيف يحتوي على منتجات
    const category = await prisma.category.findUnique({
      where: { id },
      include: { _count: { select: { products: true } } }
    });

    if (category && category._count.products > 0) {
      return { 
        success: false, 
        error: `لا يمكن حذف التصنيف لأنه يحتوي على (${category._count.products}) منتجات مرتبطة به حالياً!` 
      };
    }

    await prisma.category.delete({ where: { id } });
    revalidatePath("/dashboard/categories");
    return { success: true };
  } catch (error) {
    return { success: false, error: "حدث خطأ أثناء الحذف" };
  }
}