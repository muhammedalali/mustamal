import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800", "900"],
  variable: "--font-tajawal",
});

export const metadata: Metadata = {
  title: "سوق المستعمل | منصة البيع والشراء الأولى",
  description: "بيع واشترِ كل ما هو مستعمل وجديد بأسهل طريقة",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={tajawal.className}>
      <body className="bg-[#f4f5f7] text-slate-800 antialiased selection:bg-[#00aaff] selection:text-white">
        {children}
      </body>
    </html>
  );
}