import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["300", "400", "600", "700", "900"],
  variable: "--font-cairo",
});

export const metadata: Metadata = {
  title: "سوق المستعمل - المنصة الأولى للإعلانات المبوبة في سوريا",
  description: "بيع وشراء السيارات، العقارات، الألكترونيات والمزيد بكل سهولة وأمان.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="antialiased bg-white text-slate-900 font-sans selection:bg-[#00aaff] selection:text-white">
        <div className="min-h-screen flex flex-col justify-between">
          
          {/* المحتوى الرئيسي للصفحات */}
          <div className="flex-1">
            {children}
          </div>

          {/* التذييل الاحترافي (Footer) في أسفل الموقع */}
          <Footer />

        </div>
      </body>
    </html>
  );
}