"use client";

import React, { useEffect, useState } from "react";
import { Sparkles, RotateCcw } from "lucide-react";
import { useListing } from "@/context/ListingContext";

export default function StepHeaderWithDraft() {
  const { formData, updateField } = useListing();
  const [hasDraft, setHasDraft] = useState(false);

  // حساب النسبة الذكية بناءً على الحقول المكتملة
  const calculateQuality = () => {
    let score = 0;
    if (formData.category) score += 15;
    if (formData.title && formData.title.length >= 5) score += 20;
    if (formData.price) score += 15;
    if (formData.description && formData.description.length >= 10) score += 15;
    if (formData.city) score += 15;
    if (formData.images && formData.images.length > 0) score += 20;
    return Math.min(score, 100);
  };

  useEffect(() => {
    if (Object.keys(formData).length > 2 && formData.category) {
      localStorage.setItem("souq_listing_draft_data", JSON.stringify(formData));
    }
  }, [formData]);

  useEffect(() => {
    const saved = localStorage.getItem("souq_listing_draft_data");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.category) setHasDraft(true);
      } catch {}
    }
  }, []);

  const restoreDraft = () => {
    const saved = localStorage.getItem("souq_listing_draft_data");
    if (saved) {
      const parsed = JSON.parse(saved);
      Object.keys(parsed).forEach((key) => {
        updateField(key, parsed[key]);
      });
      setHasDraft(false);
    }
  };

  const quality = calculateQuality();

  // تدرج الألوان الذكي المعتمد على نسبة المكتملية (برتقالي كاشف ➔ برتقالي دافئ ➔ برتقالي غامق ➔ زمردي غامق)
  const getProgressBarColor = (val: number) => {
    if (val <= 25) return "bg-amber-300"; // برتقالي كاشف جداً
    if (val <= 50) return "bg-amber-500"; // برتقالي فاتح
    if (val <= 75) return "bg-orange-600"; // برتقالي دافئ غامق
    if (val < 100) return "bg-amber-700"; // برتقالي غامق
    return "bg-emerald-600"; // اكتمل الإعلان بالكامل
  };

  return (
    <div className="w-full space-y-3 mb-4" dir="rtl">
      {hasDraft && (
        <div className="flex items-center justify-between bg-amber-500/10 border border-amber-500/30 p-3.5 rounded-2xl text-xs font-black text-amber-900 animate-in fade-in">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>لديك مسودة إعلان سابقة محفوظة تلقائياً!</span>
          </div>
          <button
            onClick={restoreDraft}
            className="flex items-center gap-1 font-black bg-amber-500 text-white px-3 py-1.5 rounded-xl hover:bg-amber-600 transition cursor-pointer shadow-2xs"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>استعادة البيانات</span>
          </button>
        </div>
      )}

      <div className="bg-white border border-slate-200/80 p-4 rounded-2xl shadow-2xs space-y-2">
        <div className="flex justify-between items-center text-xs font-black">
          <span className="text-slate-700">مستوى اكتمال وجاذبية الإعلان :</span>
          <span className="text-slate-900 font-extrabold">{quality}%</span>
        </div>
        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200/60">
          <div
            className={`h-full transition-all duration-500 ease-out ${getProgressBarColor(quality)}`}
            style={{ width: `${quality}%` }}
          />
        </div>
      </div>
    </div>
  );
}