"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, MapPin, Clock, ShieldCheck, Sparkles } from "lucide-react";

export interface ListingItem {
  id: number;
  title: string;
  category: string;
  price: string;
  location: string;
  time: string;
  image: string;
  delivery: boolean;
}

interface ListingCardProps {
  item: ListingItem;
  viewMode: "grid" | "list";
}

export default function ListingCard({ item, viewMode }: ListingCardProps) {
  const [isLiked, setIsLiked] = useState(false);

  const toggleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsLiked(!isLiked);
  };

  if (viewMode === "grid") {
    return (
      <Link
        href={`/listing/${item.id}`}
        className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-blue-300 shadow-2xs hover:shadow-xl transition-all duration-300 group flex flex-col cursor-pointer w-full hover:-translate-y-1.5 relative"
      >
        {/* الصورة */}
        <div className="relative aspect-4/3 w-full bg-slate-100 overflow-hidden">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500 ease-out"
          />
          
          {/* شارة التوصيل */}
          {item.delivery && (
            <span className="absolute top-2.5 right-2.5 bg-[#00aaff]/90 backdrop-blur-md text-white text-[10px] font-black px-2.5 py-1 rounded-lg shadow-sm flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              توصيل متاح
            </span>
          )}

          {/* زر المفضلة التفاعلي */}
          <button
            onClick={toggleLike}
            className={`absolute top-2.5 left-2.5 p-2 rounded-xl backdrop-blur-md transition-all duration-200 shadow-sm cursor-pointer ${
              isLiked
                ? "bg-white text-red-500 scale-110"
                : "bg-black/30 text-white hover:bg-white hover:text-red-500"
            }`}
          >
            <Heart className={`w-4 h-4 ${isLiked ? "fill-red-500" : ""}`} />
          </button>
        </div>

        {/* معلومات البطاقة */}
        <div className="p-4 flex flex-col justify-between flex-1 gap-3">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-lg font-black text-[#00aaff] tracking-tight">
                {item.price}
              </span>
              <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">
                {item.category}
              </span>
            </div>
            
            <h3 className="text-xs font-black text-slate-800 line-clamp-2 leading-relaxed group-hover:text-[#00aaff] transition-colors duration-200">
              {item.title}
            </h3>
          </div>

          <div className="text-[11px] font-bold text-slate-400 pt-2.5 border-t border-slate-100 flex items-center justify-between">
            <span className="flex items-center gap-1 text-slate-500 line-clamp-1">
              <MapPin className="w-3.5 h-3.5 text-[#00aaff] shrink-0" />
              {item.location}
            </span>
            <span className="flex items-center gap-1 shrink-0 text-slate-400">
              <Clock className="w-3 h-3" />
              {item.time}
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/listing/${item.id}`}
      className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-blue-300 shadow-2xs hover:shadow-md transition-all duration-300 group flex flex-row items-center p-3.5 gap-4 cursor-pointer w-full hover:-translate-y-0.5 relative"
    >
      <div className="relative w-40 sm:w-48 h-32 shrink-0 bg-slate-100 rounded-xl overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500 ease-out"
        />
        {item.delivery && (
          <span className="absolute top-2 right-2 bg-[#00aaff]/90 backdrop-blur-md text-white text-[10px] font-black px-2 py-0.5 rounded-md shadow-sm">
            توصيل متاح
          </span>
        )}
      </div>

      <div className="flex-1 flex flex-col justify-between h-full py-1">
        <div>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xl font-black text-[#00aaff]">
                {item.price}
              </span>
              <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">
                {item.category}
              </span>
            </div>
            
            <button
              onClick={toggleLike}
              className={`p-2 rounded-xl transition-all cursor-pointer ${
                isLiked ? "bg-red-50 text-red-500" : "text-slate-400 hover:text-red-500 hover:bg-slate-100"
              }`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? "fill-red-500" : ""}`} />
            </button>
          </div>

          <h3 className="text-sm font-black text-slate-800 line-clamp-2 mt-1.5 group-hover:text-[#00aaff] transition-colors">
            {item.title}
          </h3>
        </div>

        <div className="text-xs font-bold text-slate-400 flex items-center gap-5 pt-2.5 border-t border-slate-100 mt-2">
          <span className="flex items-center gap-1.5 text-slate-500">
            <MapPin className="w-3.5 h-3.5 text-[#00aaff]" />
            {item.location}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {item.time}
          </span>
          <span className="hidden sm:flex items-center gap-1 text-emerald-600 font-extrabold mr-auto text-[11px]">
            <ShieldCheck className="w-3.5 h-3.5" />
            معتمد
          </span>
        </div>
      </div>
    </Link>
  );
}