import React from "react";
import Link from "next/link";
import { MapPin, Tag, ChevronLeft } from "lucide-react";
import { ListingItem } from "@/data/mockData";

export type { ListingItem };

export default function ListingCard({
  item,
  viewMode = "grid",
}: {
  item: ListingItem;
  viewMode?: "grid" | "list";
}) {
  if (viewMode === "list") {
    return (
      <Link
        href={`/listing/${item.id}`}
        className="bg-white rounded-2xl p-4 border border-slate-200/80 hover:border-[#00aaff] shadow-2xs hover:shadow-md transition-all duration-200 flex items-center justify-between gap-4 group cursor-pointer"
      >
        <div className="flex items-center gap-4 flex-1">
          <div className="w-16 h-16 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0 text-slate-400 group-hover:border-[#00aaff] transition">
            <Tag className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-black text-slate-900 group-hover:text-[#00aaff] transition line-clamp-1">
              {item.title}
            </h3>
            <div className="flex items-center gap-3 text-xs font-bold text-slate-400">
              <span className="flex items-center gap-1 text-slate-600">
                <MapPin className="w-3.5 h-3.5 text-[#00aaff]" />
                <span>{item.location}</span>
              </span>
              <span>•</span>
              <span>{item.category}</span>
            </div>
          </div>
        </div>

        <div className="text-left shrink-0">
          <span className="text-sm font-black text-emerald-600 block">
            {item.price} {item.currency === "USD" ? "$" : "ل.س"}
          </span>
          {item.isNegotiable && (
            <span className="text-[10px] font-bold text-slate-400">قابل للتفاوض</span>
          )}
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/listing/${item.id}`}
      className="bg-white rounded-2xl p-4 border border-slate-200/80 hover:border-[#00aaff] shadow-2xs hover:shadow-lg transition-all duration-200 flex flex-col justify-between group cursor-pointer"
    >
      <div className="space-y-3">
        <div className="w-full h-36 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 group-hover:border-[#00aaff] transition relative overflow-hidden">
          <Tag className="w-8 h-8" />
          {item.isNegotiable && (
            <span className="absolute top-2 right-2 bg-emerald-600 text-white text-[10px] font-black px-2 py-0.5 rounded-md shadow-xs">
              قابل للتفاوض
            </span>
          )}
        </div>

        <div>
          <div className="flex justify-between items-start gap-2 mb-1">
            <h3 className="text-xs font-black text-slate-900 group-hover:text-[#00aaff] transition line-clamp-2 leading-snug">
              {item.title}
            </h3>
          </div>
          <span className="text-sm font-black text-emerald-600 block">
            {item.price} {item.currency === "USD" ? "$" : "ل.س"}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 pt-3 mt-3 border-t border-slate-100">
        <div className="flex items-center gap-1 text-slate-600">
          <MapPin className="w-3 h-3 text-[#00aaff]" />
          <span className="truncate max-w-[100px]">{item.location}</span>
        </div>
        <div className="flex items-center gap-0.5 text-slate-500">
          <span>{item.category}</span>
          <ChevronLeft className="w-3 h-3 text-slate-300 group-hover:text-[#00aaff]" />
        </div>
      </div>
    </Link>
  );
}