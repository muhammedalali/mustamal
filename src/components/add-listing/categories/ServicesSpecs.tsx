"use client";

import React from "react";
import { Wrench } from "lucide-react";
import { useListing } from "@/context/ListingContext";

export default function ServicesSpecs() {
  const { formData, updateField, triggerSuccessLaser } = useListing();

  const handleSelect = (field: string, value: string) => {
    updateField(field, value);
    triggerSuccessLaser();
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200 shadow-sm space-y-7 animate-in fade-in duration-200">
      <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
        <Wrench className="w-6 h-6 text-rose-600" />
        <div>
          <h2 className="text-lg font-black text-slate-900">تفاصيل ونوع الخدمة</h2>
          <p className="text-xs font-bold text-slate-400">حدد مجال الخدمة وطريقة الحساب والضمان</p>
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-xs font-black text-slate-800 block">مجال الخدمة :</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {["مقاولات وبناء", "صيانة منازل وكهرباء", "نقل وشحن أثاث", "تنظيف وتعقيم", "تصميم وبرمجة", "استشارات ودراسات"].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => handleSelect("serviceType", s)}
              className={`p-3.5 rounded-2xl text-xs font-black border transition cursor-pointer ${
                formData.serviceType === s ? "bg-rose-600 text-white border-rose-600 shadow-md" : "bg-slate-50 text-slate-700 border-slate-200"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3 pt-4 border-t border-slate-100">
        <label className="text-xs font-black text-slate-800 block">طريقة احتساب الأجرة :</label>
        <div className="flex flex-wrap gap-2">
          {["سعر ثابت للمشروع", "حسب المعاينة والاتفاق", "يومية / بالساعة", "حسب المتر المربع"].map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => handleSelect("servicePricingUnit", u)}
              className={`px-4 py-2.5 rounded-xl text-xs font-black border transition cursor-pointer ${
                formData.servicePricingUnit === u ? "bg-rose-600 text-white border-rose-600" : "bg-slate-50 text-slate-700 border-slate-200"
              }`}
            >
              {u}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}