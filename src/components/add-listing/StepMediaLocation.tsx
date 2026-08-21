"use client";

import React from "react";
import { Upload, X, MapPin } from "lucide-react";
import { useListing } from "@/context/ListingContext";
import { syrianCities } from "@/data/categoryFields";

export default function StepMediaLocation() {
  const { formData, updateField, coverIndex, setCoverIndex, cityHasError, triggerSuccessLaser } = useListing();

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newImgs = Array.from(e.target.files).map((f) => URL.createObjectURL(f));
      updateField("images", [...formData.images, ...newImgs]);
      triggerSuccessLaser();
    }
  };

  const removeImg = (idx: number) => {
    const updated = formData.images.filter((_, i) => i !== idx);
    updateField("images", updated);
    if (coverIndex >= updated.length) setCoverIndex(Math.max(0, updated.length - 1));
  };

  return (
    <div className="bg-white rounded-3xl p-8 sm:p-10 border-2 border-slate-200 shadow-sm space-y-8 animate-in fade-in duration-200">
      <div className="border-b border-slate-100 pb-4 text-center">
        <h2 className="text-xl font-black">صور الإعلان وتحديد الموقع</h2>
      </div>

      <label className="border-2 border-dashed border-slate-300 hover:border-[#00aaff] rounded-3xl p-12 flex flex-col items-center justify-center cursor-pointer transition bg-slate-50 group">
        <Upload className="w-8 h-8 text-slate-400 group-hover:text-[#00aaff] mb-2" />
        <span className="text-sm font-black text-slate-800">اضغط لرفع صور السلعة</span>
        <input type="file" multiple accept="image/*" onChange={handleUpload} className="hidden" />
      </label>

      {formData.images.length > 0 && (
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {formData.images.map((img: string, idx: number) => (
            <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden border-2 border-slate-200">
              <img src={img} alt="preview" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => removeImg(idx)}
                className="absolute top-1 left-1 p-1 bg-red-600 text-white rounded-lg cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="space-y-3 pt-4 border-t border-slate-100">
        <label className="text-sm font-black flex items-center gap-1">
          <MapPin className="w-4 h-4 text-emerald-600" />
          <span>حدد المحافظة :</span>
          <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {syrianCities.map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => {
                updateField("city", city);
                triggerSuccessLaser();
              }}
              className={`p-3 rounded-2xl text-xs font-black border transition cursor-pointer ${
                formData.city === city
                  ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                  : cityHasError
                  ? "border-rose-300"
                  : "bg-white border-slate-200"
              }`}
            >
              {city}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}