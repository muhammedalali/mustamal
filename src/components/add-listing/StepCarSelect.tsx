"use client";

import React from "react";
import { Search, ChevronLeft, CarFront, Plus, Check } from "lucide-react";
import { useListing } from "@/context/ListingContext";
import { carSubCategories, displayedYears } from "@/data/categoryFields";
import { CarBrandItem, CarModelItem } from "@/data/carData";

export default function StepCarSelect() {
  const {
    currentStep,
    formData,
    updateField,
    triggerSuccessLaser,
    handleProceedToNext,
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
  } = useListing();

  // معالجة الضغط والانتقال للنوع الفرعي
  const handleSubCategorySelect = (subTitle: string) => {
    if (formData.subCategory === subTitle) {
      handleProceedToNext();
    } else {
      updateField("subCategory", subTitle);
      triggerSuccessLaser();
    }
  };

  // معالجة الضغط والانتقال للماركة
  const handleBrandSelect = (brand: CarBrandItem) => {
    if (formData.brandKey === brand.id) {
      setBrandSearch("");
      handleProceedToNext();
    } else {
      updateField("brandKey", brand.id);
      updateField("brand", brand.nameAr);
      triggerSuccessLaser();
    }
  };

  // معالجة الضغط والانتقال للموديل
  const handleModelSelect = (m: CarModelItem) => {
    if (formData.modelKey === m.en) {
      setModelSearch("");
      handleProceedToNext();
    } else {
      updateField("modelKey", m.en);
      updateField("model", m.ar);
      triggerSuccessLaser();
    }
  };

  // معالجة الضغط والانتقال لسنة الصنع
  const handleYearSelect = (yr: string) => {
    setShowCustomYearInput(false);
    setCustomYearError("");
    if (formData.year === yr) {
      handleProceedToNext();
    } else {
      updateField("year", yr);
      triggerSuccessLaser();
    }
  };

  const handleCustomYearChange = (val: string) => {
    const num = parseInt(val, 10);
    updateField("year", val);
    if (!val) {
      setCustomYearError("");
      return;
    }
    if (isNaN(num) || num < 1970 || num > 1998) {
      setCustomYearError("يرجى إدخال سنة صحيحة بين 1970 و 1998");
    } else {
      setCustomYearError("");
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* 1. الفئة الفرعية للسيارة */}
      {currentStep === 1 && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-7 border-2 border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <h2 className="text-lg font-black text-slate-950">اختر الفئة الفرعية للمركبة</h2>
              <p className="text-xs font-bold text-slate-400 mt-0.5">اضغط مرة للتحديد، أو مرتين للمتابعة</p>
            </div>
            <span className="text-xs font-black text-blue-600 bg-blue-50 px-3 py-1.5 rounded-xl border border-blue-200">المركبات</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {carSubCategories.map((sub) => {
              const isSelected = formData.subCategory === sub.title;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => handleSubCategorySelect(sub.title)}
                  className={`p-6 rounded-3xl border-2 font-black text-sm text-right flex justify-between items-center transition-all cursor-pointer active:scale-98 ${
                    isSelected
                      ? "bg-emerald-50 text-emerald-950 border-emerald-500 shadow-md ring-4 ring-emerald-400/20"
                      : "bg-white border-slate-200 hover:border-blue-400 text-slate-900 shadow-xs"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <ChevronLeft className={`w-5 h-5 ${isSelected ? "text-emerald-600" : "text-slate-300"}`} />
                    {isSelected && <Check className="w-4 h-4 text-emerald-600 stroke-[3]" />}
                  </div>
                  <span>{sub.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. ماركة السيارة مع البحث */}
      {currentStep === 2 && (
        <div className="space-y-6">
          <div className="sticky top-20 z-20 bg-white/95 backdrop-blur-md rounded-3xl p-5 sm:p-6 border-2 border-slate-300 shadow-md space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black text-slate-950">اختر ماركة السيارة</h2>
              <span className="text-xs font-bold text-slate-400">{filteredBrands.length} ماركة متاحة</span>
            </div>
            
            <div className="relative">
              <Search className="w-5 h-5 absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              <input
                type="text"
                value={brandSearch}
                onChange={(e) => setBrandSearch(e.target.value)}
                placeholder="ابحث عن الماركة (تويوتا، كيا، نيسان، هيونداي، بي واي دي...)"
                className="w-full h-13 bg-white rounded-2xl pr-12 pl-4 border-2 border-slate-300 focus:border-[#00aaff] text-sm font-black text-slate-900 outline-none shadow-2xs focus:ring-4 focus:ring-[#00aaff]/15 transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3.5">
            {filteredBrands.map((brand) => {
              const isSelected = formData.brandKey === brand.id;
              return (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() => handleBrandSelect(brand)}
                  className={`flex items-center justify-between p-4 rounded-2xl border-2 font-black text-xs transition-all cursor-pointer active:scale-98 ${
                    isSelected
                      ? "bg-emerald-50 text-emerald-950 border-emerald-500 shadow-md ring-4 ring-emerald-400/20"
                      : "bg-white border-slate-200 hover:border-[#00aaff] text-slate-800 shadow-2xs hover:bg-slate-50"
                  }`}
                >
                  <span className="truncate">{brand.nameAr}</span>
                  <CarFront className={`w-5 h-5 shrink-0 ${isSelected ? "text-emerald-600" : "text-slate-400"}`} />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. موديل السيارة مع البحث */}
      {currentStep === 3 && (
        <div className="space-y-6">
          <div className="sticky top-20 z-20 bg-white/95 backdrop-blur-md rounded-3xl p-5 sm:p-6 border-2 border-slate-300 shadow-md space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-400 block">الماركة المختارة:</span>
                <h2 className="text-base font-black text-slate-950 mt-0.5">{formData.brand}</h2>
              </div>
              <span className="text-xs font-black text-blue-600 bg-blue-50 px-3 py-1.5 rounded-xl border border-blue-200">اختر الموديل</span>
            </div>

            <div className="relative">
              <Search className="w-5 h-5 absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              <input
                type="text"
                value={modelSearch}
                onChange={(e) => setModelSearch(e.target.value)}
                placeholder={`ابحث في موديلات ${formData.brand}...`}
                className="w-full h-13 bg-white rounded-2xl pr-12 pl-4 border-2 border-slate-300 focus:border-[#00aaff] text-sm font-black text-slate-900 outline-none shadow-2xs focus:ring-4 focus:ring-[#00aaff]/15 transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredModels.map((m) => {
              const isSelected = formData.modelKey === m.en;
              return (
                <button
                  key={m.en}
                  type="button"
                  onClick={() => handleModelSelect(m)}
                  className={`p-4 rounded-2xl border-2 font-black text-sm text-right flex justify-between items-center transition-all cursor-pointer active:scale-98 ${
                    isSelected
                      ? "bg-emerald-50 text-emerald-950 border-emerald-500 shadow-md ring-4 ring-emerald-400/20"
                      : "bg-white border-slate-200 hover:border-[#00aaff] text-slate-900 shadow-2xs hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <ChevronLeft className={`w-4 h-4 ${isSelected ? "text-emerald-600" : "text-slate-300"}`} />
                    {isSelected && <Check className="w-4 h-4 text-emerald-600 stroke-[3]" />}
                  </div>
                  <div>
                    <div className="text-sm font-black">{m.ar}</div>
                    <div className={`text-xs font-bold mt-0.5 ${isSelected ? "text-emerald-700" : "text-slate-400"}`}>{m.en}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 4. سنة الصنع مع زر إضافة تاريخ */}
      {currentStep === 4 && (
        <div className="bg-white rounded-3xl p-7 border-2 border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <span className="text-xs font-bold text-slate-400 block">{formData.brand} - {formData.model}</span>
              <h2 className="text-lg font-black text-slate-950 mt-0.5">حدد سنة الصنع</h2>
            </div>
            <span className="text-xs font-bold text-slate-400">اضغط مرتين للمتابعة السريعة</span>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 gap-3">
            {displayedYears.map((yr) => {
              const isSelected = formData.year === yr && !showCustomYearInput;
              return (
                <button
                  key={yr}
                  type="button"
                  onClick={() => handleYearSelect(yr)}
                  className={`py-3.5 rounded-2xl text-xs font-black border-2 transition-all cursor-pointer active:scale-95 ${
                    isSelected
                      ? "bg-emerald-600 text-white border-emerald-600 shadow-md ring-4 ring-emerald-400/20"
                      : "bg-white border-slate-200 hover:border-blue-400 text-slate-800 shadow-2xs hover:bg-slate-50"
                  }`}
                >
                  {yr}
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t-2 border-slate-100 space-y-3">
            <button
              type="button"
              onClick={() => {
                setShowCustomYearInput(!showCustomYearInput);
                updateField("year", "");
              }}
              className={`text-xs font-black px-4 py-2.5 rounded-xl border-2 transition flex items-center gap-2 cursor-pointer ${
                showCustomYearInput
                  ? "bg-blue-50 text-[#00aaff] border-[#00aaff]"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              <Plus className="w-4 h-4" />
              <span>إضافة تاريخ قديم (قبل 1999)</span>
            </button>

            {showCustomYearInput && (
              <div className="space-y-2 animate-in fade-in">
                <label className="text-xs font-black text-slate-700 block">اكتب سنة الصنع (بين 1970 و 1998) :</label>
                <input
                  type="number"
                  min={1970}
                  max={1998}
                  value={formData.year}
                  onChange={(e) => handleCustomYearChange(e.target.value)}
                  placeholder="مثال: 1985"
                  className="w-full sm:w-60 h-13 bg-white rounded-2xl px-4 border-2 border-slate-300 focus:border-[#00aaff] text-sm font-black outline-none shadow-xs"
                />
                {customYearError && <div className="text-xs font-black text-rose-500">{customYearError}</div>}
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}