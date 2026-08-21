"use client";

import React from "react";
import { FileText, BadgeDollarSign, Phone, MessageCircle, Handshake, Check } from "lucide-react";
import { useListing } from "@/context/ListingContext";
import { generalItemConditions } from "@/data/categoryFields";

export default function StepPricingContact() {
  const {
    formData,
    updateField,
    titleInputRef,
    priceInputRef,
    currencyDropdownRef,
    titleHasError,
    priceHasError,
    currencyHasError,
    isCurrencyDropdownOpen,
    setIsCurrencyDropdownOpen,
    contactMethod,
    setContactMethod,
    triggerSuccessLaser,
    isCarCategory,
  } = useListing();

  const handlePriceChange = (val: string) => {
    const rawNumber = val.replace(/\D/g, "");
    if (!rawNumber) {
      updateField("price", "");
      return;
    }
    updateField("price", parseInt(rawNumber, 10).toLocaleString("en-US"));
  };

  const handleSelectCurrency = (currencyCode: "USD" | "SYP") => {
    updateField("currency", currencyCode);
    setIsCurrencyDropdownOpen(false);
    triggerSuccessLaser();
  };

  return (
    <div className="bg-white rounded-3xl p-8 sm:p-10 border-2 border-slate-200 shadow-sm space-y-8 animate-in fade-in duration-200">
      
      {/* رأس الصفحة */}
      <div className="border-b-2 border-slate-100 pb-4">
        <h2 className="text-xl font-black text-slate-900">تفاصيل ومواصفات الإعلان</h2>
        <p className="text-xs font-bold text-slate-400 mt-1">املأ البيانات المطلوبة لنشر إعلانك بدقة وجاذبية</p>
      </div>

      {/* عنوان الإعلان */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <label className="text-sm font-black text-slate-900 flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-[#00aaff]" />
            <span>عنوان الإعلان الرئيسي :</span>
            <span className="text-red-500 text-base font-black">*</span>
            <span className="text-[11px] font-bold text-slate-400">(إجباري)</span>
          </label>
          <span className="text-[11px] font-black text-slate-400">{formData.title.length} / 80</span>
        </div>
        <input
          ref={titleInputRef}
          type="text"
          maxLength={80}
          value={formData.title}
          onChange={(e) => updateField("title", e.target.value)}
          placeholder="مثال: نيسان صني 2020 بحالة ممتازة فحص كامل..."
          className={`w-full h-14 rounded-2xl px-5 border-2 text-sm font-black outline-none transition shadow-xs ${
            titleHasError
              ? "bg-rose-50/60 border-rose-500 text-rose-950 placeholder:text-rose-400 focus:border-rose-600 ring-4 ring-rose-500/20"
              : "bg-white text-slate-900 border-slate-300 focus:border-[#00aaff] focus:ring-4 focus:ring-[#00aaff]/15"
          }`}
        />
      </div>

      {/* حالة السلعة لباقي الأقسام */}
      {!isCarCategory && (
        <div className="space-y-3 pt-4 border-t-2 border-slate-100">
          <label className="text-sm font-black text-slate-900 block">حالة السلعة :</label>
          <div className="flex flex-wrap gap-2.5">
            {generalItemConditions.map((cond) => {
              const isSel = formData.itemCondition === cond;
              return (
                <button
                  key={cond}
                  type="button"
                  onClick={() => updateField("itemCondition", cond)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-black border-2 transition cursor-pointer active:scale-95 ${
                    isSel
                      ? "bg-emerald-600 text-white border-emerald-600 shadow-md ring-2 ring-emerald-400/20"
                      : "bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  <span>{cond}</span>
                  {isSel && <Check className="w-3.5 h-3.5 inline mr-1 stroke-[3]" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* صندوق التسعير والعملة والمداكشة */}
      <div className="space-y-3 pt-4 border-t-2 border-slate-100">
        <div
          className={`space-y-3.5 p-6 rounded-3xl border-2 transition-all ${
            priceHasError || currencyHasError
              ? "bg-rose-50/40 border-rose-400 ring-4 ring-rose-400/20"
              : "bg-slate-50/90 border-slate-200"
          }`}
        >
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-800 flex items-center gap-1.5">
              <BadgeDollarSign className="w-4 h-4 text-[#00aaff]" />
              <span>المبلغ المطلوب للسلعة :</span>
              <span className="text-red-500 text-base font-black">*</span>
              <span className="text-[11px] font-bold text-slate-400">(إجباري للمتابعة)</span>
            </label>

            <div className="relative" ref={currencyDropdownRef}>
              <input
                ref={priceInputRef}
                type="text"
                value={formData.price}
                onChange={(e) => handlePriceChange(e.target.value)}
                placeholder="اكتب السعر هنا (إجباري)..."
                className={`w-full h-15 rounded-2xl pr-5 pl-44 border-2 text-base font-black outline-none transition shadow-xs ${
                  priceHasError
                    ? "bg-rose-50/60 border-rose-500 text-rose-950 placeholder:text-rose-400 focus:border-rose-600 ring-4 ring-rose-500/20"
                    : "bg-white text-slate-900 border-slate-300 focus:border-[#00aaff] focus:ring-4 focus:ring-[#00aaff]/15"
                }`}
              />

              <button
                type="button"
                onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
                className={`absolute left-3 top-1/2 -translate-y-1/2 text-xs font-black px-3.5 py-2.5 rounded-xl transition cursor-pointer flex items-center gap-1.5 border shadow-xs ${
                  currencyHasError
                    ? "bg-rose-600 text-white border-rose-600 animate-bounce ring-4 ring-rose-400/40"
                    : formData.currency === "USD"
                    ? "bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100"
                    : formData.currency === "SYP"
                    ? "bg-blue-50 text-blue-700 border-blue-300 hover:bg-blue-100"
                    : "bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200"
                }`}
              >
                <span>
                  {formData.currency === "USD"
                    ? "💵 دولار ($ USD)"
                    : formData.currency === "SYP"
                    ? "🪙 ليرة (SYP)"
                    : "اختر العملة ▾"}
                </span>
              </button>

              {isCurrencyDropdownOpen && (
                <div className="absolute left-3 top-full mt-2 w-60 bg-white rounded-2xl border-2 border-slate-300 shadow-2xl p-2 z-50 space-y-1.5 ring-4 ring-blue-500/10">
                  <span className="text-[11px] font-black text-slate-500 px-2.5 pt-1 block">اختر عملة التسعير:</span>
                  
                  <button
                    type="button"
                    onClick={() => handleSelectCurrency("USD")}
                    className={`w-full flex items-center justify-between p-3 rounded-xl font-black text-xs transition cursor-pointer ${
                      formData.currency === "USD"
                        ? "bg-emerald-600 text-white shadow-xs"
                        : "text-slate-800 hover:bg-emerald-50 hover:text-emerald-700"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-base">💵</span>
                      <span>دولار أمريكي ($ USD)</span>
                    </div>
                    {formData.currency === "USD" && <Check className="w-4 h-4 stroke-[3]" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelectCurrency("SYP")}
                    className={`w-full flex items-center justify-between p-3 rounded-xl font-black text-xs transition cursor-pointer ${
                      formData.currency === "SYP"
                        ? "bg-[#00aaff] text-white shadow-xs"
                        : "text-slate-800 hover:bg-blue-50 hover:text-[#00aaff]"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-base">🪙</span>
                      <span>ليرة سورية (SYP)</span>
                    </div>
                    {formData.currency === "SYP" && <Check className="w-4 h-4 stroke-[3]" />}
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="pt-2 flex items-center gap-2.5">
            <input
              type="checkbox"
              id="negotiable"
              checked={formData.isNegotiable}
              onChange={(e) => updateField("isNegotiable", e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
            />
            <label htmlFor="negotiable" className="text-xs font-black text-slate-700 cursor-pointer flex items-center gap-1">
              <Handshake className="w-4 h-4 text-slate-500" />
              <span>السعر قابل للتفاوض البسيط (مداكشة / بازار)</span>
            </label>
          </div>
        </div>
      </div>

      {/* طرق التواصل */}
      <div className="space-y-3.5 pt-4 border-t-2 border-slate-100">
        <span className="text-sm font-black text-slate-900 block">طريقة الاتصال والتواصل المفضلة :</span>
        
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
          {(contactMethod === "both" || contactMethod === "phone") && (
            <div className="relative">
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center pointer-events-none text-blue-500">
                <Phone className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={formData.contactPhone}
                onChange={(e) => updateField("contactPhone", e.target.value)}
                placeholder="رقم الهاتف: 09xxxxxxxx"
                className="w-full h-14 bg-white rounded-2xl pr-12 pl-4 border-2 border-slate-300 focus:border-[#00aaff] text-sm font-black text-slate-900 outline-none focus:ring-4 focus:ring-[#00aaff]/15 transition"
              />
            </div>
          )}

          {(contactMethod === "both" || contactMethod === "whatsapp") && (
            <div className="relative">
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center pointer-events-none text-emerald-500">
                <MessageCircle className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={formData.contactWhatsapp}
                onChange={(e) => updateField("contactWhatsapp", e.target.value)}
                placeholder="رقم الواتساب: 09xxxxxxxx"
                className="w-full h-14 bg-white rounded-2xl pr-12 pl-4 border-2 border-slate-300 focus:border-emerald-500 text-sm font-black text-slate-900 outline-none focus:ring-4 focus:ring-emerald-500/15 transition"
              />
            </div>
          )}
        </div>
      </div>

      {/* حقول السيارات (الممشى ورقم الهيكل) */}
      {isCarCategory && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t-2 border-slate-100">
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-900">المسافة المقطوعة (كم) :</label>
            <input
              type="text"
              value={formData.mileage}
              onChange={(e) => updateField("mileage", e.target.value)}
              placeholder="مثال: 45000"
              className="w-full h-14 bg-white rounded-2xl px-5 border-2 border-slate-300 focus:border-[#00aaff] text-sm font-black outline-none focus:ring-4 focus:ring-[#00aaff]/15 transition"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-900">رقم الهيكل (VIN) :</label>
            <input
              type="text"
              value={formData.vinNumber}
              onChange={(e) => updateField("vinNumber", e.target.value)}
              placeholder="اختياري..."
              className="w-full h-14 bg-white rounded-2xl px-5 border-2 border-slate-300 focus:border-[#00aaff] text-sm font-black outline-none focus:ring-4 focus:ring-[#00aaff]/15 transition"
            />
          </div>
        </div>
      )}

      {/* الوصف */}
      <div className="space-y-2 pt-4 border-t-2 border-slate-100">
        <div className="flex justify-between items-center">
          <label className="text-sm font-black text-slate-900 block">وصف الإعلان والتفاصيل :</label>
          <span className="text-[11px] font-black text-slate-400">{formData.description.length} حرف</span>
        </div>
        <textarea
          rows={5}
          value={formData.description}
          onChange={(e) => updateField("description", e.target.value)}
          placeholder="اكتب مواصفات وحالة السلعة بالتفصيل..."
          className="w-full bg-white rounded-2xl p-4 border-2 border-slate-300 focus:border-[#00aaff] text-sm font-bold text-slate-900 outline-none focus:ring-4 focus:ring-[#00aaff]/15 transition resize-none"
        />
      </div>

    </div>
  );
}