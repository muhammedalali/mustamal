"use client";

import { use } from "react";
import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  Clock,
  ShieldCheck,
  Share2,
  Heart,
  Phone,
  MessageCircle,
  Tag,
  Check,
} from "lucide-react";
import { listings } from "../../../data/mockData";

export default function ListingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const item =
    listings.find((l) => l.id === Number(resolvedParams.id)) || listings[0];

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#f4f5f7] text-slate-800 pb-20 font-sans flex flex-col items-center"
    >
      {/* شريط التنقل العلوي */}
      <header className="w-full bg-white border-b border-slate-200 sticky top-0 z-40 h-16 flex items-center shadow-xs">
        <div className="w-full max-w-5xl mx-auto px-4 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-slate-600 hover:text-[#00aaff] font-bold text-sm transition"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة للرئيسية</span>
          </Link>
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigator.clipboard?.writeText(window.location.href)}
              className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition cursor-pointer"
              title="نسخ الرابط"
            >
              <Share2 className="w-5 h-5" />
            </button>
            <button className="p-2 text-slate-500 hover:text-red-500 hover:bg-slate-100 rounded-xl transition cursor-pointer">
              <Heart className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* تفاصيل الإعلان */}
      <main className="w-full max-w-5xl px-4 mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* القسم الأيمن: الصورة والمعلومات */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs">
            <div className="aspect-16/10 w-full bg-slate-100 relative">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              {item.delivery && (
                <span className="absolute top-4 right-4 bg-[#00aaff] text-white text-xs font-bold px-3 py-1 rounded-md shadow-xs">
                  توصيل متاح
                </span>
              )}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-5">
            <div className="flex items-center gap-2">
              <span className="bg-blue-50 text-[#00aaff] text-xs font-bold px-2.5 py-1 rounded-lg flex items-center gap-1">
                <Tag className="w-3.5 h-3.5" />
                {item.category}
              </span>
            </div>

            <h1 className="text-2xl font-black text-slate-900 leading-snug">
              {item.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-2 border-t border-slate-100">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-slate-400" />
                {item.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-slate-400" />
                {item.time}
              </span>
              <span className="flex items-center gap-1.5 text-emerald-600 font-bold">
                <ShieldCheck className="w-4 h-4" />
                إعلان موثق
              </span>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-3">
              <h2 className="text-base font-bold text-slate-900">
                الوصف والمواصفات
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                المنتج بحالة ممتازة ومطابق للصور تماماً. تم الفحص والتأكد من
                الجودة وخلوه من أي عيوب. للتواصل والاستفسار المباشر يرجى استخدام
                أزرار الاتصال الموضحة.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="bg-[#f8fafc] p-3 rounded-xl border border-slate-100">
                <span className="text-[11px] text-slate-400 block">الحالة</span>
                <span className="text-xs font-bold text-slate-800">مستعمل بحالة ممتازة</span>
              </div>
              <div className="bg-[#f8fafc] p-3 rounded-xl border border-slate-100">
                <span className="text-[11px] text-slate-400 block">طريقة الدفع</span>
                <span className="text-xs font-bold text-slate-800">نقداً / تحويل</span>
              </div>
              <div className="bg-[#f8fafc] p-3 rounded-xl border border-slate-100">
                <span className="text-[11px] text-slate-400 block">إمكانية المعاينة</span>
                <span className="text-xs font-bold text-slate-800">متاحة قبل الشراء</span>
              </div>
            </div>
          </div>
        </div>

        {/* القسم الأيسر: السعر ومعلومات البائع */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-5 sticky top-22">
            <div>
              <span className="text-xs text-slate-400 font-medium">السعر المطلوب</span>
              <div className="text-3xl font-black text-[#00aaff] mt-1">
                {item.price}
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              <a
                href="tel:0500000000"
                className="w-full bg-[#00aaff] hover:bg-[#0095e0] text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition shadow-xs text-sm"
              >
                <Phone className="w-4 h-4" />
                <span>الاتصال بالبائع</span>
              </a>
              <a
                href="https://wa.me/966500000000"
                target="_blank"
                rel="noreferrer"
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition shadow-xs text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>محادثة واتساب</span>
              </a>
            </div>

            <div className="pt-4 border-t border-slate-100 text-xs text-slate-400 space-y-2">
              <div className="flex items-center gap-1.5 text-slate-600">
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span>عاين السلعة شخصياً قبل تحويل المبلغ</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-600">
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span>تأكد من مطابقة المواصفات</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}