"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { useListing } from "@/context/ListingContext";

export default function PetsSpecs() {
  const { formData, updateField, triggerSuccessLaser } = useListing();

  const handleSelect = (field: string, value: string) => {
    updateField(field, value);
    triggerSuccessLaser();
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200 shadow-sm space-y-7 animate-in fade-in duration-200">
      <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
        <Sparkles className="w-6 h-6 text-teal-600" />
        <div>
          <h2 className="text-lg font-black text-slate-900">مواصفات الحيوان الأليف</h2>
          <p className="text-xs font-bold text-slate-400">حدد النوع، العمر، والتطعيمات الصحية</p>
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-xs font-black text-slate-800 block">نوع الحيوان :</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {["قطط", "كلاب", "طيور وببغاوات", "خيول ومواشي", "أسماك وزواحف", "مستلزمات وأقفاص"].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => handleSelect("petType", p)}
              className={`p-3 rounded-xl text-xs font-black border transition cursor-pointer ${
                formData.petType === p ? "bg-teal-600 text-white border-teal-600 shadow-md" : "bg-slate-50 text-slate-700 border-slate-200"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
        <div className="space-y-3">
          <label className="text-xs font-black text-slate-800 block">دفتر اللقاحات والصحة :</label>
          <div className="flex flex-wrap gap-2">
            {["مطعّم بالكامل مع دفتر", "مطعّم جزئياً", "غير مطعّم"].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => handleSelect("petVaccinated", v)}
                className={`px-4 py-2.5 rounded-xl text-xs font-black border transition cursor-pointer ${
                  formData.petVaccinated === v ? "bg-teal-600 text-white border-teal-600" : "bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-xs font-black text-slate-800 block">الجنس :</label>
          <div className="flex flex-wrap gap-2">
            {["ذكر", "أنثى", "زوج (ذكر وأنثى)", "غير محدد"].map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => handleSelect("petGender", g)}
                className={`px-4 py-2.5 rounded-xl text-xs font-black border transition cursor-pointer ${
                  formData.petGender === g ? "bg-teal-600 text-white border-teal-600" : "bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}