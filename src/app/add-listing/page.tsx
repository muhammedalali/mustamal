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
  const { currentStep, isCarCategory, isSubmitted, formData } = useListing();
  const router = useRouter();

  return (
    <div dir="rtl" className="min-h-screen w-full bg-[#e9eef6] text-slate-900 font-sans flex flex-col items-center pb-28 relative overflow-x-hidden">
      <HeaderAndSteps />

      <main className="w-full max-w-6xl mx-auto px-4 sm:px-8 py-8 flex-1 flex flex-col">
        {isSubmitted ? (
          <div className="w-full max-w-md mx-auto bg-white rounded-3xl p-12 border-2 border-slate-200 shadow-xl text-center space-y-6 my-auto animate-in fade-in duration-300">
            <div className="w-22 h-22 bg-emerald-50 text-emerald-600 rounded-3xl flex items-center justify-center mx-auto shadow-sm ring-8 ring-emerald-50/50">
              <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-black text-slate-950">تم نشر إعلانك بنجاح!</h2>
              <p className="text-sm font-bold text-slate-500 leading-relaxed max-w-sm mx-auto">
                إعلانك الآن معروض في السوق ليراه آلاف المشترين مباشرة.
              </p>
            </div>
            <button
              onClick={() => router.push("/")}
              className="w-full bg-[#00aaff] hover:bg-[#0095e0] text-white py-4 rounded-2xl font-black text-base transition cursor-pointer shadow-lg shadow-blue-500/25 active:scale-95"
            >
              العودة للصفحة الرئيسية
            </button>
          </div>
        ) : (
          <div>
            {currentStep === 0 && <StepCategory />}
            {currentStep >= 1 && currentStep <= 4 && isCarCategory && <StepCarSelect />}

            {isCarCategory && (currentStep === 5 || currentStep === 6 || currentStep === 7) && <CarsSpecs />}
            {formData.category === "عقارات وأملاك" && currentStep === 5 && <RealEstateSpecs />}
            {formData.category === "كهربائيات وإلكترونيات" && currentStep === 5 && <ElectronicsSpecs />}
            {formData.category === "أثاث ومفروشات" && currentStep === 5 && <FurnitureSpecs />}
            {formData.category === "وظائف وأعمال" && currentStep === 5 && <JobsSpecs />}
            {formData.category === "خدمات وصيانة" && currentStep === 5 && <ServicesSpecs />}
            {formData.category === "حيوانات أليفة" && currentStep === 5 && <PetsSpecs />}
            {formData.category === "أزياء وموضة" && currentStep === 5 && <FashionSpecs />}
            {formData.category === "أشياء أخرى" && currentStep === 5 && <OtherSpecs />}

            {currentStep === 8 && <StepPricingContact />}
            {currentStep === 9 && <StepMediaLocation />}
            {currentStep === 10 && <StepPreview />}
          </div>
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