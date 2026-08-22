"use client";

import React, { useState } from "react";
import { ChevronLeft, Search, PlusCircle } from "lucide-react";
import { useListing } from "@/context/ListingContext";

export default function StepCarSelect() {
  const {
    currentStep,
    setCurrentStep,
    formData,
    updateField,
    brandSearch,
    setBrandSearch,
    modelSearch,
    setModelSearch,
    filteredBrands,
    filteredModels,
    showCustomYearInput,
    setShowCustomYearInput,
    customYearError,
    setCustomYearError,
    triggerSuccessLaser,
  } = useListing();

  const [customModelInput, setCustomModelInput] = useState("");
  const [showCustomModel, setShowCustomModel] = useState(false);

  // قائمة الفئات الفرعية المحدثة بالكامل
  const vehicleSubCategories = [
    "سيارات",
    "سيارات دفع رباعي وبيك آب",
    "شاحنات ونقل ثقيل",
    "دراجات نارية و ATV - UTV",
    "آليات زراعية",
    "قطع غيار وإكسسوارات (سيارات)",
    "قطع غيار وإكسسوارات (دفع رباعي وبيك آب)",
    "قطع غيار وإكسسوارات (شاحنات)",
    "قطع غيار وإكسسوارات (دراجات نارية)",
    "قطع غيار وإكسسوارات (آليات زراعية)"
  ];

  // 1. اختيار الفئة الفرعية
  const handleSelectSubCategory = (title: string) => {
    updateField("subCategory", title);
    triggerSuccessLaser();
    setCurrentStep(2);
  };

  // 2. اختيار الماركة
  const handleSelectBrand = (brandId: string, brandNameAr: string) => {
    updateField("brandKey", brandId);
    updateField("brand", brandNameAr);
    updateField("modelKey", "");
    updateField("model", "");
    setShowCustomModel(false);
    triggerSuccessLaser();
    setCurrentStep(3);
  };

  // 3. اختيار الموديل
  const handleSelectModel = (modelName: string) => {
    if (modelName.includes("غير مدرج") || modelName.includes("آخر")) {
      setShowCustomModel(true);
      return;
    }
    updateField("model", modelName);
    triggerSuccessLaser();
    setCurrentStep(4);
  };

  // حفظ الموديل يدوياً
  const handleSubmitCustomModel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customModelInput.trim()) return;
    updateField("model", customModelInput.trim());
    triggerSuccessLaser();
    setCurrentStep(4);
  };

  // 4. اختيار سنة الصنع
  const handleSelectYear = (yr: string) => {
    updateField("year", yr);
    triggerSuccessLaser();
    setCurrentStep(5);
  };

  const handleCustomYearSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const yrNum = parseInt(formData.year, 10);
    const currentYr = new Date().getFullYear();

    if (!formData.year || isNaN(yrNum) || yrNum < 1900 || yrNum > currentYr + 1) {
      setCustomYearError(`يرجى إدخال سنة صحيحة بين 1900 و ${currentYr + 1}`);
      return;
    }

    setCustomYearError("");
    triggerSuccessLaser();
    setCurrentStep(5);
  };

  const currentYear = new Date().getFullYear();
  const yearList = Array.from({ length: 40 }, (_, i) => String(currentYear - i));

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden animate-in fade-in duration-200" dir="rtl">
      
      {/* النافذة 1: الفئة الفرعية */}
      {currentStep === 1 && (
        <div className="p-2 sm:p-3 divide-y divide-slate-100">
          <div className="p-3 border-b border-slate-100">
            <h3 className="text-sm font-black text-slate-900">اختر نوع المركبة / القسم :</h3>
          </div>
          {vehicleSubCategories.map((catTitle, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSelectSubCategory(catTitle)}
              className="w-full py-4 px-3 flex items-center justify-between group cursor-pointer hover:bg-slate-50/80 rounded-xl transition-colors text-right"
            >
              <span className="text-base sm:text-lg font-black text-[#1a1a1a] group-hover:text-[#00aaff] transition-colors">
                {catTitle}
              </span>
              <ChevronLeft className="w-5 h-5 text-slate-400 group-hover:text-[#00aaff] transition-colors stroke-[2.5]" />
            </button>
          ))}
        </div>
      )}

      {/* النافذة 2: الماركة */}
      {currentStep === 2 && (
        <div>
          <div className="p-4 border-b border-slate-100 space-y-3">
            <h3 className="text-sm font-black text-slate-900">اختر الماركة ({formData.subCategory}) :</h3>
            <div className="relative flex items-center">
              <Search className="w-5 h-5 absolute right-3.5 text-slate-400 pointer-events-none" />
              <input
                type="text"
                value={brandSearch}
                onChange={(e) => setBrandSearch(e.target.value)}
                placeholder="ابحث عن الماركة..."
                className="w-full h-12 bg-white rounded-xl pr-11 pl-4 border border-slate-300 focus:border-[#00aaff] text-sm font-extrabold text-slate-900 outline-none transition"
              />
            </div>
          </div>

          <div className="p-2 sm:p-3 divide-y divide-slate-100 max-h-[500px] overflow-y-auto">
            {filteredBrands.map((brand: any) => (
              <button
                key={brand.id}
                type="button"
                onClick={() => handleSelectBrand(brand.id, brand.nameAr)}
                className="w-full py-3.5 px-3 flex items-center justify-between group cursor-pointer hover:bg-slate-50/80 rounded-xl transition-colors text-right"
              >
                <span className="text-base font-black text-[#1a1a1a] group-hover:text-[#00aaff] transition-colors">
                  {brand.nameAr}
                </span>
                <ChevronLeft className="w-5 h-5 text-slate-400 group-hover:text-[#00aaff] transition-colors stroke-[2.5]" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* النافذة 3: الموديل */}
      {currentStep === 3 && (
        <div>
          <div className="p-4 border-b border-slate-100 space-y-3">
            <h3 className="text-sm font-black text-slate-900">اختر الموديل ({formData.brand}) :</h3>
            <div className="relative flex items-center">
              <Search className="w-5 h-5 absolute right-3.5 text-slate-400 pointer-events-none" />
              <input
                type="text"
                value={modelSearch}
                onChange={(e) => setModelSearch(e.target.value)}
                placeholder="ابحث عن الموديل..."
                className="w-full h-12 bg-white rounded-xl pr-11 pl-4 border border-slate-300 focus:border-[#00aaff] text-sm font-extrabold text-slate-900 outline-none transition"
              />
            </div>
          </div>

          {showCustomModel ? (
            <form onSubmit={handleSubmitCustomModel} className="p-6 space-y-4">
              <label className="text-xs font-black text-slate-800 block">اكتب اسم الموديل الخاص بك يدوياً :</label>
              <input
                type="text"
                value={customModelInput}
                onChange={(e) => setCustomModelInput(e.target.value)}
                placeholder="مثال: لاند كروزر شاص، جرار ماسي فيرغسون..."
                className="w-full h-13 rounded-xl px-4 border border-slate-300 focus:border-[#00aaff] text-base font-black outline-none transition"
              />
              <button
                type="submit"
                className="w-full bg-[#00aaff] hover:bg-[#0095e0] text-white py-3.5 rounded-xl font-black text-sm transition cursor-pointer shadow-xs"
              >
                متابعة لتحديد السنة
              </button>
            </form>
          ) : (
            <div className="p-2 sm:p-3 divide-y divide-slate-100 max-h-[500px] overflow-y-auto">
              {filteredModels.map((modelName: string, idx: number) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectModel(modelName)}
                  className="w-full py-3.5 px-3 flex items-center justify-between group cursor-pointer hover:bg-slate-50/80 rounded-xl transition-colors text-right"
                >
                  <span className="text-base font-black text-[#1a1a1a] group-hover:text-[#00aaff] transition-colors">
                    {modelName}
                  </span>
                  <ChevronLeft className="w-5 h-5 text-slate-400 group-hover:text-[#00aaff] transition-colors stroke-[2.5]" />
                </button>
              ))}

              <button
                type="button"
                onClick={() => setShowCustomModel(true)}
                className="w-full py-4 px-3 flex items-center justify-between group cursor-pointer bg-blue-50/60 hover:bg-blue-100/80 rounded-xl transition-colors text-right mt-2"
              >
                <span className="text-sm font-black text-blue-700 flex items-center gap-2">
                  <PlusCircle className="w-4 h-4 text-blue-600" />
                  <span>لم تجد الموديل المطلوب؟ اضغط لكتابته يدوياً</span>
                </span>
                <ChevronLeft className="w-5 h-5 text-blue-500 stroke-[2.5]" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* النافذة 4: سنة الصنع */}
      {currentStep === 4 && (
        <div>
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-sm font-black text-slate-900">اختر سنة الصنع :</h3>
            <button
              type="button"
              onClick={() => setShowCustomYearInput(!showCustomYearInput)}
              className="text-xs font-black text-[#00aaff] hover:underline cursor-pointer"
            >
              {showCustomYearInput ? "القائمة الجاهزة" : "كتابة سنة أخرى"}
            </button>
          </div>

          {showCustomYearInput ? (
            <form onSubmit={handleCustomYearSubmit} className="p-6 space-y-4">
              <input
                type="number"
                value={formData.year}
                onChange={(e) => updateField("year", e.target.value)}
                placeholder="اكتب سنة الصنع (مثال: 1998)"
                className="w-full h-13 rounded-xl px-4 border border-slate-300 focus:border-[#00aaff] text-base font-black outline-none transition"
              />
              {customYearError && <p className="text-xs font-black text-rose-500">{customYearError}</p>}
              <button
                type="submit"
                className="w-full bg-[#00aaff] hover:bg-[#0095e0] text-white py-3.5 rounded-xl font-black text-sm transition cursor-pointer shadow-xs"
              >
                متابعة
              </button>
            </form>
          ) : (
            <div className="p-2 sm:p-3 divide-y divide-slate-100 max-h-[500px] overflow-y-auto">
              {yearList.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => handleSelectYear(yr)}
                  className="w-full py-3.5 px-3 flex items-center justify-between group cursor-pointer hover:bg-slate-50/80 rounded-xl transition-colors text-right"
                >
                  <span className="text-base font-black text-[#1a1a1a] group-hover:text-[#00aaff] transition-colors">
                    {yr}
                  </span>
                  <ChevronLeft className="w-5 h-5 text-slate-400 group-hover:text-[#00aaff] transition-colors stroke-[2.5]" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
}