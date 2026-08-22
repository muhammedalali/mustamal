"use client";

import React from "react";
import { useListing, partStatusDetails } from "@/context/ListingContext";
import { CheckCircle2, RotateCcw } from "lucide-react";

interface CarPartItem {
  id: string;
  nameAr: string;
  top: string;
  left: string;
}

export default function CarBodyDiagram() {
  const { formData, updateField, setAllBodyOriginal, toggleBodyPartDirectly, bodyStats } = useListing();
  const bodyReport = formData.bodyDamageReport || {};

  const partsList: CarPartItem[] = [
    { id: "front_bumper", nameAr: "الرفراف الأمامي", top: "8.5%", left: "50%" },
    { id: "hood", nameAr: "غطاء المحرك", top: "24.5%", left: "50%" },
    { id: "roof", nameAr: "السقف", top: "60.5%", left: "50%" },
    { id: "fender_fr", nameAr: "الرفراف الأمامي يمين", top: "18%", left: "84.5%" },
    { id: "door_fr", nameAr: "الباب الأمامي يمين", top: "42%", left: "81.5%" },
    { id: "door_rr", nameAr: "الباب الخلفي يمين", top: "60.5%", left: "81.5%" },
    { id: "fender_rr", nameAr: "الرفراف الخلفي يمين", top: "81%", left: "84.5%" },
    { id: "fender_fl", nameAr: "الرفراف الأمامي يسار", top: "18%", left: "15.5%" },
    { id: "door_fl", nameAr: "الباب الأمامي يسار", top: "42%", left: "18.5%" },
    { id: "door_rl", nameAr: "الباب الخلفي يسار", top: "60.5%", left: "18.5%" },
    { id: "fender_rl", nameAr: "الرفراف الخلفي يسار", top: "81%", left: "15.5%" },
    { id: "trunk", nameAr: "غطاء الصندوق (الشنطة)", top: "82.5%", left: "50%" },
    { id: "rear_bumper", nameAr: "الرفراف الخلفي", top: "91.5%", left: "50%" },
  ];

  const handlePartStatusChange = (partId: string, statusKey: string) => {
    updateField("bodyDamageReport", {
      ...bodyReport,
      [partId]: statusKey,
    });
  };

  const isAllOriginal = bodyStats.original === partsList.length;

  return (
    <div className="w-full bg-white rounded-3xl border border-slate-200 p-4 sm:p-7 shadow-xs font-sans space-y-6" dir="rtl">
      
      {/* 1. دليل الألوان وزر التعيين */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-black pb-4 border-b border-slate-200">
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <span className="text-black font-extrabold">حالة الفحص:</span>
          <div className="flex items-center gap-1.5 bg-slate-100 border border-slate-300 px-3 py-1 rounded-xl shadow-2xs">
            <span className="w-3.5 h-3.5 rounded-full bg-slate-400" />
            <span className="text-black font-black">أصلي</span>
          </div>
          <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-300 px-3 py-1 rounded-xl">
            <span className="w-3.5 h-3.5 rounded-full bg-amber-500" />
            <span className="text-black font-extrabold">موضعي</span>
          </div>
          <div className="flex items-center gap-1.5 bg-sky-50 border border-sky-300 px-3 py-1 rounded-xl">
            <span className="w-3.5 h-3.5 rounded-full bg-[#00aaff]" />
            <span className="text-black font-extrabold">بويا</span>
          </div>
          <div className="flex items-center gap-1.5 bg-rose-50 border border-rose-300 px-3 py-1 rounded-xl">
            <span className="w-3.5 h-3.5 rounded-full bg-rose-500" />
            <span className="text-black font-extrabold">مبدل</span>
          </div>
        </div>

        <button
          type="button"
          onClick={setAllBodyOriginal}
          className="flex items-center gap-1.5 text-xs font-black text-[#00aaff] bg-sky-50 hover:bg-sky-100 border border-sky-200 px-3.5 py-2 rounded-xl transition-colors cursor-pointer shadow-2xs"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#00aaff]" />
          تعيين الكل أصلي
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* 2. المخطط التفاعلي للسيارة */}
        <div className="lg:col-span-5 flex justify-center items-center relative select-none p-2 lg:sticky lg:top-4">
          <div className="relative w-full max-w-[340px] sm:max-w-[400px] aspect-[1/1.22]">
            <img
              src="/car-diagram.png"
              alt="مخطط السيارة"
              className="w-full h-full object-contain pointer-events-none drop-shadow-xs"
            />

            {partsList.map((part) => {
              const currentStatus = bodyReport[part.id] || "original";
              const statusDetails = partStatusDetails[currentStatus];

              return (
                <div
                  key={part.id}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ top: part.top, left: part.left }}
                >
                  {currentStatus !== "original" && (
                    <span
                      className="absolute -inset-1.5 rounded-full opacity-70 animate-pulse"
                      style={{ backgroundColor: statusDetails.fill }}
                    />
                  )}

                  <button
                    type="button"
                    onClick={() => toggleBodyPartDirectly(part.id)}
                    className="relative w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 bg-white flex items-center justify-center text-xs font-black hover:scale-110 active:scale-95 transition-all shadow-md cursor-pointer z-10"
                    style={{
                      backgroundColor: currentStatus === "original" ? "#cbd5e1" : statusDetails.fill,
                      color: currentStatus === "original" ? "#0f172a" : "#ffffff",
                      borderColor: currentStatus === "original" ? "#64748b" : "#ffffff",
                    }}
                    title={part.nameAr}
                  >
                    +
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. نافذة الجدول بيضاء كاشفة بالكامل مع ترويسة بيضاء وخط أسود موحد */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 space-y-2.5 shadow-xs">
          
          {/* ترويسة الجدول بخلفية بيضاء وخط أسود موحد وحاد */}
          <div className="grid grid-cols-12 gap-2 px-3 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-black items-center text-center shadow-2xs text-black">
            <span className="col-span-4 text-right pr-1 text-black font-extrabold">اسم القطعة</span>
            <span className="col-span-2 text-black font-extrabold">أصلي</span>
            <span className="col-span-2 text-black font-extrabold">موضعي</span>
            <span className="col-span-2 text-black font-extrabold">بويا</span>
            <span className="col-span-2 text-black font-extrabold">مبدل</span>
          </div>

          {/* صفوف القطع بأسود موحد وخلفيات بيضاء تتلون عند التحديد */}
          <div className="space-y-1.5">
            {partsList.map((part) => {
              const currentStatus = bodyReport[part.id] || "original";

              return (
                <div
                  key={part.id}
                  className="grid grid-cols-12 gap-2 items-center p-2 rounded-xl bg-slate-50/80 border border-slate-200 hover:border-slate-300 transition-all shadow-2xs"
                >
                  {/* اسم القطعة - أسود موحد وحاد */}
                  <span className="col-span-4 text-xs sm:text-sm font-black text-black text-right pr-1 truncate">
                    {part.nameAr}
                  </span>

                  {/* خيار: أصلي */}
                  <label className={`col-span-2 flex items-center justify-center py-2 rounded-lg border-2 cursor-pointer transition-all ${
                    currentStatus === "original"
                      ? "bg-slate-300 text-black border-slate-400 font-black shadow-xs"
                      : "bg-white text-black border-slate-200 hover:bg-slate-100 font-extrabold"
                  }`}>
                    <input
                      type="radio"
                      name={`part_${part.id}`}
                      checked={currentStatus === "original"}
                      onChange={() => handlePartStatusChange(part.id, "original")}
                      className="sr-only"
                    />
                    <span className="text-[11px] sm:text-xs">أصلي</span>
                  </label>

                  {/* خيار: موضعي */}
                  <label className={`col-span-2 flex items-center justify-center py-2 rounded-lg border-2 cursor-pointer transition-all ${
                    currentStatus === "local"
                      ? "bg-amber-500 text-white border-amber-600 font-black shadow-xs"
                      : "bg-white text-black border-slate-200 hover:bg-amber-50 hover:border-amber-200 font-extrabold"
                  }`}>
                    <input
                      type="radio"
                      name={`part_${part.id}`}
                      checked={currentStatus === "local"}
                      onChange={() => handlePartStatusChange(part.id, "local")}
                      className="sr-only"
                    />
                    <span className="text-[11px] sm:text-xs">موضعي</span>
                  </label>

                  {/* خيار: بويا */}
                  <label className={`col-span-2 flex items-center justify-center py-2 rounded-lg border-2 cursor-pointer transition-all ${
                    currentStatus === "painted"
                      ? "bg-[#00aaff] text-white border-sky-600 font-black shadow-xs"
                      : "bg-white text-black border-slate-200 hover:bg-sky-50 hover:border-sky-200 font-extrabold"
                  }`}>
                    <input
                      type="radio"
                      name={`part_${part.id}`}
                      checked={currentStatus === "painted"}
                      onChange={() => handlePartStatusChange(part.id, "painted")}
                      className="sr-only"
                    />
                    <span className="text-[11px] sm:text-xs">بويا</span>
                  </label>

                  {/* خيار: مبدل */}
                  <label className={`col-span-2 flex items-center justify-center py-2 rounded-lg border-2 cursor-pointer transition-all ${
                    currentStatus === "replaced"
                      ? "bg-rose-600 text-white border-rose-700 font-black shadow-xs"
                      : "bg-white text-black border-slate-200 hover:bg-rose-50 hover:border-rose-200 font-extrabold"
                  }`}>
                    <input
                      type="radio"
                      name={`part_${part.id}`}
                      checked={currentStatus === "replaced"}
                      onChange={() => handlePartStatusChange(part.id, "replaced")}
                      className="sr-only"
                    />
                    <span className="text-[11px] sm:text-xs">مبدل</span>
                  </label>
                </div>
              );
            })}
          </div>

        </div>

      </div>

      {/* 4. خيار الفحص الكامل */}
      <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
        <label htmlFor="allOriginalCheck" className="flex items-center gap-3 cursor-pointer group select-none">
          <input
            type="checkbox"
            id="allOriginalCheck"
            checked={isAllOriginal}
            onChange={(e) => {
              if (e.target.checked) setAllBodyOriginal();
            }}
            className="w-5 h-5 accent-slate-900 rounded-lg cursor-pointer"
          />
          <span className="text-xs sm:text-sm font-black text-black group-hover:text-[#00aaff] transition-colors">
            السيارة خالية تماماً من الدهان والقطع المبدلة (فبركة بالكامل)
          </span>
        </label>

        {isAllOriginal && (
          <span className="flex items-center gap-1.5 text-xs font-black text-emerald-950 bg-emerald-100 border border-emerald-300 px-3 py-1 rounded-xl">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
            13 / 13 سليم
          </span>
        )}
      </div>

    </div>
  );
}