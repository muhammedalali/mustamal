import React, { useState, useRef } from 'react';
import { UploadCloud, X, Star, Image as ImageIcon } from 'lucide-react';

export default function ImageUploader({ maxImages = 6, onImagesChange }) {
  const [images, setImages] = useState([]);
  const [coverIndex, setCoverIndex] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  // معالجة اختيار الملفات
  const handleFiles = (files) => {
    const validFiles = Array.from(files).filter((file) =>
      file.type.startsWith('image/')
    );

    if (images.length + validFiles.length > maxImages) {
      alert(`الحد الأقصى المسموح به هو ${maxImages} صور فقط.`);
      return;
    }

    const newImages = validFiles.map((file) => ({
      id: Math.random().toString(36).substring(2, 9),
      file,
      url: URL.createObjectURL(file),
    }));

    const updated = [...images, ...newImages];
    setImages(updated);
    if (onImagesChange) onImagesChange(updated, coverIndex);
  };

  // حذف صورة
  const removeImage = (id, e) => {
    e.stopPropagation();
    const updated = images.filter((img) => img.id !== id);
    setImages(updated);
    if (coverIndex >= updated.length) {
      setCoverIndex(0);
    }
    if (onImagesChange) onImagesChange(updated, 0);
  };

  // تعيين كصورة رئيسية
  const setAsCover = (index, e) => {
    e.stopPropagation();
    setCoverIndex(index);
    if (onImagesChange) onImagesChange(images, index);
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm" dir="rtl">
      {/* عنوان القسم */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-blue-600" />
            صور الإعلان
          </h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            أضف حتى {maxImages} صور توضح تفاصيل السلعة وحالتها (الصورة الأولى أو المحددة بالنجمة هي الرئيسية).
          </p>
        </div>
        <span className="text-xs font-semibold px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 rounded-full">
          {images.length} / {maxImages}
        </span>
      </div>

      {/* منطقة السحب والإفلات */}
      {images.length < maxImages && (
        <div
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            if (e.dataTransfer.files) handleFiles(e.dataTransfer.files);
          }}
          className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200 ${
            dragOver
              ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/20'
              : 'border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-600 bg-zinc-50/50 dark:bg-zinc-950/50'
          }`}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={(e) => e.target.files && handleFiles(e.target.files)}
            multiple
            accept="image/*"
            className="hidden"
          />
          <div className="flex flex-col items-center justify-center gap-2">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-full">
              <UploadCloud className="w-6 h-6" />
            </div>
            <p className="font-medium text-zinc-800 dark:text-zinc-200">
              اسحب الصور وأفلتها هنا، أو <span className="text-blue-600 dark:text-blue-400 underline">تصفح ملفاتك</span>
            </p>
            <p className="text-xs text-zinc-400">PNG, JPG, WEBP حتى 5 ميجابايت لكل صورة</p>
          </div>
        </div>
      )}

      {/* معرض معاينة الصور */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-6">
          {images.map((img, index) => {
            const isCover = index === coverIndex;
            return (
              <div
                key={img.id}
                className={`relative group aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                  isCover
                    ? 'border-blue-600 shadow-md ring-2 ring-blue-600/20'
                    : 'border-zinc-200 dark:border-zinc-800'
                }`}
              >
                {/* الصورة المعروضة */}
                <img
                  src={img.url}
                  alt={`صورة ${index + 1}`}
                  className="w-full h-full object-cover"
                />

                {/* شارة الغلاف الرئيسي */}
                {isCover && (
                  <div className="absolute top-2 right-2 bg-blue-600 text-white text-[11px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1 shadow">
                    <Star className="w-3 h-3 fill-current" />
                    الرئيسية
                  </div>
                )}

                {/* أدوات التحكم فوق الصورة */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-2">
                  {!isCover && (
                    <button
                      type="button"
                      onClick={(e) => setAsCover(index, e)}
                      title="تعيين كصورة رئيسية"
                      className="p-2 bg-white/90 dark:bg-zinc-800/90 text-zinc-800 dark:text-zinc-200 rounded-lg hover:bg-white transition"
                    >
                      <Star className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={(e) => removeImage(img.id, e)}
                    title="حذف الصورة"
                    className="p-2 bg-red-600/90 text-white rounded-lg hover:bg-red-600 transition"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}