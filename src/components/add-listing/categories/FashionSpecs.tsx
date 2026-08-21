"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { useListing } from "@/context/ListingContext";

export default function FashionSpecs() {
  const { formData, updateField, triggerSuccessLaser } = useListing();

  const handleSelect = (field: string, value: string) => {
    updateField(field, value);
    triggerSuccessLaser();
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200 shadow-sm space-y-7 animate-in fade-in duration-200">
      <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
        <Sparkles className="w-6 h-6 text-fuchsia-600" />
        <div>
          <h2 className="text-lg font-black text-slate-900">مواصفات الأزياء والموضة</h2>
          <p className="text-xs font-bold text-slate-400">حدد المقاس، الفئة، والحالة</p>
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-xs font-black text-slate-800 block">فئة الملابس / الإكسسوار :</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {["ملابس رجالية", "ملابس نسائية", "ملابس أطفال", "ساعات ومجوهرات", "حقائب وأحذية", "نظارات وإكسسوار"].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => handleSelect("fashionType", t)}
              className={`p-3 rounded-xl text-xs font-black border transition cursor-pointer ${
                formData.fashionType === t ? "bg-fuchsia-600 text-white border-fuchsia-600 shadow-md" : "bg-slate-50 text-slate-700 border-slate-200"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3 pt-4 border-t border-slate-100">
        <label className="text-xs font-black text-slate-800 block">المقاس (Size) :</label>
        <div className="flex flex-wrap gap-2">
          {["S", "M", "L", "XL", "XXL", "Free Size", "أرقام أحذية"].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => handleSelect("fashionSize", s)}
              className={`px-3.5 py-2 rounded-xl text-xs font-black border transition cursor-pointer ${
                formData.fashionSize === s ? "bg-fuchsia-600 text-white border-fuchsia-600" : "bg-slate-50 text-slate-700 border-slate-200"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}