import { SidebarProvider } from "@/components/ui/sidebar";
import "./globals.css";
// import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { Theater } from "lucide-react";
import { ThemeProvider } from "@/components/providers/theme-provider";

// const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata = {
  title: "TECHSTORE | متجر إلكتروني",
  description: "متجر إلكتروني تجريبي — حواسيب، هواتف، ملحقات وبرمجيات",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={cn("font-sans")}>
      {/* <html lang="ar" dir="rtl" className={cn("font-sans", geist.variable)}> */}
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>

      </body>
    </html>
  );
}
