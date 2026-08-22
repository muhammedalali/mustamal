"use client";

import React, { useState, useEffect, useRef } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { useListing } from "@/context/ListingContext";
import TopToast from "@/components/add-listing/TopToast";

export default function BottomBar() {
  const { currentStep, handleProceedToNext, handleStepBack, setIsSubmitted, setCurrentStep, formData, contactMethod } = useListing();
  const [toastMessage, setToastMessage] = useState("");
  const [isToastOpen, setIsToastOpen] = useState(false);
  const activeErrorTarget = useRef<string | null>(null);

  const isSelectionStep = currentStep >= 0 && currentStep <= 4;

  const handleFinalSubmit = () => {
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const clearAllHighlights = () => {
    setIsToastOpen(false);
    activeErrorTarget.current = null;
    const errorInputs = document.querySelectorAll(".is-invalid-input");
    errorInputs.forEach((el) => {
      el.classList.remove(
        "is-invalid-input",
        "!ring-4", 
        "!ring-rose-500", 
        "!border-rose-500", 
        "!bg-rose-50",
        "!text-rose-950"
      );
    });
  };

  // مراقبة أوتوماتيكية ذكية لتغيرات البيانات (تتفاعل فور اختيار المحافظة، إضافة الصور، أو الكتابة)
  useEffect(() => {
    if (!isToastOpen || !activeErrorTarget.current) return;

    const targetKey = activeErrorTarget.current;

    // 1. مراقبة استكمال عنوان الإعلان أو السعر
    if (targetKey === "title" && formData.title && String(formData.title).trim() !== "") {
      clearAllHighlights();
    } else if (targetKey === "price" && formData.price && String(formData.price).trim() !== "") {
      clearAllHighlights();
    }
    // 2. مراقبة استكمال أرقام التواصل
    else if (targetKey === "contactPhone" && formData.contactPhone && String(formData.contactPhone).trim() !== "") {
      clearAllHighlights();
    } else if (targetKey === "contactWhatsapp" && formData.contactWhatsapp && String(formData.contactWhatsapp).trim() !== "") {
      clearAllHighlights();
    }
    // 3. مراقبة اختيار المحافظة ف فور النقر على الكرت
    else if (targetKey === "cityContainer" && formData.city && String(formData.city).trim() !== "") {
      clearAllHighlights();
    }
    // 4. مراقبة إرفاق الصور فور اختيار أول صورة
    else if (targetKey === "images" && formData.images && formData.images.length > 0) {
      clearAllHighlights();
    }
  }, [formData, isToastOpen]);

  const findExactTargetInput = (targetType: string): HTMLElement | null => {
    if (targetType === "title") {
      return (
        document.getElementById("title") ||
        document.querySelector('input[name="title"]') ||
        document.querySelector('input[placeholder*="عنوان"]') ||
        document.querySelector('input[type="text"]')
      ) as HTMLElement;
    }

    if (targetType === "price") {
      return (
        document.getElementById("price") ||
        document.querySelector('input[name="price"]') ||
        document.querySelector('input[type="number"]') ||
        document.querySelector('input[placeholder*="سعر"]') ||
        document.querySelector('input[placeholder*="السعر"]')
      ) as HTMLElement;
    }

    if (targetType === "contactPhone") {
      return (
        document.getElementById("contactPhone") ||
        document.querySelector('input[name="contactPhone"]') ||
        document.querySelector('input[placeholder*="اتصال"]') ||
        document.querySelectorAll('input[type="text"]')[0]
      ) as HTMLElement;
    }

    if (targetType === "contactWhatsapp") {
      return (
        document.getElementById("contactWhatsapp") ||
        document.querySelector('input[name="contactWhatsapp"]') ||
        document.querySelector('input[placeholder*="واتساب"]') ||
        document.querySelector('input[placeholder*="الواتساب"]') ||
        document.querySelectorAll('input[type="text"]')[1]
      ) as HTMLElement;
    }

    if (targetType === "cityContainer") {
      return (
        document.getElementById("cityContainer") ||
        document.querySelector('[id*="city"]') ||
        document.querySelector('[class*="city"]')
      ) as HTMLElement;
    }

    if (targetType === "images") {
      return (
        document.getElementById("media-upload-area") ||
        document.querySelector('[class*="dropzone"]') ||
        document.querySelector('input[type="file"]')?.parentElement
      ) as HTMLElement;
    }

    return null;
  };

  const highlightAndScrollToInput = (targetType: string, message: string) => {
    clearAllHighlights();

    setTimeout(() => {
      setToastMessage(message);
      setIsToastOpen(true);
      activeErrorTarget.current = targetType;

      const target = findExactTargetInput(targetType);

      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });

        target.classList.add(
          "is-invalid-input",
          "!ring-4", 
          "!ring-rose-500", 
          "!border-rose-500", 
          "!bg-rose-50",
          "!text-rose-950",
          "transition-all",
          "duration-300"
        );

        if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") {
          target.focus();
        }

        // تنظيف عند أحداث الكتابة اللحظية
        const handleInteractionClean = () => {
          clearAllHighlights();
          target.removeEventListener("input", handleInteractionClean);
          target.removeEventListener("change", handleInteractionClean);
        };

        target.addEventListener("input", handleInteractionClean);
        target.addEventListener("change", handleInteractionClean);
      }
    }, 100);
  };

  const validateStep = (): boolean => {
    // 1. تفاصيل الإعلان والسعر
    if (currentStep === 8) {
      if (!formData.title || String(formData.title).trim() === "") {
        highlightAndScrollToInput("title", "يرجى كتابة عنوان الإعلان الرئيسي");
        return false;
      }
      if (!formData.price || String(formData.price).trim() === "") {
        highlightAndScrollToInput("price", "يرجى إدخال سعر البيع المطلوب");
        return false;
      }
    }

    // 2. المكان والتواصل
    if (currentStep === 9) {
      if (contactMethod === "phone") {
        if (!formData.contactPhone || String(formData.contactPhone).trim() === "") {
          highlightAndScrollToInput("contactPhone", "يرجى كتابة رقم الهاتف للاتصال");
          return false;
        }
      }

      if (contactMethod === "whatsapp") {
        if (!formData.contactWhatsapp || String(formData.contactWhatsapp).trim() === "") {
          highlightAndScrollToInput("contactWhatsapp", "يرجى كتابة رقم الواتساب المباشر");
          return false;
        }
      }

      if (contactMethod === "both") {
        if (!formData.contactPhone || String(formData.contactPhone).trim() === "") {
          highlightAndScrollToInput("contactPhone", "يرجى كتابة رقم الهاتف للاتصال");
          return false;
        }
        if (!formData.contactWhatsapp || String(formData.contactWhatsapp).trim() === "") {
          highlightAndScrollToInput("contactWhatsapp", "يرجى كتابة رقم الواتساب المباشر");
          return false;
        }
      }

      if (!formData.city || String(formData.city).trim() === "") {
        highlightAndScrollToInput("cityContainer", "يرجى اختيار المحافظة / المدينة التي تتواجد فيها السلعة");
        return false;
      }
    }

    // 3. صور الإعلان
    if (currentStep === 10) {
      if (!formData.images || formData.images.length === 0) {
        highlightAndScrollToInput("images", "يرجى إرفاق صورة واحدة على الأقل للمركبة");
        return false;
      }
    }

    clearAllHighlights();
    return true;
  };

  const onNextClick = () => {
    if (!validateStep()) return;

    if (currentStep === 5 || currentStep === 6) {
      setCurrentStep(8);
    } else if (currentStep === 8) {
      setCurrentStep(9);
    } else if (currentStep === 9) {
      setCurrentStep(10);
    } else if (currentStep === 10) {
      setCurrentStep(11);
    } else {
      handleProceedToNext();
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onBackClick = () => {
    clearAllHighlights();

    if (currentStep === 11) {
      setCurrentStep(10);
    } else if (currentStep === 10) {
      setCurrentStep(9);
    } else if (currentStep === 9) {
      setCurrentStep(8);
    } else if (currentStep === 8) {
      setCurrentStep(6);
    } else {
      handleStepBack();
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <TopToast
        isOpen={isToastOpen}
        message={toastMessage}
        onClose={() => clearAllHighlights()}
      />

      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-200/80 p-3 sm:p-4 z-40 shadow-lg" dir="rtl">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
          {currentStep > 0 ? (
            <button
              type="button"
              onClick={onBackClick}
              className="flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-slate-200 hover:border-slate-300 bg-slate-50 text-slate-700 font-black text-xs sm:text-sm transition cursor-pointer active:scale-95"
            >
              <ArrowRight className="w-4 h-4" />
              <span>رجوع</span>
            </button>
          ) : (
            <div />
          )}

          {!isSelectionStep && (
            <div>
              {currentStep >= 11 ? (
                <button
                  type="button"
                  onClick={handleFinalSubmit}
                  className="flex items-center gap-2 px-7 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm transition cursor-pointer shadow-md active:scale-95 animate-bounce"
                >
                  <span>نشر الإعلان الآن</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onNextClick}
                  className="flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#00aaff] hover:bg-[#0095e0] text-white font-black text-sm transition cursor-pointer shadow-md active:scale-95"
                >
                  <span>
                    {currentStep === 10 ? "المعاينة قبل النشر" : "المتابعة للخطوة التالية"}
                  </span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}