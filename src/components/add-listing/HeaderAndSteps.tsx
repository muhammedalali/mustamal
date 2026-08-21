"use client";

import React from "react";
import Link from "next/link";
import { ShieldAlert, AlertTriangle, X, Check } from "lucide-react";
import { useListing } from "@/context/ListingContext";

export default function HeaderAndSteps() {
  const { showSuccessLaser, warningData, closeWarning, activeStepNumber, dynamicSteps } = useListing();

  return (
    <>
      {/* شريط الليزر التفاعلي */}
      {showSuccessLaser && (
        <div className="fixed top-16 left-0 right-0 z-50 pointer-events-none h-1 w-full overflow-hidden">
          <div className="h-full w-48 bg-gradient-to-r from-transparent via-emerald-400 to-teal-200 shadow-[0_0_15px_rgba(52,211,153,0.9)] animate-laser-sweep" />
        </div>
      )}

      {/* نافذة التنبيه الزجاجية */}
      {warningData && (
        <aside className="fixed top-20 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-xl p-5 rounded-3xl shadow-2xl backdrop-blur-2xl border-2 bg-slate-900/85 text-white border-rose-500/90 ring-4 ring-rose-500/25 animate-in fade-in duration-300">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 rounded-2xl border-2 flex items-center justify-center shrink-0 bg-rose-500/25 border-rose-500 text-rose-300">
                <ShieldAlert className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h4 className="text-sm font-black text-rose-300 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                  <span>{warningData.title}</span>
                </h4>
                <p className="text-xs font-bold text-slate-100/90 mt-0.5">{warningData.desc}</p>
              </div>
            </div>
            <button onClick={closeWarning} className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
        </aside>
      )}

      {/* الهيدر مع صورة الشعار logo.png فقط */}
      <header className="fixed top-0 left-0 right-0 w-full h-16 bg-white/95 backdrop-blur-xl border-b border-slate-300 z-40 flex items-center shadow-xs">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 flex items-center justify-between">
          <Link href="/" className="flex items-center h-12 transition hover:opacity-90">
            <img src="/logo.png" alt="سوق المستعمل" className="h-10 sm:h-11 w-auto object-contain" />
          </Link>
          <span className="text-xs font-black text-slate-600 bg-slate-100 border border-slate-200 px-3.5 py-2 rounded-2xl shadow-2xs">
            خطوة {activeStepNumber} من {dynamicSteps.length}
          </span>
        </div>
      </header>

      <div className="h-16 w-full shrink-0" />

      {/* شريط المراحل التفاعلي */}
      <div className="w-full bg-white border-b border-slate-200 py-3.5 px-4 shadow-xs">
        <div className="w-full max-w-5xl mx-auto flex items-center justify-between gap-3">
          {dynamicSteps.map((s, idx) => {
            const isCurrent = activeStepNumber === s.step;
            const isCompleted = activeStepNumber > s.step;

            return (
              <div key={s.step} className="flex-1 flex items-center gap-2">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black transition-all ${
                      isCurrent
                        ? "bg-[#00aaff] text-white ring-4 ring-blue-100 scale-105"
                        : isCompleted
                        ? "bg-emerald-500 text-white"
                        : "bg-slate-100 text-slate-400"
                    }`}
                  >
                    {isCompleted ? <Check className="w-4 h-4 stroke-[3]" /> : s.step}
                  </div>
                  <span className={`text-xs font-black hidden md:inline ${isCurrent ? "text-slate-950" : isCompleted ? "text-emerald-700" : "text-slate-400"}`}>
                    {s.label}
                  </span>
                </div>
                {idx < dynamicSteps.length - 1 && (
                  <div className={`hidden lg:block h-1 w-6 shrink-0 rounded-full ${isCompleted ? "bg-emerald-400" : "bg-slate-200"}`} />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}