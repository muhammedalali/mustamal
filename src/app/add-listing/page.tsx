"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2 } from "lucide-react";

import { ListingProvider, useListing } from "@/context/ListingContext";
import HeaderAndSteps from "@/components/add-listing/HeaderAndSteps";
import BottomBar from "@/components/add-listing/BottomBar";

import StepCategory from "@/components/add-listing/StepCategory";
import StepCarSelect from "@/components/add-listing/StepCarSelect";
import StepPricingContact from "@/components/add-listing/StepPricingContact";
import StepLocationContact from "@/components/add-listing/StepLocationContact";
import StepMediaLocation from "@/components/add-listing/StepMediaLocation";
import StepPreview from "@/components/add-listing/StepPreview";

import CarsSpecs from "@/components/add-listing/categories/CarsSpecs";
import RealEstateSpecs from "@/components/add-listing/categories/RealEstateSpecs";
import ElectronicsSpecs from "@/components/add-listing/categories/ElectronicsSpecs";
import FurnitureSpecs from "@/components/add-listing/categories/FurnitureSpecs";
import JobsSpecs from "@/components/add-listing/categories/JobsSpecs";
import ServicesSpecs from "@/components/add-listing/categories/ServicesSpecs";
import PetsSpecs from "@/components/add-listing/categories/PetsSpecs";
import FashionSpecs from "@/components/add-listing/categories/FashionSpecs";
import OtherSpecs from "@/components/add-listing/categories/OtherSpecs";

function AddListingContent() {
  const { currentStep, formData, isSubmitted } = useListing();
  const router = useRouter();

  const cat = String(formData.category || "").toLowerCase();
  const isCar = 
    cat.includes("car") || 
    cat.includes("vehicle") || 
    cat.includes("auto") || 
    cat.includes("سيار") || 
    cat.includes("مركب");

  const renderActiveStep = () => {
    // 0. اختيار الفئة
    if (currentStep === 0) return <StepCategory />;
    
    // 1. اختيار بيانات السيارة (المركبة، الماركة، الموديل، السنة)
    if (currentStep >= 1 && currentStep <= 4) {
      return isCar ? <StepCarSelect /> : <StepCategory />;
    }

    // 2. المواصفات الفنية والميكانيكية وتقرير الهيكل
    if (currentStep === 5) {
      if (isCar) return <CarsSpecs />;
      return renderOtherCategorySpecs(formData.category);
    }

    // 3. تجهيزات ومميزات المركبة الإضافية
    if (currentStep === 6) {
      if (isCar) return <CarsSpecs />;
      return <StepPricingContact />;
    }

    // 4. تفاصيل ومواصفات الإعلان والسعر (الخطوتان 7 و 8 لإتاحة ظهور الشاشة فوراً)
    if (currentStep === 7 || currentStep === 8) {
      return <StepPricingContact />;
    }

    // 5. المكان والتواصل (الخطوة 9)
    if (currentStep === 9) {
      return <StepLocationContact />;
    }

    // 6. صور الإعلان والوسائط (الخطوة 10)
    if (currentStep === 10) {
      return <StepMediaLocation />;
    }

    // 7. المعاينة قبل النشر (الخطوة 11 فأعلى)
    if (currentStep >= 11) {
      return <StepPreview />;
    }

    return <StepCategory />;
  };

  const renderOtherCategorySpecs = (category: string) => {
    switch (category) {
      case "عقارات وأملاك": return <RealEstateSpecs />;
      case "كهربائيات وإلكترونيات": return <ElectronicsSpecs />;
      case "أثاث ومفروشات": return <FurnitureSpecs />;
      case "وظائف وأعمال": return <JobsSpecs />;
      case "خدمات وصيانة": return <ServicesSpecs />;
      case "حيوانات أليفة": return <PetsSpecs />;
      case "أزياء وموضة": return <FashionSpecs />;
      default: return <OtherSpecs />;
    }
  };

  return (
    <div dir="rtl" className="min-h-screen w-full bg-[#f0f4f8] text-slate-900 font-sans flex flex-col items-center pb-28 relative overflow-x-hidden">
      <HeaderAndSteps />

      <main className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 flex-1 flex flex-col">
        {isSubmitted ? (
          <div className="w-full max-w-md mx-auto bg-white rounded-3xl p-10 border border-slate-200/80 shadow-lg text-center space-y-6 my-auto animate-in fade-in duration-300">
            <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-3xl flex items-center justify-center mx-auto shadow-xs ring-8 ring-emerald-50/50">
              <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-black text-slate-950">تم نشر إعلانك بنجاح!</h2>
              <p className="text-sm font-bold text-slate-500 leading-relaxed max-w-sm mx-auto">
                إعلانك الآن معروض في السوق ليراه آلاف المشترين مباشرة.
              </p>
            </div>
            <button
              onClick={() => router.push("/")}
              className="w-full bg-[#00aaff] hover:bg-[#0095e0] text-white py-4 rounded-2xl font-black text-base transition cursor-pointer shadow-md active:scale-95"
            >
              العودة للصفحة الرئيسية
            </button>
          </div>
        ) : (
          renderActiveStep()
        )}
      </main>

      {!isSubmitted && <BottomBar />}

      <style jsx global>{`
        @keyframes laserSweep {
          0% { transform: translateX(-100%); opacity: 0; }
          30% { opacity: 1; }
          70% { opacity: 1; }
          100% { transform: translateX(600%); opacity: 0; }
        }
        .animate-laser-sweep { animation: laserSweep 1.5s cubic-bezier(0.4, 0, 0.2, 1) forwards; }
      `}</style>
    </div>
  );
}

export default function AddListingPage() {
  return (
    <ListingProvider>
      <AddListingContent />
    </ListingProvider>
  );
}