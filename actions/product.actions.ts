"use server"

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

// نوع البيانات المدخلة لتسهيل التطوير وتجنب الأخطاء
type CreateProductInput = {
  name: string;
  slug: string;
  description: string;
  price: number;
  stock: number;
  categoryId: string;
  images: string[];
}

// دالة لإنشاء منتج جديد
export async function createProduct(data: CreateProductInput) {
  try {
    const product = await prisma.product.create({
      data: {
        name: data.name,
        slug: data.slug,
        description: data.description,
        price: data.price,
        stock: data.stock,
        categoryId: data.categoryId,
        images: data.images,
      },
    });

    // تحديث الواجهات التي تعرض المنتجات
    revalidatePath("/admin/products");
    revalidatePath("/products");
    
    return { success: true, product };
  } catch (error) {
    console.error("Error creating product:", error);
    return { success: false, error: "حدث خطأ أثناء إضافة المنتج" };
  }
}