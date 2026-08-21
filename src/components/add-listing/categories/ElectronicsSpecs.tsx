"use client";

import React from "react";
import { Laptop } from "lucide-react";
import { useListing } from "@/context/ListingContext";

export default function ElectronicsSpecs() {
  const { formData, updateField, triggerSuccessLaser } = useListing();

  const handleSelect = (field: string, value: string) => {
    updateField(field, value);
    triggerSuccessLaser();
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200 shadow-sm space-y-7 animate-in fade-in duration-200">
      <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
        <Laptop className="w-6 h-6 text-indigo-600" />
        <div>
          <h2 className="text-lg font-black text-slate-900">مواصفات الجهاز الإلكتروني</h2>
          <p className="text-xs font-bold text-slate-400">حدد النوع، الذاكرة، الرام، وحالة الجهاز</p>
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-xs font-black text-slate-800 block">نوع الجهاز :</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {[
            { id: "phones", title: "هواتف ذكية وتابلت" },
            { id: "laptops", title: "حواسيب ولابتوب" },
            { id: "tv", title: "شاشات وتلفزيونات" },
            { id: "appliances", title: "أجهزة كهربائية ومنزلية" },
            { id: "gaming", title: "ألعاب وبلايستيشن" },
            { id: "cameras", title: "كاميرات وتصوير" },
          ].map((sub) => (
            <button
              key={sub.id}
              type="button"
              onClick={() => handleSelect("electronicsSubCategory", sub.id)}
              className={`p-3.5 rounded-2xl text-xs font-black border transition cursor-pointer ${
                formData.electronicsSubCategory === sub.id ? "bg-indigo-600 text-white border-indigo-600 shadow-md" : "bg-slate-50 text-slate-700 border-slate-200"
              }`}
            >
              {sub.title}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
        <div className="space-y-3">
          <label className="text-xs font-black text-slate-800 block">سعة التخزين الداخلي :</label>
          <div className="flex flex-wrap gap-2">
            {["64 GB", "128 GB", "256 GB", "512 GB", "1 TB", "2 TB"].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => handleSelect("storageCapacity", st)}
                className={`px-3.5 py-2 rounded-xl text-xs font-black border transition cursor-pointer ${
                  formData.storageCapacity === st ? "bg-indigo-600 text-white border-indigo-600 shadow-xs" : "bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-xs font-black text-slate-800 block">حجم الذاكرة (RAM) :</label>
          <div className="flex flex-wrap gap-2">
            {["4 GB", "6 GB", "8 GB", "12 GB", "16 GB", "32 GB"].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => handleSelect("ramSize", r)}
                className={`px-3.5 py-2 rounded-xl text-xs font-black border transition cursor-pointer ${
                  formData.ramSize === r ? "bg-indigo-600 text-white border-indigo-600 shadow-xs" : "bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}