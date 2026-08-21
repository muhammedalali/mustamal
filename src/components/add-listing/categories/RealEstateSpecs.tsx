"use client";

import React from "react";
import { Building2 } from "lucide-react";
import { useListing } from "@/context/ListingContext";

export default function RealEstateSpecs() {
  const { formData, updateField, triggerSuccessLaser } = useListing();

  const handleSelect = (field: string, value: string) => {
    updateField(field, value);
    triggerSuccessLaser();
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200 shadow-sm space-y-7 animate-in fade-in duration-200">
      <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
        <Building2 className="w-6 h-6 text-emerald-600" />
        <div>
          <h2 className="text-lg font-black text-slate-900">مواصفات وتفاصيل العقار</h2>
          <p className="text-xs font-bold text-slate-400">حدد المساحة، نوع الطابو، الفرش والغرف بدقة</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-3">
          <label className="text-xs font-black text-slate-800 block">الغرض من العرض :</label>
          <div className="flex flex-wrap gap-2">
            {["للبيع", "للإيجار الشهري", "للإيجار السنوي", "للإيجار السياحي"].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => handleSelect("realEstatePurpose", p)}
                className={`px-4 py-2.5 rounded-xl text-xs font-black border transition cursor-pointer ${
                  formData.realEstatePurpose === p ? "bg-emerald-600 text-white border-emerald-600 shadow-md" : "bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-xs font-black text-slate-800 block">نوع العقار :</label>
          <div className="flex flex-wrap gap-2">
            {["شقة سكنية", "فيلا / منزل مستقل", "محل تجاري / مكتب", "أرض / مزرعة", "بناء كامل"].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => handleSelect("realEstateType", t)}
                className={`px-4 py-2.5 rounded-xl text-xs font-black border transition cursor-pointer ${
                  formData.realEstateType === t ? "bg-emerald-600 text-white border-emerald-600 shadow-md" : "bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
        <div className="space-y-2">
          <label className="text-xs font-black text-slate-800 block">المساحة الصافية (متر مربع m²) :</label>
          <input
            type="number"
            value={formData.areaSize || ""}
            onChange={(e) => updateField("areaSize", e.target.value)}
            placeholder="مثال: 140"
            className="w-full h-13 rounded-2xl px-4 border-2 border-slate-300 font-black text-sm outline-none"
          />
        </div>

        <div className="space-y-3">
          <label className="text-xs font-black text-slate-800 block">عدد الغرف والموزع :</label>
          <div className="flex flex-wrap gap-2">
            {["1+0 (استوديو)", "1+1", "2+1", "3+1", "4+1", "5+1 فأكثر"].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => handleSelect("roomCount", r)}
                className={`px-3 py-2 rounded-xl text-xs font-black border transition cursor-pointer ${
                  formData.roomCount === r ? "bg-emerald-600 text-white border-emerald-600 shadow-md" : "bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-slate-100">
        <div className="space-y-3">
          <label className="text-xs font-black text-slate-800 block">نوع الملكية / الطابو :</label>
          <div className="flex flex-col gap-1.5">
            {["طابو أخضر (سند ملكية)", "حكم محكمة", "طابو أسهم", "وكالة كاتب عدل"].map((o) => (
              <button
                key={o}
                type="button"
                onClick={() => handleSelect("ownershipType", o)}
                className={`p-2.5 rounded-xl text-xs font-black border text-right transition cursor-pointer ${
                  formData.ownershipType === o ? "bg-emerald-600 text-white border-emerald-600" : "bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >
                {o}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-xs font-black text-slate-800 block">حالة الفرش :</label>
          <div className="flex flex-col gap-1.5">
            {["مفروش بالكامل (ديلوكس)", "نصف مفروش", "غير مفروش (على العظم)"].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => handleSelect("furnishingStatus", f)}
                className={`p-2.5 rounded-xl text-xs font-black border text-right transition cursor-pointer ${
                  formData.furnishingStatus === f ? "bg-emerald-600 text-white border-emerald-600" : "bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-xs font-black text-slate-800 block">الطابق :</label>
          <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto">
            {["أرضي", "طابق 1", "طابق 2", "طابق 3", "طابق 4", "طابق 5 فأعلى", "دوبلكس / روف"].map((fl) => (
              <button
                key={fl}
                type="button"
                onClick={() => handleSelect("floorLevel", fl)}
                className={`px-3 py-2 rounded-xl text-xs font-black border transition cursor-pointer ${
                  formData.floorLevel === fl ? "bg-emerald-600 text-white border-emerald-600" : "bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >
                {fl}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}