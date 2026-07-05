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