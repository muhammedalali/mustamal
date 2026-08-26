"use client";

import React, { useState, useEffect, useMemo, use, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  ArrowRight, 
  MapPin, 
  Search, 
  SearchX, 
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Heart,
  LayoutGrid,
  List,
  User,
  Plus
} from "lucide-react";
import { createClient } from "@/lib/supabase";

const CATEGORY_MAP: Record<string, string> = {
  cars: "مركبات وسيارات",
  realestate: "عقارات وأملاك",
  electronics: "إلكترونيات وأجهزة",
  furniture: "أثاث وديكور منزلي",
  jobs: "وظائف وأعمال",
  services: "خدمات ودعم",
  pets: "حيوانات أليفة ومستلزماتها",
  fashion: "أزياء وملابس",
  other: "أشياء أخرى ومستعمل",
  all: "جميع الإعلانات"
};

const SYRIAN_CITIES = [
  "كل المحافظات", "دمشق", "ريف دمشق", "حلب", "حمص", "اللاذقية", 
  "حماة", "طرطوس", "إدلب", "دير الزور", "درعا"
];

function InteractiveCardSlider({ item, isListView }: { item: any; isListView: boolean }) {
  const router = useRouter();
  const [curr, setCurr] = useState(0);
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);
  const isSwiping = useRef<boolean>(false);

  const images = item.images && item.images.length > 0 
    ? item.images 
    : ["https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&auto=format&fit=crop&q=60"];

  const nextImage = (e?: React.MouseEvent) => {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    setCurr((p) => (p === images.length - 1 ? 0 : p + 1));
  };

  const prevImage = (e?: React.MouseEvent) => {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    setCurr((p) => (p === 0 ? images.length - 1 : p - 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    isSwiping.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
    if (Math.abs(touchStartX.current - touchEndX.current) > 15) {
      isSwiping.current = true;
    }
  };

  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 45) {
      nextImage();
    } else if (touchStartX.current - touchEndX.current < -45) {
      prevImage();
    }
  };

  const handleCardClick = () => {
    if (!isSwiping.current) {
      router.push(`/listing/${item.id}`);
    }
  };

  if (isListView) {
    return (
      <div
        onClick={handleCardClick}
        className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-[#00aaff] transition flex flex-row items-center p-3 gap-4 cursor-pointer"
      >
        <div 
          className="w-28 sm:w-36 h-24 rounded-xl overflow-hidden shrink-0 relative"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <img src={images[curr]} alt={item.title} className="w-full h-full object-cover pointer-events-none" />
        </div>
        <div className="flex-1 min-w-0 space-y-1">
          <span className="text-sm font-black text-emerald-600 block">
            {Number(item.price || 0).toLocaleString()} {item.specs?.currency || "USD"}
          </span>
          <h3 className="font-black text-xs text-slate-900 truncate">
            {item.title}
          </h3>
          <div className="flex items-center gap-3 text-[10px] text-slate-400 font-bold">
            <span className="flex items-center gap-0.5">
              <MapPin className="w-3 h-3 text-[#00aaff]" />
              {item.city}
            </span>
            <span>{item.category}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={handleCardClick}
      className="group outline-none flex flex-col bg-white rounded-2xl border border-slate-200 hover:border-[#00aaff] hover:shadow-lg transition-all duration-300 overflow-hidden p-2.5 sm:p-3 relative cursor-pointer"
    >
      <div
        className="relative w-full aspect-[4/3] bg-slate-100 rounded-xl overflow-hidden select-none"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <img
          src={images[curr]}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none"
        />

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={prevImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition hover:bg-black/80 shadow-md z-10"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition hover:bg-black/80 shadow-md z-10"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="absolute bottom-2 right-2 bg-black/60 text-white text-[10px] font-black px-2 py-0.5 rounded">
              {curr + 1} / {images.length}
            </div>
          </>
        )}
      </div>

      <div className="pt-2.5 sm:pt-3 flex flex-col flex-1 justify-between space-y-2 text-center">
        <h3 className="text-sm font-black text-slate-800 group-hover:text-[#00aaff] line-clamp-2 leading-snug">
          {item.title}
        </h3>

        <div className="pt-2 border-t border-slate-100 space-y-0.5">
          <span className="text-sm sm:text-base font-black text-emerald-600 block">
            {Number(item.price || 0).toLocaleString()} {item.specs?.currency || "USD"}
          </span>
          <span className="text-[11px] font-bold text-slate-400 block truncate">
            {item.city} {item.district ? `- ${item.district}` : ""}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;
  const categoryTitle = CATEGORY_MAP[slug] || "جميع الإعلانات";
  const isAll = slug === "all";

  const [listings, setListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(40);
  const [loadingMore, setLoadingMore] = useState(false);

  const [search, setSearch] = useState("");
  const [city, setCity] = useState("كل المحافظات");
  const [sortBy, setSortBy] = useState<"newest" | "price_low" | "price_high">("newest");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  useEffect(() => {
    async function fetchCategoryData() {
      try {
        setLoading(true);
        const supabase = createClient();
        if (!supabase) return;

        let query = supabase.from("listings").select("*");
        if (!isAll) {
          query = query.eq("category", categoryTitle);
        }

        const { data, error } = await query.order("created_at", { ascending: false });
        if (data && !error) {
          setListings(data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchCategoryData();
  }, [categoryTitle, isAll]);

  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 300 &&
        !loading &&
        !loadingMore &&
        visibleCount < listings.length
      ) {
        setLoadingMore(true);
        setTimeout(() => {
          setVisibleCount((prev) => prev + 40);
          setLoadingMore(false);
        }, 600);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading, loadingMore, visibleCount, listings.length]);

  const filtered = useMemo(() => {
    return listings
      .filter((item) => {
        const q = search.toLowerCase().trim();
        const matchSearch = q === "" || item.title?.toLowerCase().includes(q) || item.city?.toLowerCase().includes(q);
        const matchCity = city === "كل المحافظات" || item.city === city;
        return matchSearch && matchCity;
      })
      .sort((a, b) => {
        if (sortBy === "price_low") return (a.price || 0) - (b.price || 0);
        if (sortBy === "price_high") return (b.price || 0) - (a.price || 0);
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      });
  }, [listings, search, city, sortBy]);

  const displayedListings = useMemo(() => {
    return filtered.slice(0, visibleCount);
  }, [filtered, visibleCount]);

  return (
    <div dir="rtl" className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans pb-24 antialiased selection:bg-[#00aaff] selection:text-white">
      
      {/* 1. الهيدر مع مربع البحث في الوسط */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition">
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/" className="flex items-center">
              <img
                src="/logo.png"
                alt="Logo"
                className="h-8 sm:h-9 w-auto object-contain"
              />
            </Link>
          </div>

          <div className="flex-1 max-w-xl relative flex items-center">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`بحث داخل ${categoryTitle}...`}
              className="w-full h-10 pr-3.5 pl-10 text-xs font-bold text-slate-800 bg-slate-100/80 rounded-xl border border-slate-200 outline-none focus:border-[#00aaff] focus:bg-white transition-all"
            />
            <button
              type="button"
              className="absolute left-1 top-1 bottom-1 px-3 bg-[#00aaff] hover:bg-[#0090d8] text-white flex items-center justify-center rounded-lg transition"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/profile"
              className="w-10 h-10 rounded-2xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 transition"
              title="الملف الشخصي"
            >
              <User className="w-5 h-5" />
            </Link>
            <Link href="/add-listing" className="text-xs font-black bg-[#00aaff] text-white px-4 py-2 rounded-xl shadow-xs">
              أضف إعلانك
            </Link>
          </div>
        </div>
      </header>

      {/* 2. شريط أدوات الفلترة وأزرار العرض (شبكي / قائمة) */}
      <section className="bg-white border-b border-slate-200 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 outline-none cursor-pointer"
            >
              {SYRIAN_CITIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e: any) => setSortBy(e.target.value)}
              className="h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 outline-none cursor-pointer"
            >
              <option value="newest">الأحدث</option>
              <option value="price_low">الأقل سعراً</option>
              <option value="price_high">الأعلى سعراً</option>
            </select>
          </div>

          {/* أزرار العرض: شبكي / قائمة */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-lg transition ${viewMode === "grid" ? "bg-[#00aaff] text-white shadow-xs" : "text-slate-500"}`}
              title="عرض شبكي"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`p-1.5 rounded-lg transition ${viewMode === "list" ? "bg-[#00aaff] text-white shadow-xs" : "text-slate-500"}`}
              title="عرض قائمة"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. محتوى عرض الإعلانات */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="mb-4">
          <h1 className="text-base font-black text-slate-900">{categoryTitle}</h1>
          <span className="text-xs text-slate-400 font-bold">عرض {displayedListings.length} من أصل {filtered.length} إعلان</span>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-28 gap-3">
            <div className="relative flex items-center justify-center">
              <div className="w-20 h-20 rounded-full border-2 border-slate-100 border-t-[#00aaff] animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <img
                  src="/logo.png"
                  alt="تحميل"
                  className="w-10 h-10 object-contain opacity-80 animate-pulse pointer-events-none"
                />
              </div>
            </div>
            <span className="text-xs font-bold text-slate-400 animate-pulse">
              جاري تحميل إعلانات القسم...
            </span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center space-y-3 border border-slate-200">
            <SearchX className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="text-sm font-black text-slate-900">لا توجد إعلانات مطابقة</h3>
            <p className="text-xs text-slate-400 font-bold">يمكنك تجربة تغيير المحافظة أو إضافة إعلان جديد.</p>
          </div>
        ) : (
          <>
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
                  : "flex flex-col gap-3"
              }
            >
              {displayedListings.map((item) => (
                <InteractiveCardSlider key={item.id} item={item} isListView={viewMode === "list"} />
              ))}
            </div>

            {loadingMore && (
              <div className="flex items-center justify-center gap-3 py-10 animate-in fade-in-50">
                <div className="relative flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full border-2 border-slate-100 border-t-[#00aaff] animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <img
                      src="/logo.png"
                      alt="تحميل"
                      className="w-5 h-5 object-contain opacity-80 animate-pulse pointer-events-none"
                    />
                  </div>
                </div>
                <span className="text-xs font-black text-slate-500">جاري تحميل المزيد من الإعلانات...</span>
              </div>
            )}
          </>
        )}
      </main>

    </div>
  );
}