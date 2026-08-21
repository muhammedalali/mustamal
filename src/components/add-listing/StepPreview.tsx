"use client";

import React from "react";
import { MapPin, Phone, MessageCircle } from "lucide-react";
import { useListing } from "@/context/ListingContext";

export default function StepPreview() {
  const { formData, coverIndex, setCoverIndex, isCarCategory, bodyStats, setCurrentStep } = useListing();

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl p-6 border-2 border-slate-200 shadow-sm flex justify-between items-center">
        <h2 className="text-xl font-black">معاينة الإعلان قبل النشر</h2>
        <button
          onClick={() => setCurrentStep(8)}
          className="text-xs font-black text-emerald-600 hover:underline cursor-pointer"
        >
          تعديل البيانات
        </button>
      </div>

      <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-lg p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <h1 className="text-2xl font-black text-slate-900">{formData.title}</h1>
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500 mt-1">
              <MapPin className="w-3.5 h-3.5 text-emerald-600" />
              <span>{formData.city}</span>
              <span>•</span>
              <span>{formData.category}</span>
            </div>
          </div>
          <div className="bg-emerald-50 px-5 py-3 rounded-2xl border border-emerald-200">
            <span className="text-xs font-black text-slate-400 block">السعر المطلوب</span>
            <span className="text-2xl font-black text-emerald-600">
              {formData.price} {formData.currency === "USD" ? "$" : "ل.س"}
            </span>
          </div>
        </div>

        {isCarCategory && (
          <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200 text-xs font-black">
            فحص الهيكل: {bodyStats.original} أصلي • {bodyStats.painted} بويا • {bodyStats.replaced} تبديل • {bodyStats.local} موضعي
          </div>
        )}

        <div className="space-y-2">
          <h3 className="text-sm font-black">الوصف والتفاصيل:</h3>
          <p className="text-sm font-bold text-slate-700 bg-slate-50 p-4 rounded-2xl border border-slate-200">
            {formData.description || "لا يوجد وصف إضافي"}
          </p>
        </div>
      </div>
    </div>
  );
}