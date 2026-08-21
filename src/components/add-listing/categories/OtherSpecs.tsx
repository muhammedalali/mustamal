"use client";

import React from "react";
import { HelpCircle } from "lucide-react";
import { useListing } from "@/context/ListingContext";
import { generalItemConditions } from "@/data/categoryFields";

export default function OtherSpecs() {
  const { formData, updateField, triggerSuccessLaser } = useListing();

  const handleSelect = (val: string) => {
    updateField("itemCondition", val);
    triggerSuccessLaser();
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200 shadow-sm space-y-6 animate-in fade-in duration-200">
      <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
        <HelpCircle className="w-6 h-6 text-slate-700" />
        <h2 className="text-lg font-black text-slate-900">حالة السلعة العامة</h2>
      </div>

      <div className="space-y-3">
        <label className="text-xs font-black text-slate-800 block">حدد حالة القطعة أو السلعة المعروضة :</label>
        <div className="flex flex-wrap gap-2">
          {generalItemConditions.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => handleSelect(c)}
              className={`px-4 py-2.5 rounded-xl text-xs font-black border transition cursor-pointer ${
                formData.itemCondition === c ? "bg-emerald-600 text-white border-emerald-600 shadow-md" : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}