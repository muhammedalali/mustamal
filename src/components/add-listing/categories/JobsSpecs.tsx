"use client";

import React from "react";
import { BriefcaseBusiness } from "lucide-react";
import { useListing } from "@/context/ListingContext";

export default function JobsSpecs() {
  const { formData, updateField, triggerSuccessLaser } = useListing();

  const handleSelect = (field: string, value: string) => {
    updateField(field, value);
    triggerSuccessLaser();
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200 shadow-sm space-y-7 animate-in fade-in duration-200">
      <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
        <BriefcaseBusiness className="w-6 h-6 text-amber-600" />
        <div>
          <h2 className="text-lg font-black text-slate-900">تفاصيل الشاغر الوظيفي</h2>
          <p className="text-xs font-bold text-slate-400">حدد طبيعة العمل، ساعات الدوام، والخبرة المطلوبة</p>
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-xs font-black text-slate-800 block">مجال وتخصص الوظيفة :</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {["برمجة وتقنية", "تسويق ومبيعات", "محاسبة وإدارة", "تعليم وتدريس", "صناعة وورشات", "سياحة ومطاعم", "تصميم ومونتاج", "حرف وصيانة"].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleSelect("jobCategory", cat)}
              className={`p-3 rounded-xl text-xs font-black border transition cursor-pointer ${
                formData.jobCategory === cat ? "bg-amber-600 text-white border-amber-600 shadow-xs" : "bg-slate-50 text-slate-700 border-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
        <div className="space-y-3">
          <label className="text-xs font-black text-slate-800 block">نوع عقد العمل والدوام :</label>
          <div className="flex flex-col gap-1.5">
            {["دوام كامل (Full-time)", "دوام جزئي (Part-time)", "عمل عن بُعد (Remote)", "عمل بالقطعة / حر (Freelance)"].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => handleSelect("jobContractType", t)}
                className={`p-2.5 rounded-xl text-xs font-black border text-right transition cursor-pointer ${
                  formData.jobContractType === t ? "bg-amber-600 text-white border-amber-600" : "bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-xs font-black text-slate-800 block">الخبرة المهنية المطلوبة :</label>
          <div className="flex flex-col gap-1.5">
            {["بدون خبرة (مبتدئ)", "سنة - سنتين", "3 - 5 سنوات", "أكثر من 5 سنوات"].map((exp) => (
              <button
                key={exp}
                type="button"
                onClick={() => handleSelect("jobExperience", exp)}
                className={`p-2.5 rounded-xl text-xs font-black border text-right transition cursor-pointer ${
                  formData.jobExperience === exp ? "bg-amber-600 text-white border-amber-600" : "bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >
                {exp}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}