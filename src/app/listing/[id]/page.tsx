"use client";

import React, { use } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Store, ShieldCheck } from "lucide-react";
import { listings } from "@/data/mockData";

export default function ListingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const item = listings.find((l) => l.id === resolvedParams.id) || listings[0];

  return (
    <div dir="rtl" className="min-h-screen bg-[#e9eef6] text-slate-900 font-sans pb-20">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-black text-xl text-[#00aaff]">
            <Store className="w-6 h-6" />
            <span>سوق المستعمل</span>
          </Link>
          <Link
            href="/"
            className="flex items-center gap-1 text-xs font-black text-slate-600 bg-slate-100 hover:bg-slate-200 px-3.5 py-2 rounded-xl transition"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة للرئيسية</span>
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-8 py-8 space-y-6">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div className="space-y-1.5">
              <span className="text-xs font-black text-[#00aaff] bg-blue-50 px-3 py-1 rounded-lg">
                {item.category}
              </span>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900">{item.title}</h1>
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-[#00aaff]" />
                <span>{item.location}</span>
                <span>•</span>
                <span>تاريخ النشر: {item.date}</span>
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 px-5 py-3 rounded-2xl shrink-0">
              <span className="text-xs font-black text-slate-400 block">السعر المطلوب</span>
              <span className="text-2xl font-black text-emerald-600">
                {item.price} {item.currency === "USD" ? "$" : "ل.س"}
              </span>
            </div>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0" />
            <p className="text-xs font-bold text-slate-600">
              نوصي بمعاينة السلعة والتأكد من فحصها بشكل كامل وشخصي قبل إتمام أي عملية دفع.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}