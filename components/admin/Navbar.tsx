import { Bell, Search, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ModeToggle } from "../modeTheme/ModeToggle"

export default function Navbar() {
  return (
    // استخدمنا bg-background و border-b من متغيرات Shadcn مشان تدعم الوضع الليلي تلقائياً
    <header className="flex h-16 items-center justify-between border-b bg-background px-6">
      
      {/* القسم اليمين: زر الموبايل (مخفي عالشاشات الكبيرة) وحقل البحث */}
      <div className="flex items-center gap-4">
        {/* هاد الزر رح نربطه بعدين بالـ Sidebar ليفتح عالموبايل */}
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
        </Button>
        
        <form className="hidden md:block">
          <div className="relative">
            {/* الأيقونة عاليمين لأنو الاتجاه RTL */}
            <Search className="absolute top-2.5 right-2.5 h-4 w-4 text-muted-foreground" />
            <input
              type="search"
              placeholder="بحث..."
              className="h-9 w-64 rounded-md border border-input bg-transparent pr-9 pl-3 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            />
          </div>
        </form>
      </div>

      {/* القسم اليسار: الإشعارات وحساب المدير */}
      <div className="flex items-center gap-4">
        <ModeToggle />
        {/* زر الإشعارات مع نقطة حمراء صغيرة (Badge) */}
        <Button variant="outline" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1 right-1 flex h-2 w-2 rounded-full bg-red-600"></span>
        </Button>

        {/* القائمة المنسدلة لحساب المدير */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-8 w-8 rounded-full">
              <Avatar className="h-8 w-8">
                {/* فيك تحط رابط صورة حقيقية هون، أو رح يشتغل الـ Fallback ويعرض حرفين */}
                <AvatarImage src="" alt="@admin" />
                <AvatarFallback className="bg-primary/10 text-primary">AD</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">مدير النظام</p>
                <p className="text-xs leading-none text-muted-foreground">admin@techstore.com</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="cursor-pointer">الملف الشخصي</DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">الإعدادات</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red-600 cursor-pointer">تسجيل الخروج</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

      </div>
    </header>
  )
}