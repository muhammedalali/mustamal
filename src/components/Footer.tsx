"use client";

import React from "react";
import Link from "next/link";
import {
  HelpCircle,
  Layers,
  Lock,
  ArrowUpRight,
  Heart
} from "lucide-react";

export default function Footer() {
  return (
    <footer dir="rtl" className="bg-white text-slate-900 md:bg-[#111827] md:text-slate-300 font-sans border-t border-slate-200 md:border-slate-800 relative overflow-hidden select-none transition-colors duration-300">
      
      {/* الروابط والأقسام */}
      <div className="max-w-[1320px] mx-auto px-4 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          
          {/* الشعار والنبذة */}
          <div className="lg:col-span-2 space-y-5 text-right">
            <div className="relative inline-block group cursor-pointer pt-2">
              
              {/* توهج خاص بشاشات الكمبيوتر فقط */}
              <div className="hidden md:block absolute -inset-2 bg-gradient-to-r from-[#00aaff] via-cyan-400 to-blue-600 rounded-full opacity-0 md:opacity-20 md:group-hover:opacity-75 md:group-hover:scale-110 transition-all duration-300 ease-out blur-lg" />
              
              {/* الشعار بوضوح تام */}
              <div className="relative flex items-center">
                <img
                  src="/logo.png"
                  alt="شعار الموقع"
                  className="h-11 sm:h-12 w-auto object-contain md:filter md:drop-shadow-[0_2px_8px_rgba(0,170,255,0.4)] md:group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>

            <p className="text-xs text-slate-600 md:text-slate-300 leading-relaxed font-medium max-w-sm">
              المنصة الأولى للإعلانات المبوبة. تتيح لك بيع وشراء السيارات، العقارات، والأجهزة بكل أمان، سرعة، وبدون رسوم وساطة.
            </p>
          </div>

          {/* روابط سريعة */}
          <div className="space-y-3 text-right">
            <h4 className="text-xs font-black text-slate-900 md:text-white flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#00aaff]" />
              <span>الأقسام الشائعة</span>
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600 md:text-slate-300 font-medium">
              <li>
                <Link href="/category/cars" className="hover:text-[#00aaff] transition flex items-center justify-between group">
                  <span>مركبات وسيارات</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#00aaff]" />
                </Link>
              </li>
              <li>
                <Link href="/category/realestate" className="hover:text-[#00aaff] transition flex items-center justify-between group">
                  <span>عقارات وأملاك</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#00aaff]" />
                </Link>
              </li>
              <li>
                <Link href="/category/electronics" className="hover:text-[#00aaff] transition flex items-center justify-between group">
                  <span>إلكترونيات وأجهزة</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#00aaff]" />
                </Link>
              </li>
              <li>
                <Link href="/category/furniture" className="hover:text-[#00aaff] transition flex items-center justify-between group">
                  <span>أثاث وديكور منزلي</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#00aaff]" />
                </Link>
              </li>
              <li>
                <Link href="/category/all" className="text-[#00aaff] font-bold hover:underline inline-block pt-1">
                  استعراض جميع الأقسام ←
                </Link>
              </li>
            </ul>
          </div>

          {/* حساب المستخدم والمساعدة */}
          <div className="space-y-3 text-right">
            <h4 className="text-xs font-black text-slate-900 md:text-white flex items-center gap-1.5">
              <HelpCircle className="w-3.5 h-3.5 text-[#00aaff]" />
              <span>حسابك وخدماتك</span>
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600 md:text-slate-300 font-medium">
              <li>
                <Link href="/profile" className="hover:text-[#00aaff] transition block">الملف الشخصي وإعلاناتي</Link>
              </li>
              <li>
                <Link href="/add-listing" className="hover:text-[#00aaff] transition block">أضف إعلانك مجاناً</Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#00aaff] transition block">بوابة إدارة النظام</Link>
              </li>
              <li>
                <span className="text-slate-400 md:text-slate-400 cursor-not-allowed block">مركز الدعم والمساعدة</span>
              </li>
            </ul>
          </div>

          {/* الأمان والخصوصية */}
          <div className="space-y-3 text-right">
            <h4 className="text-xs font-black text-slate-900 md:text-white flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#00aaff]" />
              <span>الثقة والأمان</span>
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600 md:text-slate-300 font-medium">
              <li><span className="hover:text-slate-900 md:hover:text-white transition cursor-pointer">شروط الاستخدام</span></li>
              <li><span className="hover:text-slate-900 md:hover:text-white transition cursor-pointer">سياسة الخصوصية</span></li>
              <li><span className="hover:text-slate-900 md:hover:text-white transition cursor-pointer">نصائح الشراء الآمن</span></li>
              <li><span className="hover:text-slate-900 md:hover:text-white transition cursor-pointer">قواعد النشر وحظر الاحتيال</span></li>
            </ul>
          </div>

        </div>
      </div>

      {/* القسم السفلي: حقوق النشر */}
      <div className="border-t border-slate-200 md:border-slate-800 bg-slate-50 md:bg-[#0d1322] py-6 relative z-10">
        <div className="max-w-[1320px] mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-700 md:text-slate-300 font-bold">
          <p>جميع الحقوق محفوظة © {new Date().getFullYear()} سوق المستعمل.</p>
          
          <div className="flex items-center gap-2">
            <span>صُمم بِـ</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
            <span>بكل عناية واحترافية</span>
          </div>
        </div>
      </div>

    </footer>
  );
}