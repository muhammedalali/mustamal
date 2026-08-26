"use client";

import React from "react";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/80 backdrop-blur-md transition-all duration-300">
      <div className="relative flex items-center justify-center">
        
        {/* الحلقة الدوارة الشفافة المحيطة بالشعار */}
        <div className="w-24 h-24 rounded-full border-3 border-[#00aaff]/20 border-t-[#00aaff] animate-spin" />

        {/* الشعار في المنتصف بتأثير النبض والدوران الهادئ والشفافية */}
        <div className="absolute inset-0 flex items-center justify-center">
          <img
            src="/logo.png"
            alt="سوق المستعمل"
            className="w-12 h-12 object-contain opacity-85 animate-pulse"
          />
        </div>
      </div>

      {/* نص خفيف تحت الشعار */}
      <span className="mt-4 text-xs font-black text-slate-500 tracking-wider animate-pulse">
        سوق المستعمل...
      </span>
    </div>
  );
}