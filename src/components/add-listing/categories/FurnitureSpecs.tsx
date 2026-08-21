"use client";

import React from "react";
import { Armchair } from "lucide-react";
import { useListing } from "@/context/ListingContext";

export default function FurnitureSpecs() {
  const { formData, updateField, triggerSuccessLaser } = useListing();

  const handleSelect = (field: string, value: string) => {
    updateField(field, value);
    triggerSuccessLaser();
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200 shadow-sm space-y-7 animate-in fade-in duration-200">
      <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
        <Armchair className="w-6 h-6 text-orange-600" />
        <div>
          <h2 className="text-lg font-black text-slate-900">مواصفات الأثاث والمفروشات</h2>
          <p className="text-xs font-bold text-slate-400">حدد نوع الأثاث، خامة الخشب، ونظافة القطع</p>
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-xs font-black text-slate-800 block">نوع طقم الأثاث :</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {["غرف نوم", "صالونات وأطقم كنب", "غرف سفرة وطاولات", "مكاتب وشركات", "مطابخ وخزائن", "سجاد وستائر"].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => handleSelect("furnitureType", t)}
              className={`p-3 rounded-xl text-xs font-black border transition cursor-pointer ${
                formData.furnitureType === t ? "bg-orange-600 text-white border-orange-600 shadow-md" : "bg-slate-50 text-slate-700 border-slate-200"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3 pt-4 border-t border-slate-100">
        <label className="text-xs font-black text-slate-800 block">الخامة ونوع الخشب :</label>
        <div className="flex flex-wrap gap-2">
          {["خشب زان طبيعي", "خشب سويد / سنديان", "MDF تركي", "معدن / حديد مشغول", "جلد طبيعي / مخمل"].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => handleSelect("furnitureMaterial", m)}
              className={`px-3.5 py-2 rounded-xl text-xs font-black border transition cursor-pointer ${
                formData.furnitureMaterial === m ? "bg-orange-600 text-white border-orange-600" : "bg-slate-50 text-slate-700 border-slate-200"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}