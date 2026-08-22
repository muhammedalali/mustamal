"use client";

import React, { useState } from "react";
import { ChevronLeft, Search, Mic } from "lucide-react";
import { useListing } from "@/context/ListingContext";
import { MAIN_CATEGORIES } from "@/data/categoryFields";

export default function StepCategory() {
  const { updateField, setCurrentStep, triggerSuccessLaser } = useListing();
  const [searchTerm, setSearchTerm] = useState("");

  const handleSelectCategory = (title: string) => {
    updateField("category", title);
    triggerSuccessLaser();

    if (title === "سيارات ومركبات") {
      setCurrentStep(1);
    } else {
      updateField("brand", "");
      updateField("model", "");
      updateField("year", "");
      setCurrentStep(5);
    }
  };

  const filteredCategories = MAIN_CATEGORIES.filter((cat) =>
    cat.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden animate-in fade-in duration-200" dir="rtl">
      
      {/* البحث بالكلمة */}
      <div className="p-4 sm:p-5 border-b border-slate-100 space-y-3">
        <h3 className="text-sm font-black text-slate-900">البحث عن الفئة :</h3>
        <div className="relative flex items-center">
          <Search className="w-5 h-5 absolute right-3.5 text-slate-400 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="مثال: سيارات، أريكة، جاكيت..."
            className="w-full h-12 bg-white rounded-xl pr-11 pl-10 border border-slate-300 focus:border-[#00aaff] text-sm font-extrabold text-slate-900 outline-none transition"
          />
          <Mic className="w-5 h-5 absolute left-3.5 text-slate-400 cursor-pointer hover:text-slate-600" />
        </div>
      </div>

      {/* قائمة الفئات الرئيسية بدون خطوط برتقالية أو عناوين زائدة */}
      <div className="p-2 sm:p-3 divide-y divide-slate-100">
        {filteredCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => handleSelectCategory(cat.title)}
            className="w-full py-4 px-3 flex items-center justify-between group cursor-pointer hover:bg-slate-50/80 rounded-xl transition-colors text-right"
          >
            <span className="text-base sm:text-lg font-black text-[#1a1a1a] group-hover:text-[#00aaff] transition-colors">
              {cat.title}
            </span>
            <ChevronLeft className="w-5 h-5 text-slate-400 group-hover:text-[#00aaff] transition-colors stroke-[2.5]" />
          </button>
        ))}
      </div>

    </div>
  );
}