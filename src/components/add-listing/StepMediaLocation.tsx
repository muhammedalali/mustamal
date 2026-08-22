"use client";

import React, { useRef, useState } from "react";
import { ImagePlus, UploadCloud, Trash2, Star } from "lucide-react";
import { useListing } from "@/context/ListingContext";

export default function StepMediaLocation() {
  const { formData, updateField, triggerSuccessLaser } = useListing();
  const [isDragging, setIsDragging] = useState(false);
  const [isCompressing, setIsCompressing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const images: string[] = formData.images || [];

  const compressImage = (file: File): Promise<string> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const MAX_WIDTH = 1200;
          const MAX_HEIGHT = 1200;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx?.drawImage(img, 0, 0, width, height);
          const compressedDataUrl = canvas.toDataURL("image/jpeg", 0.82);
          resolve(compressedDataUrl);
        };
      };
    });
  };

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setIsCompressing(true);

    const compressedList: string[] = [];
    const availableSlots = 10 - images.length;
    const filesToProcess = Array.from(files).slice(0, availableSlots);

    for (const file of filesToProcess) {
      if (file.type.startsWith("image/")) {
        const compressed = await compressImage(file);
        compressedList.push(compressed);
      }
    }

    const updatedImages = [...images, ...compressedList];
    updateField("images", updatedImages);
    setIsCompressing(false);
    triggerSuccessLaser();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleRemove = (index: number) => {
    const updated = images.filter((_, i) => i !== index);
    updateField("images", updated);
  };

  const setAsCover = (index: number) => {
    if (index === 0) return;
    const updated = [...images];
    const [selected] = updated.splice(index, 1);
    updated.unshift(selected);
    updateField("images", updated);
    triggerSuccessLaser();
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200 shadow-sm space-y-6 animate-in fade-in duration-200" dir="rtl">
      
      {/* رأس الصفحة */}
      <div className="flex justify-between items-center border-b-2 border-slate-100 pb-3">
        <div>
          <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
            <ImagePlus className="w-5 h-5 text-[#00aaff]" />
            <span>صور الإعلان (حتى 10 صور)</span>
          </h3>
          <p className="text-xs font-bold text-slate-400 mt-0.5">اسحب الصور أو اضغط للاختيار، الصورة الأولى هي الغلاف</p>
        </div>
        <span className="text-xs font-black text-slate-500 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200">
          {images.length} / 10
        </span>
      </div>

      {/* منطقة الرفع Dropzone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-3 border-dashed rounded-3xl p-8 text-center cursor-pointer transition-all duration-200 flex flex-col items-center justify-center gap-3 ${
          isDragging
            ? "border-[#00aaff] bg-blue-50/70 scale-[1.01]"
            : "border-slate-300 hover:border-[#00aaff] bg-slate-50/80 hover:bg-slate-50"
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          multiple
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />

        <div className="w-14 h-14 rounded-2xl bg-white border-2 border-slate-200 shadow-sm flex items-center justify-center text-[#00aaff]">
          {isCompressing ? (
            <div className="w-6 h-6 border-3 border-[#00aaff] border-t-transparent rounded-full animate-spin" />
          ) : (
            <UploadCloud className="w-7 h-7" />
          )}
        </div>

        <div>
          <p className="text-sm font-black text-slate-800">
            {isCompressing ? "جاري ضغط ومعالجة الصور..." : "اسحب الصور وأسقطها هنا، أو اضغط للاختيار"}
          </p>
          <p className="text-[11px] font-bold text-slate-400 mt-1">يتم ضغط الصور تلقائياً لسرعة تحميل فائقة</p>
        </div>
      </div>

      {/* شبكة الصور */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 pt-2">
          {images.map((img, idx) => (
            <div key={idx} className="relative group rounded-2xl overflow-hidden border-2 border-slate-200 aspect-square bg-slate-100 shadow-xs">
              <img src={img} alt={`رفع ${idx + 1}`} className="w-full h-full object-cover" />

              {idx === 0 ? (
                <span className="absolute top-2 right-2 bg-emerald-600 text-white text-[10px] font-black px-2.5 py-1 rounded-xl shadow-md flex items-center gap-1">
                  <Star className="w-3 h-3 fill-white" />
                  <span>الغلاف</span>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setAsCover(idx)}
                  className="absolute top-2 right-2 bg-slate-900/80 hover:bg-slate-900 text-white text-[10px] font-black px-2.5 py-1 rounded-xl opacity-0 group-hover:opacity-100 transition-all cursor-pointer backdrop-blur-xs"
                >
                  تعيين كغلاف
                </button>
              )}

              <button
                type="button"
                onClick={() => handleRemove(idx)}
                className="absolute bottom-2 left-2 bg-rose-600 hover:bg-rose-700 text-white p-1.5 rounded-xl opacity-0 group-hover:opacity-100 transition-all cursor-pointer shadow-md"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}