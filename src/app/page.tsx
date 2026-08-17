"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  Grid,
  List as ListIcon,
  MapPin,
  Plus,
  XCircle,
  Sparkles as SparklesIcon,
  User,
  X,
  Check,
  ChevronDown,
} from "lucide-react";
import { categories, listings } from "../data/mockData";
import ListingCard, { ListingItem } from "../components/ListingCard";
import ListingSkeleton from "../components/ListingSkeleton";

const syrianCities = [
  "جميع المدن",
  "دمشق",
  "حلب",
  "حمص",
  "اللاذقية",
  "حماة",
  "طرطوس",
  "إدلب",
  "دير الزور",
  "الرقة",
  "الحسكة",
  "درعا",
  "السويداء",
  "القنيطرة",
  "ريف دمشق",
];

export default function HomePage() {
  const [selectedCategoryTitle, setSelectedCategoryTitle] = useState<string | null>(null);
  const [selectedCity, setSelectedCity] = useState<string>("جميع المدن");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCityDrawerOpen, setIsCityDrawerOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const searchContainerRef = useRef<HTMLDivElement>(null);

  // إغلاق قائمة البحث عند النقر خارجها
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setIsSearchOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // تشغيل وميض التحميل عند تغيير أي فلتر
  const handleCategoryChange = (title: string | null) => {
    setIsLoading(true);
    setSelectedCategoryTitle(title);
    setTimeout(() => setIsLoading(false), 250);
  };

  const handleCityChange = (city: string) => {
    setIsLoading(true);
    setSelectedCity(city);
    setIsCityDrawerOpen(false);
    setTimeout(() => setIsLoading(false), 250);
  };

  // فلترة الإعلانات
  const filteredListings = listings.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      !selectedCategoryTitle || item.category === selectedCategoryTitle;

    const matchesCity =
      selectedCity === "جميع المدن" || item.location.includes(selectedCity);

    return matchesSearch && matchesCategory && matchesCity;
  });

  return (
    <div dir="rtl" className="min-h-screen w-full bg-[#f4f5f7] text-slate-800 pb-24 font-sans flex flex-col items-center relative overflow-x-hidden">
      
      {/* 1. الهيدر الرئيسي فقط في أعلى الصفحة */}
      <header className="w-full bg-white/95 backdrop-blur-md shadow-2xs sticky top-0 z-40 border-b border-slate-200/80 h-16 max-h-16 flex items-center">
        <div className="w-full max-w-7xl mx-auto px-6 flex items-center justify-between gap-4 h-full">
          
          {/* الشعار بحجمه الدقيق الثابت */}
          <div className="relative w-43.75 h-12 shrink-0 flex items-center overflow-hidden">
            <Link href="/" className="w-full h-full flex items-center">
              <img
                src="/logo.png"
                alt="سوق المستعمل"
                className="absolute right-0 top-1/2 -translate-y-1/2 w-43.75 h-auto object-contain pointer-events-none"
              />
            </Link>
          </div>

          {/* زر المدن والمناطق العصري */}
          <button
            onClick={() => setIsCityDrawerOpen(true)}
            className="hidden lg:flex items-center gap-2 bg-slate-50 hover:bg-blue-50/60 text-slate-800 hover:text-[#00aaff] px-4 h-11 rounded-2xl font-black text-xs transition-all duration-200 shrink-0 shadow-2xs border border-slate-200/80 hover:border-blue-200 cursor-pointer active:scale-95 group"
          >
            <div className="p-1 bg-white rounded-lg shadow-2xs group-hover:bg-[#00aaff] group-hover:text-white transition-colors text-[#00aaff]">
              <MapPin className="w-3.5 h-3.5 stroke-[2.5]" />
            </div>
            <span className="tracking-tight">{selectedCity === "جميع المدن" ? "المدن والمناطق" : selectedCity}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#00aaff] transition-colors" />
          </button>

          {/* شريط البحث المطور */}
          <div ref={searchContainerRef} className="relative flex-1 max-w-lg">
            <div className="flex items-center bg-slate-100/80 hover:bg-slate-100 rounded-2xl border border-slate-200/70 focus-within:border-[#00aaff] focus-within:bg-white focus-within:shadow-md focus-within:ring-2 focus-within:ring-[#00aaff]/10 transition-all overflow-hidden h-11 p-1">
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setIsSearchOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchOpen(true);
                }}
                placeholder="ابحث عن سيارات، شقق، أجهزة، أثاث..."
                className="w-full bg-transparent px-3 text-xs outline-none text-slate-900 placeholder-slate-400 font-black h-full"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="p-1 text-slate-400 hover:text-slate-600 transition"
                >
                  <XCircle className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="bg-[#00aaff] hover:bg-[#0095e0] text-white px-4 h-full text-xs font-black rounded-xl flex items-center gap-1.5 transition-all shrink-0 cursor-pointer active:scale-95 shadow-xs"
              >
                <Search className="w-3.5 h-3.5" strokeWidth={2.6} />
                <span>بحث</span>
              </button>
            </div>

            {/* القائمة المنسدلة للبحث */}
            {isSearchOpen && (
              <div className="absolute top-full right-0 left-0 mt-2 bg-white rounded-2xl shadow-2xl border border-slate-200 p-3.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 px-1">
                  <span className="text-[11px] font-black text-slate-400">اختر قسماً للبحث المباشر</span>
                  {selectedCategoryTitle && (
                    <button
                      onClick={() => {
                        handleCategoryChange(null);
                        setIsSearchOpen(false);
                      }}
                      className="text-[10px] font-bold text-[#00aaff] hover:underline cursor-pointer"
                    >
                      إعادة تعيين
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2 max-h-60 overflow-y-auto">
                  {categories.map((cat) => {
                    const Icon = cat.icon;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => {
                          handleCategoryChange(cat.title);
                          setIsSearchOpen(false);
                        }}
                        className="flex items-center gap-2.5 p-2 rounded-xl text-right hover:bg-slate-50 transition cursor-pointer group"
                      >
                        <div className={`p-1.5 rounded-lg ${cat.bg} ${cat.color} group-hover:scale-105 transition`}>
                          <Icon className="w-4 h-4 stroke-[2.3]" />
                        </div>
                        <span className="text-xs font-black text-slate-800 group-hover:text-[#00aaff] transition line-clamp-1">
                          {cat.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* الأزرار الجانبية */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* زر دخول / تسجيل */}
            <button className="flex items-center gap-2 text-xs font-black text-slate-800 hover:text-[#00aaff] bg-slate-100/90 hover:bg-slate-200/80 px-4 h-11 rounded-2xl transition-all duration-200 cursor-pointer active:scale-95 border border-slate-200/70 shadow-2xs">
              <User className="w-4 h-4 text-slate-600" />
              <span>دخول / تسجيل</span>
            </button>

            {/* زر أضف إعلان البرتقالي */}
            <Link
              href="/add-listing"
              className="flex items-center gap-1.5 bg-orange-500 hover:bg-orange-600 text-white text-xs font-black px-3.5 h-11 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer active:scale-95 shrink-0"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span className="leading-none">أضف إعلان</span>
            </Link>
          </div>
        </div>
      </header>

      {/* 2. الحاوية الرئيسية بنفس المسافات الثابتة تماماً */}
      <main 
        className="w-full max-w-7xl px-6 flex flex-col relative z-10"
        style={{ paddingTop: "35px", gap: "35px" }}
      >
        {/* أزرار الأقسام */}
        <section className="w-full relative z-20">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 w-full">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isSelected = selectedCategoryTitle === cat.title;
              return (
                <button
                  key={cat.id}
                  onClick={() =>
                    handleCategoryChange(isSelected ? null : cat.title)
                  }
                  className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all duration-200 text-center cursor-pointer relative z-30 group ${
                    isSelected
                      ? `${cat.activeBg} shadow-lg scale-103`
                      : `bg-white ${cat.border} text-slate-800 hover:shadow-md hover:-translate-y-1`
                  }`}
                >
                  <div
                    className={`p-2.5 rounded-xl mb-1.5 transition-all duration-300 group-hover:scale-110 ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : `${cat.bg} ${cat.color} shadow-2xs`
                    }`}
                  >
                    <Icon className="w-5 h-5 stroke-[2.3]" />
                  </div>
                  
                  <span
                    className={`text-xs font-black leading-tight line-clamp-1 ${
                      isSelected ? "text-white" : "text-slate-800"
                    }`}
                  >
                    {cat.title}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* قسم الإعلانات */}
        <section className="w-full">
          <div className="flex items-center justify-between mb-4 w-full bg-white p-3.5 rounded-2xl border border-slate-200/70 shadow-2xs">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 bg-blue-50 text-[#00aaff] rounded-lg">
                <SparklesIcon className="w-4 h-4" />
              </div>
              <h2 className="text-base font-black text-slate-900">
                {selectedCategoryTitle ? `قسم: ${selectedCategoryTitle}` : "أحدث التوصيات والإعلانات"}
                {selectedCity !== "جميع المدن" && (
                  <span className="text-[#00aaff] font-black mr-1 text-sm">
                    ({selectedCity})
                  </span>
                )}
              </h2>
              {(selectedCategoryTitle || searchQuery || selectedCity !== "جميع المدن") && (
                <button
                  onClick={() => {
                    handleCategoryChange(null);
                    setSearchQuery("");
                    setSelectedCity("جميع المدن");
                  }}
                  className="text-xs text-[#00aaff] hover:underline font-black mr-2 cursor-pointer"
                >
                  (إلغاء التصفية)
                </button>
              )}
            </div>

            <div className="flex items-center gap-1 bg-[#f0f2f5] p-1 rounded-xl">
              <button
                onClick={() => setViewMode("grid")}
                title="عرض شبكة"
                className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-[#00aaff] text-white shadow-2xs"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                title="عرض قائمة"
                className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                  viewMode === "list"
                    ? "bg-[#00aaff] text-white shadow-2xs"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                <ListIcon className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* عرض الهيكل العظمي للتحميل أو البطاقات الأصلية */}
          {isLoading ? (
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full"
                  : "flex flex-col gap-3 w-full"
              }
            >
              {Array.from({ length: 4 }).map((_, idx) => (
                <ListingSkeleton key={idx} viewMode={viewMode} />
              ))}
            </div>
          ) : filteredListings.length === 0 ? (
            <div className="bg-white rounded-2xl p-14 text-center border border-slate-200 shadow-2xs space-y-3">
              <Search className="w-10 h-10 text-slate-300 mx-auto" />
              <h3 className="text-base font-black text-slate-700">لا توجد إعلانات مطابقة</h3>
              <p className="text-xs font-bold text-slate-400">جرب تغيير المدينة أو القسم للحصول على نتائج</p>
            </div>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full">
              {filteredListings.map((item: ListingItem) => (
                <ListingCard key={item.id} item={item} viewMode="grid" />
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-3 w-full">
              {filteredListings.map((item: ListingItem) => (
                <ListingCard key={item.id} item={item} viewMode="list" />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* 3. القائمة الجانبية للمدن السورية */}
      {isCityDrawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            onClick={() => setIsCityDrawerOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-300"
          />

          <div className="relative left-0 top-0 h-full w-80 max-w-full bg-white shadow-2xl z-50 flex flex-col transform transition-transform duration-300 ease-out">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-blue-50 text-[#00aaff] rounded-xl">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900">اختر المدينة أو المحافظة</h3>
                  <span className="text-[11px] font-bold text-slate-400">الجمهورية العربية السورية</span>
                </div>
              </div>
              <button
                onClick={() => setIsCityDrawerOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-1">
              {syrianCities.map((city) => {
                const isSelected = selectedCity === city;
                return (
                  <button
                    key={city}
                    onClick={() => handleCityChange(city)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-black transition cursor-pointer ${
                      isSelected
                        ? "bg-[#00aaff] text-white shadow-xs"
                        : "text-slate-700 hover:bg-slate-100 hover:text-[#00aaff]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <MapPin className={`w-4 h-4 ${isSelected ? "text-white" : "text-slate-400"}`} />
                      <span>{city}</span>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-white stroke-[3]" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}