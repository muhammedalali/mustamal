"use client";

import React from "react";
import { ChevronLeft, RotateCcw, Check } from "lucide-react";
import { useListing } from "@/context/ListingContext";
import { MAIN_CATEGORIES } from "@/data/categoryFields";

export default function StepCategory() {
  const { formData, updateField, triggerSuccessLaser, handleResetDraft, handleProceedToNext } = useListing();
  const hasData = Boolean(formData.category || formData.title || formData.price);

  const handleCategorySelect = (catTitle: string) => {
    // إذا كان العنصر محدداً مسبقاً وضغط عليه مرة ثانية ينتقل فوراً
    if (formData.category === catTitle) {
      handleProceedToNext();
    } else {
      updateField("category", catTitle);
      triggerSuccessLaser();
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl p-7 border-2 border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-950">اختر القسم الرئيسي المناسب للسلعة</h2>
          <p className="text-xs font-bold text-slate-400 mt-1">اضغط مرة للتحديد، أو اضغط مرتين للمتابعة الفورية للخطوة التالية</p>
        </div>
        {hasData && (
          <button
            type="button"
            onClick={handleResetDraft}
            className="inline-flex items-center gap-1.5 text-xs font-black text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200 px-4 py-2.5 rounded-xl transition cursor-pointer self-start sm:self-auto active:scale-95"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>إعادة تعيين وبدء جديد</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {MAIN_CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const isSelected = formData.category === cat.title;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategorySelect(cat.title)}
              className={`flex items-center justify-between p-5 rounded-3xl border-2 transition-all cursor-pointer text-right active:scale-98 ${
                isSelected
                  ? "bg-emerald-50 text-emerald-950 border-emerald-500 shadow-md ring-4 ring-emerald-400/20 scale-[1.01]"
                  : "bg-white border-slate-200 hover:border-blue-400 text-slate-900 hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center gap-2">
                <ChevronLeft className={`w-5 h-5 transition-transform ${isSelected ? "text-emerald-600 -translate-x-1" : "text-slate-300"}`} />
                {isSelected && <Check className="w-4 h-4 text-emerald-600 stroke-[3]" />}
              </div>

              <div className="flex items-center gap-4">
                <div>
                  <div className="text-base font-black">{cat.title}</div>
                  <div className={`text-xs font-bold mt-0.5 ${isSelected ? "text-emerald-700" : "text-slate-400"}`}>{cat.desc}</div>
                </div>
                <div className={`p-3.5 rounded-2xl border transition-colors ${isSelected ? "bg-emerald-500 text-white border-emerald-500" : `${cat.lightBg} border-slate-200`}`}>
                  <Icon className="w-6 h-6 stroke-[2.3]" />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}