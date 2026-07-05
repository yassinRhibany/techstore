"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, ListTree, PackageSearch, ShoppingBag, Settings, Store } from "lucide-react"

// فصلنا الروابط بمصفوفة لحالها مشان يكون الكود نضيف وسهل التعديل بعدين
const sidebarLinks = [
  { name: "الرئيسية", href: "/dashboard", icon: LayoutDashboard },
  { name: "التصنيفات", href: "/dashboard/categories", icon: ListTree },
  { name: "المنتجات", href: "/dashboard/products", icon: PackageSearch },
  { name: "الطلبات", href: "/dashboard/orders", icon: ShoppingBag },
  { name: "الإعدادات", href: "/dashboard/settings", icon: Settings },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    // استخدمنا bg-background و border-l من متغيرات Shadcn
    <aside className="hidden md:flex w-64 flex-col border-l bg-background shadow-sm h-screen sticky top-0">
      
      {/* ترويسة الـ Sidebar (نفس ارتفاع الـ Navbar مشان التناسق) */}
      <div className="flex h-16 items-center px-6 border-b">
        <Link href="/dashboard" className="flex items-center gap-2 font-bold text-lg text-primary">
          <Store className="h-6 w-6" />
          <span>إدارة المتجر</span>
        </Link>
      </div>
      
      {/* روابط التنقل */}
      <nav className="flex-1 space-y-1 p-4 overflow-y-auto">
        {sidebarLinks.map((link) => {
          const Icon = link.icon
          // فحص إذا كان الرابط الحالي هو نفس مسار الصفحة لتمييزه
          const isActive = pathname === link.href

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                isActive
                  ? "bg-primary text-primary-foreground shadow" // لون مميز للصفحة النشطة
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground" // لون باهت شوي مع تأثير عند التمرير
              }`}
            >
              <Icon className="h-5 w-5" />
              {link.name}
            </Link>
          )
        })}
      </nav>
      
    </aside>
  )
}