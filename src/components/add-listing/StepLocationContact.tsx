"use client";

import React, { useState } from "react";
import { MapPin, Phone, MessageCircle, Navigation, Check } from "lucide-react";
import { useListing } from "@/context/ListingContext";
import { syrianCities } from "@/data/categoryFields";

export default function StepLocationContact() {
  const {
    formData,
    updateField,
    contactMethod,
    setContactMethod,
    triggerSuccessLaser,
  } = useListing();

  const [locating, setLocating] = useState(false);

  const handleSelectCity = (city: string) => {
    updateField("city", city);
    triggerSuccessLaser();
  };

  const handleDetectGPS = () => {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${pos.coords.latitude}&lon=${pos.coords.longitude}&format=json&accept-language=ar`
          );
          const data = await res.json();
          const detectedCity = data.address?.state || data.address?.city || data.address?.province || "";
          const detectedDistrict = data.address?.town || data.address?.suburb || data.address?.neighbourhood || "";

          if (detectedCity) updateField("city", detectedCity);
          if (detectedDistrict) updateField("district", detectedDistrict);
          triggerSuccessLaser();
        } catch {
        } finally {
          setLocating(false);
        }
      },
      () => setLocating(false)
    );
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200 shadow-sm space-y-8 animate-in fade-in duration-200" dir="rtl">
      
      {/* رأس النافذة */}
      <div className="border-b-2 border-slate-100 pb-4">
        <h2 className="text-xl font-black text-slate-900">التواصل والمكان</h2>
        <p className="text-xs font-bold text-slate-400 mt-1">حدد طرق الاتصال المفضلة ومكان تواجد السلعة بدقة</p>
      </div>

      {/* 1. حقول وطرق التواصل في الأعلى */}
      <div className="space-y-4">
        <h3 className="text-sm font-black text-slate-900 block">طريقة الاتصال والتواصل المفضلة للمشتري:</h3>

        <div className="grid grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => setContactMethod("both")}
            className={`p-4 rounded-2xl border-2 font-black text-xs flex flex-col sm:flex-row items-center justify-center gap-2 transition cursor-pointer ${
              contactMethod === "both"
                ? "bg-slate-900 text-white border-slate-900 shadow-md"
                : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
            }`}
          >
            <div className="flex items-center gap-1">
              <Phone className="w-4 h-4 text-blue-400" />
              <MessageCircle className="w-4 h-4 text-emerald-400" />
            </div>
            <span>اتصال + واتساب</span>
          </button>

          <button
            type="button"
            onClick={() => setContactMethod("phone")}
            className={`p-4 rounded-2xl border-2 font-black text-xs flex flex-col sm:flex-row items-center justify-center gap-2 transition cursor-pointer ${
              contactMethod === "phone"
                ? "bg-blue-600 text-white border-blue-600 shadow-md ring-4 ring-blue-100"
                : "bg-blue-50/60 text-blue-700 border-blue-200 hover:bg-blue-50"
            }`}
          >
            <Phone className="w-4 h-4" />
            <span>اتصال فقط</span>
          </button>

          <button
            type="button"
            onClick={() => setContactMethod("whatsapp")}
            className={`p-4 rounded-2xl border-2 font-black text-xs flex flex-col sm:flex-row items-center justify-center gap-2 transition cursor-pointer ${
              contactMethod === "whatsapp"
                ? "bg-emerald-600 text-white border-emerald-600 shadow-md ring-4 ring-emerald-100"
                : "bg-emerald-50/60 text-emerald-700 border-emerald-200 hover:bg-emerald-50"
            }`}
          >
            <MessageCircle className="w-4 h-4" />
            <span>واتساب فقط</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
          {(contactMethod === "both" || contactMethod === "phone") && (
            <div className="relative">
              <Phone className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-blue-500 pointer-events-none" />
              <input
                type="text"
                value={formData.contactPhone}
                onChange={(e) => updateField("contactPhone", e.target.value)}
                placeholder="رقم الهاتف للاتصال: 09xxxxxxxx"
                className="w-full h-14 bg-white rounded-2xl pr-12 pl-4 border-2 border-slate-300 focus:border-[#00aaff] text-sm font-black text-slate-900 outline-none focus:ring-4 focus:ring-[#00aaff]/15 transition"
              />
            </div>
          )}

          {(contactMethod === "both" || contactMethod === "whatsapp") && (
            <div className="relative">
              <MessageCircle className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-emerald-500 pointer-events-none" />
              <input
                type="text"
                value={formData.contactWhatsapp}
                onChange={(e) => updateField("contactWhatsapp", e.target.value)}
                placeholder="رقم الواتساب المباشر: 09xxxxxxxx"
                className="w-full h-14 bg-white rounded-2xl pr-12 pl-4 border-2 border-slate-300 focus:border-emerald-500 text-sm font-black text-slate-900 outline-none focus:ring-4 focus:ring-emerald-500/15 transition"
              />
            </div>
          )}
        </div>
      </div>

      {/* 2. حقول المحافظات و GPS في الأسفل */}
      <div className="space-y-4 pt-6 border-t-2 border-slate-100">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#00aaff]" />
              <span>اختر المحافظة / تواجد السلعة</span>
              <span className="text-rose-500 font-black">*</span>
            </h3>
            <p className="text-xs font-bold text-slate-400 mt-0.5">حدد إحدى المحافظات السورية الـ 14 أو استخدم نظام GPS</p>
          </div>

          <button
            type="button"
            onClick={handleDetectGPS}
            disabled={locating}
            className="text-xs font-black text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-200 px-3.5 py-2 rounded-xl transition cursor-pointer flex items-center gap-1.5 active:scale-95"
          >
            <Navigation className={`w-3.5 h-3.5 ${locating ? "animate-spin" : ""}`} />
            <span>{locating ? "جاري التحديد..." : "تحديد موقعي GPS"}</span>
          </button>
        </div>

        {/* بطاقات المحافظات الـ 14 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {syrianCities.map((city) => {
            const isSelected = formData.city === city;
            return (
              <button
                key={city}
                type="button"
                onClick={() => handleSelectCity(city)}
                className={`p-3 rounded-2xl border-2 text-xs font-black transition-all cursor-pointer flex items-center justify-between active:scale-95 ${
                  isSelected
                    ? "bg-[#00aaff] text-white border-[#00aaff] shadow-md ring-4 ring-blue-400/20"
                    : "bg-slate-50/80 border-slate-200 hover:border-[#00aaff] text-slate-800 hover:bg-white"
                }`}
              >
                <span>{city}</span>
                {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
              </button>
            );
          })}
        </div>

        <div className="pt-2">
          <label className="text-xs font-black text-slate-700 block mb-1.5">المنطقة / الحي (إضافي) :</label>
          <input
            type="text"
            value={formData.district || ""}
            onChange={(e) => updateField("district", e.target.value)}
            placeholder="مثال: المزة، الشهباء، الدبلان، الميدان..."
            className="w-full h-13 bg-white rounded-2xl px-4 border-2 border-slate-300 focus:border-[#00aaff] text-sm font-black text-slate-900 outline-none focus:ring-4 focus:ring-[#00aaff]/15 transition"
          />
        </div>
      </div>

    </div>
  );
}