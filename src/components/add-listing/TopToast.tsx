"use client";

import React, { useEffect } from "react";
import { AlertCircle, X, Sparkles } from "lucide-react";

interface TopToastProps {
  message: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function TopToast({ message, isOpen, onClose }: TopToastProps) {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClose();
      }, 60000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-md pointer-events-auto transition-all duration-500 ease-out animate-in slide-in-from-top-6 fade-in duration-300" 
      dir="rtl"
    >
      {/* Container الزجاجي العصري */}
      <div className="relative overflow-hidden bg-white/70 backdrop-blur-3xl backdrop-saturate-200 rounded-3xl p-4 border border-rose-500/40 shadow-[0_20px_50px_rgba(225,29,72,0.2)] flex items-center justify-between gap-3.5 ring-1 ring-white/90">
        
        {/* هالة توهج خلفية */}
        <div className="absolute -top-10 -right-10 w-24 h-24 bg-rose-500/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-rose-500 to-transparent opacity-90" />

        <div className="flex items-center gap-3.5 relative z-10">
          <div className="relative flex items-center justify-center shrink-0">
            <div className="absolute inset-0 bg-rose-500/30 rounded-2xl blur-md animate-pulse" />
            <div className="relative w-11 h-11 bg-gradient-to-tr from-rose-600 to-rose-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-rose-500/30 ring-2 ring-white/80">
              <AlertCircle className="w-5 h-5 stroke-[2.5]" />
            </div>
          </div>

          <div className="space-y-0.5">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-rose-500 animate-spin" style={{ animationDuration: '4s' }} />
              <h4 className="text-[11px] font-black tracking-wide text-rose-600 uppercase">
                حقل مطلوب
              </h4>
            </div>
            <p className="text-xs font-black text-slate-900 leading-snug">{message}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="relative z-10 p-2 rounded-xl bg-slate-900/5 hover:bg-rose-500 hover:text-white text-slate-500 transition-all duration-200 shrink-0 cursor-pointer border border-slate-900/5 active:scale-90"
        >
          <X className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>
    </div>
  );
}