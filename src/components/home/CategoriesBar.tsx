"use client";

import React, { useRef } from "react";

interface CategoriesBarProps {
  categoriesData: any[];
  selectedCategory: string;
  onSelectCategory: (catTitle: string, catId: string | null) => void;
}

export default function CategoriesBar({
  categoriesData,
  selectedCategory,
  onSelectCategory,
}: CategoriesBarProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section className="sticky top-20 z-30 bg-[#f8fafc]/95 border-b border-slate-200/90 py-2.5 shadow-2xs w-full backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div 
          ref={scrollRef}
          className="flex items-center gap-2 overflow-x-auto pb-0.5 scrollbar-none snap-x"
        >
          <button
            type="button"
            onClick={() => onSelectCategory("all", null)}
            className={`px-3.5 py-2 rounded-xl text-xs font-black border transition-all shrink-0 snap-start cursor-pointer ${
              selectedCategory === "all"
                ? "bg-[#00aaff] text-white border-[#00aaff] shadow-xs"
                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
            }`}
          >
            جميع الأقسام
          </button>

          {categoriesData.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.title;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.title, cat.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-black border transition-all shrink-0 snap-start cursor-pointer active:scale-95 ${
                  isSelected
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white hover:bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >
                <div className={`p-1 rounded-md border ${cat.bg}`}>
                  <Icon className="w-3 h-3" />
                </div>
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}