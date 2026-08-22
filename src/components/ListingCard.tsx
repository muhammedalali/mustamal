"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Gauge, Fuel, Calendar, MapPin, Sliders, ShieldCheck } from "lucide-react";

export interface ListingItem {
  id: string;
  title?: string;
  price?: number | string;
  images?: string[];
  brand?: string;
  model?: string;
  year?: number | string;
  km?: number | string;
  fuelType?: string;
  transmission?: string;
  city?: string;
  district?: string;
  bodyDamageReport?: Record<string, string>;
  createdAt?: string;
}

interface ListingCardProps {
  listing: ListingItem;
}

export default function ListingCard({ listing }: ListingCardProps) {
  // 1. معالجة وحساب تقرير فحص الهيكل
  const bodyReport = listing.bodyDamageReport || {};
  const totalCheckedParts = Object.keys(bodyReport).length;
  
  const replacedCount = Object.values(bodyReport).filter((status) => status === "replaced").length;
  const paintedCount = Object.values(bodyReport).filter((status) => status === "painted" || status === "local").length;

  // تحديد شارة حالة الفحص الظاهرة على الصورة
  const getBodyBadge = () => {
    if (totalCheckedParts === 0 || (replacedCount === 0 && paintedCount === 0)) {
      return {
        label: "أصلي وكالة",
        bgStyle: "bg-emerald-600/90 text-white border-emerald-400/30",
      };
    }
    if (replacedCount > 0) {
      return {
        label: `${replacedCount} قطع مبدلة`,
        bgStyle: "bg-rose-600/90 text-white border-rose-400/30",
      };
    }
    return {
      label: `${paintedCount} قطع بويا/دهان`,
      bgStyle: "bg-blue-600/90 text-white border-blue-400/30",
    };
  };

  const badge = getBodyBadge();

  // 2. تنسيق السعر
  const formattedPrice = listing.price
    ? Number(listing.price).toLocaleString("ar-EG")
    : "0";

  return (
    <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-xl hover:border-blue-300 transition-all duration-300 group flex flex-col justify-between font-sans" dir="rtl">
      
      {/* القسم العلوي: الصورة والسعر وشارة الفحص */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 select-none">
        <Image
          src={listing.images && listing.images.length > 0 ? listing.images[0] : "/placeholder-car.jpg"}
          alt={listing.title || `${listing.brand || ""} ${listing.model || ""}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />

        {/* شارة حالة الهيكل فوق الصورة */}
        <div className="absolute top-3 right-3 z-10">
          <span className={`px-3 py-1 rounded-xl text-xs font-black backdrop-blur-md border shadow-xs flex items-center gap-1.5 ${badge.bgStyle}`}>
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{badge.label}</span>
          </span>
        </div>

        {/* السعر في زاوية الصورة */}
        <div className="absolute bottom-3 right-3 z-10 bg-slate-950/85 backdrop-blur-md px-3.5 py-1.5 rounded-2xl text-white font-black text-sm shadow-md border border-white/10">
          {formattedPrice} <span className="text-xs text-emerald-400 font-extrabold">TL</span>
        </div>
      </div>

      {/* القسم السفلي: معلومات ومواصفات المركبة */}
      <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
        
        {/* عنوان الإعلان والموقع */}
        <div className="space-y-1">
          <h3 className="font-black text-slate-900 text-sm sm:text-base line-clamp-1 group-hover:text-blue-600 transition-colors">
            {listing.title || `${listing.brand || ""} ${listing.model || ""} ${listing.year || ""}`}
          </h3>
          <p className="text-xs font-bold text-slate-400 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>{listing.city || "البورصة"} {listing.district ? `/ ${listing.district}` : ""}</span>
          </p>
        </div>

        {/* شبكة المواصفات السريعة (السنة، الكيلومترات، الوقود، الجير) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 py-2 px-2.5 rounded-2xl bg-slate-50 border border-slate-100 text-[11px] font-black text-slate-700">
          
          <div className="flex items-center gap-1 truncate" title="سنة الصنع">
            <Calendar className="w-3.5 h-3.5 text-blue-500 shrink-0" />
            <span className="truncate">{listing.year || "----"}</span>
          </div>

          <div className="flex items-center gap-1 truncate" title="المسافة المقطوعة">
            <Gauge className="w-3.5 h-3.5 text-blue-500 shrink-0" />
            <span className="truncate">{listing.km ? `${Number(listing.km).toLocaleString()} كم` : "0 كم"}</span>
          </div>

          <div className="flex items-center gap-1 truncate" title="نوع الوقود">
            <Fuel className="w-3.5 h-3.5 text-blue-500 shrink-0" />
            <span className="truncate">{listing.fuelType || "بنزين"}</span>
          </div>

          <div className="flex items-center gap-1 truncate" title="ناقل الحركة">
            <Sliders className="w-3.5 h-3.5 text-blue-500 shrink-0" />
            <span className="truncate">{listing.transmission || "أوتوماتيك"}</span>
          </div>

        </div>

        {/* زر الانتقال لصفحة تفاصيل الإعلان والفحص */}
        <Link
          href={`/listing/${listing.id}`}
          className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-blue-600 text-slate-800 hover:text-white font-black text-xs transition-all duration-200 text-center block mt-1 active:scale-98 shadow-2xs"
        >
          عرض التفاصيل وتقرير الفحص الكامل
        </Link>

      </div>

    </div>
  );
}