"use client";

import React, { useMemo } from "react";
import { 
  Filter, 
  X, 
  RotateCcw, 
  MapPin, 
  ChevronDown, 
  Grid3X3, 
  LayoutList, 
  Rows3 
} from "lucide-react";

interface FiltersToolbarProps {
  selectedCategory: string;
  setSelectedCategory: (val: string) => void;
  selectedCity: string;
  setSelectedCity: (val: string) => void;
  selectedSubItem: string;
  setSelectedSubItem: (val: string) => void;
  activeFiltersCount: number;
  onResetFilters: () => void;
  onOpenFilterModal: () => void;
  onOpenCityDrawer: () => void;
  sortBy: "newest" | "oldest" | "price_low" | "price_high";
  setSortBy: (val: "newest" | "oldest" | "price_low" | "price_high") => void;
  viewLayout: "grid" | "list" | "classic";
  setViewLayout: (val: "grid" | "list" | "classic") => void;
  setExpandedCategory?: (val: string | null) => void;
}

export default function FiltersToolbar({
  selectedCategory,
  setSelectedCategory,
  selectedCity,
  setSelectedCity,
  selectedSubItem,
  setSelectedSubItem,
  activeFiltersCount,
  onResetFilters,
  onOpenFilterModal,
  onOpenCityDrawer,
  sortBy,
  setSortBy,
  viewLayout,
  setViewLayout,
  setExpandedCategory,
}: FiltersToolbarProps) {
  
  const currentSortLabel = useMemo(() => {
    switch (sortBy) {
      case "newest":
        return "الأحدث أولاً";
      case "oldest":
        return "الأقدم أولاً";
      case "price_low":
        return "السعر: الأقل للأعلى";
      case "price_high":
        return "السعر: الأعلى للأقل";
      default:
        return "الترتيب";
    }
  }, [sortBy]);

  return (
    <div className="bg-[#f8fafc] border-b border-slate-200/90 py-2.5 shadow-2xs w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-3">
        
        {/* الشارات النشطة للفلاتر المحددة */}
        <div className="flex flex-wrap items-center gap-2">
          {selectedCategory !== "all" && (
            <span className="h-8.5 inline-flex items-center text-[11px] font-black bg-blue-50 text-blue-700 border border-blue-200 px-2.5 rounded-lg shadow-2xs gap-1.5">
              {selectedCategory}
              <X 
                className="w-3 h-3 cursor-pointer hover:text-red-600" 
                onClick={() => {
                  setSelectedCategory("all");
                  if (setExpandedCategory) setExpandedCategory(null);
                }} 
              />
            </span>
          )}

          {selectedCity !== "كل المحافظات" && (
            <span className="h-8.5 inline-flex items-center text-[11px] font-black bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 rounded-lg shadow-2xs gap-1.5">
              {selectedCity}
              <X 
                className="w-3 h-3 cursor-pointer hover:text-red-600" 
                onClick={() => setSelectedCity("كل المحافظات")} 
              />
            </span>
          )}

          {selectedSubItem !== "all" && (
            <span className="h-8.5 inline-flex items-center text-[11px] font-black bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 rounded-lg shadow-2xs gap-1.5">
              {selectedSubItem}
              <X 
                className="w-3 h-3 cursor-pointer hover:text-red-600" 
                onClick={() => setSelectedSubItem("all")} 
              />
            </span>
          )}

          {activeFiltersCount > 0 && (
            <button
              type="button"
              onClick={onResetFilters}
              className="h-8.5 inline-flex items-center text-[11px] font-black text-rose-600 hover:underline gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>إعادة ضبط</span>
            </button>
          )}
        </div>

        {/* أزرار الفلترة والترتيب وتنسيق العرض */}
        <div className="flex items-center gap-2 mr-auto md:mr-0">
          
          {/* زر الفلاتر المتقدمة (كمبيوتر) */}
          <button
            type="button"
            onClick={onOpenFilterModal}
            className="hidden md:flex h-8.5 items-center gap-1.5 px-3 rounded-lg bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 text-[11px] font-black transition cursor-pointer shadow-2xs active:scale-95 shrink-0"
          >
            <Filter className="w-3.5 h-3.5 text-[#00aaff]" />
            <span>فلاتر متطورة</span>
            {activeFiltersCount > 0 && (
              <span className="w-3.5 h-3.5 rounded-full bg-[#00aaff] text-white text-[9px] flex items-center justify-center font-black">
                {activeFiltersCount}
              </span>
            )}
          </button>

          {/* زر اختيار المدينة (موبايل) */}
          <button
            type="button"
            onClick={onOpenCityDrawer}
            className="md:hidden h-8.5 flex items-center gap-1.5 px-3 rounded-lg bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 text-[11px] font-black transition cursor-pointer shadow-2xs active:scale-95 shrink-0"
          >
            <MapPin className="w-3.5 h-3.5 text-emerald-600" />
            <span className="truncate max-w-[90px]">
              {selectedCity === "كل المحافظات" ? "الموقع" : selectedCity}
            </span>
          </button>

          {/* قائمة الترتيب المنسدلة */}
          <div className="h-8.5 relative flex items-center gap-1.5 bg-white px-3 rounded-lg border border-slate-200 text-slate-800 text-[11px] font-black shadow-2xs hover:bg-slate-50 transition cursor-pointer shrink-0">
            <span className="truncate max-w-[110px] sm:max-w-[130px] pointer-events-none">
              {currentSortLabel}
            </span>
            <ChevronDown className="w-3 h-3 text-slate-400 shrink-0 pointer-events-none" />
            
            <select
              value={sortBy}
              onChange={(e: any) => setSortBy(e.target.value)}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer text-[11px] font-black"
            >
              <option value="newest">الأحدث أولاً</option>
              <option value="oldest">الأقدم أولاً</option>
              <option value="price_low">السعر: الأقل للأعلى</option>
              <option value="price_high">السعر: الأعلى للأقل</option>
            </select>
          </div>

          {/* أزرار نمط العرض (شبكي / كلاسيكي / قائمة) */}
          <div className="h-8.5 flex items-center bg-white p-0.5 rounded-lg border border-slate-200 shadow-2xs shrink-0">
            <button
              type="button"
              onClick={() => setViewLayout("grid")}
              className={`h-full px-2 rounded-md transition cursor-pointer flex items-center justify-center ${
                viewLayout === "grid" ? "bg-slate-100 text-[#00aaff]" : "text-slate-400 hover:text-slate-600"
              }`}
              title="عرض شبكي"
            >
              <Grid3X3 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewLayout("list")}
              className={`h-full px-2 rounded-md transition cursor-pointer flex items-center justify-center ${
                viewLayout === "list" ? "bg-slate-100 text-[#00aaff]" : "text-slate-400 hover:text-slate-600"
              }`}
              title="عرض قائمة"
            >
              <LayoutList className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewLayout("classic")}
              className={`h-full px-2 rounded-md transition cursor-pointer flex items-center justify-center ${
                viewLayout === "classic" ? "bg-slate-100 text-[#00aaff]" : "text-slate-400 hover:text-slate-600"
              }`}
              title="عرض كلاسيكي"
            >
              <Rows3 className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}