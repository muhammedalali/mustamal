"use client";

import React from "react";
import { useListing } from "@/context/ListingContext";
import { Check } from "lucide-react";

export default function HeaderAndSteps() {
  const { currentStep, formData } = useListing();

  if (!formData.category || currentStep <= 0) {
    return null;
  }

  // خريطة تحويل دقيقة إلى 7 خطوات رئيسية شاملة المعاينة
  const getMappedStep = (step: number) => {
    if (step >= 1 && step <= 4) return 1; // 1. تحديد بيانات المركبة
    if (step === 5) return 2;             // 2. المواصفات الفنية والميكانيكية
    if (step === 6) return 3;             // 3. التجهيزات والمميزات الإضافية
    if (step === 7 || step === 8) return 4; // 4. تفاصيل ومواصفات الإعلان والسعر
    if (step === 9) return 5;             // 5. المكان والتواصل
    if (step === 10) return 6;            // 6. صور الإعلان والوسائط
    if (step >= 11) return 7;             // 7. المعاينة النهائية والنشر
    return 1;
  };

  const activeMappedStep = getMappedStep(currentStep);
  const totalSteps = 7;
  const progressPercentage = Math.min(Math.round((activeMappedStep / totalSteps) * 100), 100);

  return (
    <div className="w-full bg-white rounded-2xl border-2 border-slate-200 p-4 shadow-xs font-sans mb-6 animate-in fade-in duration-300" dir="rtl">
      <div className="relative w-full h-2 bg-slate-100 rounded-full border border-slate-200 overflow-hidden p-0.5 mb-4">
        <div
          className="h-full bg-gradient-to-l from-[#00aaff] to-emerald-500 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      <div className="flex items-center justify-between gap-2 overflow-x-auto py-1 px-1 no-scrollbar">
        {Array.from({ length: totalSteps }, (_, index) => {
          const stepNumber = index + 1;
          const isCompleted = activeMappedStep > stepNumber;
          const isCurrent = activeMappedStep === stepNumber;

          return (
            <div key={stepNumber} className="flex items-center justify-center shrink-0 select-none">
              <div
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 flex items-center justify-center text-xs font-black transition-all duration-300 ${
                  isCompleted
                    ? "bg-emerald-500 border-emerald-500 text-white shadow-xs"
                    : isCurrent
                    ? "bg-[#00aaff] border-[#00aaff] text-white shadow-md ring-4 ring-sky-100 scale-105"
                    : "bg-white border-slate-300 text-slate-400"
                }`}
              >
                {isCompleted ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : stepNumber}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}