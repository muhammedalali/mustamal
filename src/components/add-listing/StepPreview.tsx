"use client";

import React, { useState } from "react";
import {
  MapPin,
  Tag,
  Phone,
  MessageCircle,
  Eye,
  CheckCircle2,
  Calendar,
  Sparkles,
  ShieldCheck,
  Gauge,
  BadgeDollarSign,
  Loader2,
  AlertCircle
} from "lucide-react";
import { useListing } from "@/context/ListingContext";
import { createClient } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import AuthModal from "@/components/AuthModal";

export default function StepPreview() {
  const { formData, isCarCategory, bodyStats, setCurrentStep, resetForm } = useListing();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const coverImage = formData.images && formData.images.length > 0 ? formData.images[0] : null;

  const handlePublish = async () => {
    try {
      setLoading(true);
      setErrorMsg("");

      // 1. التحقق من تسجيل دخول المستخدم
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) {
        setIsAuthOpen(true);
        setLoading(false);
        return;
      }

      // 2. رفع الإعلان إلى جدول listings
      const numericPrice = parseFloat(String(formData.price || "0").replace(/,/g, "")) || 0;

      const { error } = await supabase.from("listings").insert([
        {
          user_id: session.user.id,
          title: formData.title || "إعلان بدون عنوان",
          description: formData.description || "",
          price: numericPrice,
          category: formData.category || "عام",
          city: formData.city || "دمشق",
          contact_phone: formData.contactPhone || "",
          images: formData.images || [],
          specs: {
            brand: formData.brand || null,
            model: formData.model || null,
            year: formData.year || null,
            transmission: formData.transmission || null,
            fuelType: formData.fuelType || null,
            currency: formData.currency || "USD",
            isNegotiable: formData.isNegotiable || false,
            district: formData.district || null,
            contactWhatsapp: formData.contactWhatsapp || null,
            bodyStats: isCarCategory ? bodyStats : null,
          },
        },
      ]);

      if (error) throw error;

      // 3. إعادة تعيين الحقول والتوجه للملف الشخصي
      if (resetForm) resetForm();
      router.push("/profile");
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "حدث خطأ أثناء نشر الإعلان. يرجى إعادة المحاولة.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200" dir="rtl">
      {/* شريط الإشعارات العلوي للمعاينة */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-3xl p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 border border-slate-700">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
            <Eye className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="text-base font-black flex items-center gap-2">
              <span>معاينة مظهر الإعلان المباشر</span>
              <span className="text-[10px] bg-emerald-500/30 text-emerald-300 px-2.5 py-0.5 rounded-full border border-emerald-500/30 font-bold">جاهز للنشر</span>
            </h2>
            <p className="text-xs font-bold text-slate-300 mt-0.5">هكذا سيظهر إعلانك لكافة زوار وباحثين السوق</p>
          </div>
        </div>

        <button
          onClick={() => setCurrentStep(8)}
          className="text-xs font-black text-slate-900 bg-emerald-400 hover:bg-emerald-300 px-5 py-2.5 rounded-2xl transition cursor-pointer active:scale-95 shadow-md"
        >
          تعديل البيانات
        </button>
      </div>

      {errorMsg && (
        <div className="p-4 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-black rounded-2xl flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* بطاقة العرض الرئيسية الفاخرة */}
      <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-xl overflow-hidden">
        
        {/* صورة الغلاف الرئيسية والشارات */}
        <div className="relative w-full h-72 sm:h-96 bg-slate-900 flex items-center justify-center overflow-hidden">
          {coverImage ? (
            <img src={coverImage} alt="غلاف الإعلان" className="w-full h-full object-cover" />
          ) : (
            <div className="text-center text-slate-500 space-y-2">
              <Tag className="w-12 h-12 mx-auto stroke-[1.5]" />
              <span className="text-xs font-black block">لم يتم إضافة صور للإعلان</span>
            </div>
          )}

          <div className="absolute top-4 right-4 flex items-center gap-2">
            <span className="bg-slate-900/80 backdrop-blur-md text-white text-xs font-black px-3.5 py-1.5 rounded-xl border border-white/20 shadow-lg">
              {formData.category || "عام"}
            </span>
            {formData.isNegotiable && (
              <span className="bg-emerald-600 text-white text-xs font-black px-3.5 py-1.5 rounded-xl shadow-lg flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 fill-white" />
                <span>قابل للتفاوض</span>
              </span>
            )}
          </div>

          <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-md text-emerald-400 text-lg font-black px-5 py-2.5 rounded-2xl border border-emerald-500/30 shadow-2xl flex items-center gap-1.5">
            <BadgeDollarSign className="w-5 h-5" />
            <span>{formData.price || "0"} {formData.currency === "USD" ? "$" : "ل.س"}</span>
          </div>
        </div>

        {/* تفاصيل الإعلان */}
        <div className="p-6 sm:p-8 space-y-6">
          
          <div className="space-y-2 pb-6 border-b-2 border-slate-100">
            <h1 className="text-2xl font-black text-slate-900 leading-snug">{formData.title || "عنوان الإعلان..."}</h1>
            <div className="flex flex-wrap items-center gap-3 text-xs font-black text-slate-500">
              <span className="flex items-center gap-1 text-slate-700 bg-slate-100 px-3 py-1 rounded-xl">
                <MapPin className="w-4 h-4 text-[#00aaff]" />
                <span>{formData.city || "المحافظة غير محددة"} {formData.district ? `- ${formData.district}` : ""}</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-slate-700 bg-slate-100 px-3 py-1 rounded-xl">
                <Calendar className="w-4 h-4 text-amber-500" />
                <span>نُشر الآن</span>
              </span>
            </div>
          </div>

          {/* سطر مواصفات السيارات إن وجدت */}
          {isCarCategory && (
            <div className="space-y-4 bg-slate-50 p-5 rounded-3xl border border-slate-200">
              <h3 className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                <Gauge className="w-4 h-4 text-[#00aaff]" />
                <span>المواصفات الفنية المحددة للمركبة:</span>
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-black">
                <div className="bg-white p-3 rounded-2xl border border-slate-200">
                  <span className="text-slate-400 block text-[10px]">الماركة والموديل:</span>
                  <span className="text-slate-900 block mt-0.5">{formData.brand} - {formData.model}</span>
                </div>
                <div className="bg-white p-3 rounded-2xl border border-slate-200">
                  <span className="text-slate-400 block text-[10px]">سنة الصنع:</span>
                  <span className="text-slate-900 block mt-0.5">{formData.year || "غير محدد"}</span>
                </div>
                <div className="bg-white p-3 rounded-2xl border border-slate-200">
                  <span className="text-slate-400 block text-[10px]">ناقل الحركة (الجير):</span>
                  <span className="text-slate-900 block mt-0.5">{formData.transmission || "غير محدد"}</span>
                </div>
                <div className="bg-white p-3 rounded-2xl border border-slate-200">
                  <span className="text-slate-400 block text-[10px]">نوع الوقود:</span>
                  <span className="text-slate-900 block mt-0.5">{formData.fuelType || "غير محدد"}</span>
                </div>
              </div>

              {/* ملخص فحص Ekspertiz */}
              <div className="p-3 bg-emerald-500/10 text-emerald-950 rounded-2xl border border-emerald-500/20 text-xs font-black flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>نتائج فحص الهيكل: {bodyStats.original} قطع أصلية • {bodyStats.painted} بويا • {bodyStats.replaced} تبديل • {bodyStats.local} موضعي</span>
              </div>
            </div>
          )}

          {/* الوصف */}
          <div className="space-y-2">
            <h3 className="text-sm font-black text-slate-900">الوصف والتفاصيل الكاملة:</h3>
            <div className="p-5 rounded-3xl bg-slate-50 border border-slate-200 text-sm font-bold text-slate-800 leading-relaxed whitespace-pre-line">
              {formData.description || "لا يوجد وصف إضافي مكتوب للإعلان."}
            </div>
          </div>

          {/* أزرار طرق التواصل */}
          <div className="pt-4 border-t-2 border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {formData.contactPhone && (
              <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-between font-black text-xs text-blue-950">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-blue-600" />
                  <span>الاتصال المباشر: {formData.contactPhone}</span>
                </div>
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
              </div>
            )}

            {formData.contactWhatsapp && (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between font-black text-xs text-emerald-950">
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  <span>الواتساب: {formData.contactWhatsapp}</span>
                </div>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
            )}
          </div>

        </div>
      </div>

      {/* زر النشر الفعلي لقاعدة البيانات */}
      <div className="pt-4">
        <button
          onClick={handlePublish}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black text-base py-4 px-8 rounded-3xl shadow-xl shadow-emerald-500/20 transition-all cursor-pointer active:scale-98 disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>جاري النشر في سوق مستعمل...</span>
            </>
          ) : (
            <>
              <CheckCircle2 className="w-5 h-5" />
              <span>تأكيد ونشر الإعلان الآن</span>
            </>
          )}
        </button>
      </div>

      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
}