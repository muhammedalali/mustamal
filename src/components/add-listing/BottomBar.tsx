"use client";

import React from "react";
import { ArrowRight, ChevronsLeft } from "lucide-react";
import { useListing } from "@/context/ListingContext";

export default function BottomBar() {
  const { currentStep, handleStepBack, handleProceedToNext, setIsSubmitted } = useListing();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-xl border-t border-slate-200 py-3 px-4 shadow-md">
      <div className="w-full max-w-4xl mx-auto flex items-center justify-between gap-3">
        {currentStep > 0 && (
          <button
            type="button"
            onClick={handleStepBack}
            className="inline-flex items-center gap-1 text-xs font-black text-slate-700 bg-slate-100 hover:bg-slate-200 px-4 py-3 rounded-2xl border border-slate-300 shadow-2xs cursor-pointer active:scale-95 transition"
          >
            <ArrowRight className="w-4 h-4" />
            <span>السابق</span>
          </button>
        )}

        <button
          type="button"
          onClick={currentStep === 10 ? () => setIsSubmitted(true) : handleProceedToNext}
          className="flex-1 py-3.5 px-6 rounded-2xl font-black text-sm bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-md transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>{currentStep === 10 ? "تأكيد ونشر الإعلان الآن" : "متابعة للخطوة التالية"}</span>
          <ChevronsLeft className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}