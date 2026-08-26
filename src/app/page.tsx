"use client";

import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Car,
  Home,
  Laptop,
  Sofa,
  Briefcase,
  Wrench,
  Dog,
  Shirt,
  MoreHorizontal,
  Plus,
  SearchX,
  User,
  ChevronRight,
  ChevronLeft,
  Share2,
  Heart,
  Gauge,
  MapPin,
  Fuel,
  Globe,
  GitCommitHorizontal,
  Maximize2,
  DoorOpen,
  Layers,
  Building,
  Smartphone,
  Cpu,
  HardDrive,
  ShieldCheck,
  CheckCircle2,
  Hammer,
  Clock,
  Award,
  Sparkles,
  Menu,
  X,
  Loader2,
  ArrowLeft,
  ArrowUpRight,
  LayoutGrid,
  ChevronDown
} from "lucide-react";
import { createClient } from "@/lib/supabase";

const INITIAL_BATCH_SIZE = 20;
const MAX_HOME_LISTINGS = 100;

// فئات وأيقونات بنمط فكتور حديث وفخم
const MODERN_LUXURY_CATEGORIES = [
  {
    id: "cars",
    title: "السيارات والمركبات",
    subtitle: "سيارات، دراجات، شاحنات",
    gradient: "from-rose-500/10 via-orange-500/5 to-transparent hover:border-rose-300",
    activeClass: "bg-slate-900 text-white border-slate-900 shadow-lg shadow-slate-900/10",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <path d="M5 11L6.6 6.2C6.8 5.5 7.5 5 8.3 5H15.7C16.5 5 17.2 5.5 17.4 6.2L19 11M3 14V17C3 17.6 3.4 18 4 18H5C5.6 18 6 17.6 6 17V16H18V17C18 17.6 18.4 18 19 18H20C20.6 18 21 17.6 21 17V14C21 12.3 19.7 11 18 11H6C4.3 11 3 12.3 3 14Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="7.5" cy="13.5" r="1.5" fill="#f43f5e"/>
        <circle cx="16.5" cy="13.5" r="1.5" fill="#f43f5e"/>
      </svg>
    )
  },
  {
    id: "realestate",
    title: "العقارات الفاخرة",
    subtitle: "شقق، فلل، أراضي، محلات",
    gradient: "from-amber-500/10 via-yellow-500/5 to-transparent hover:border-amber-300",
    activeClass: "bg-slate-900 text-white border-slate-900 shadow-lg shadow-slate-900/10",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <path d="M3 10L12 3L21 10V20C21 20.6 20.6 21 20 21H4C3.4 21 3 20.6 3 20V10Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M9 21V13H15V21" stroke="#f59e0b" strokeWidth="1.8" strokeLinejoin="round"/>
      </svg>
    )
  },
  {
    id: "electronics",
    title: "الأجهزة الذكية",
    subtitle: "هواتف، حواسيب، شاشات",
    gradient: "from-sky-500/10 via-blue-500/5 to-transparent hover:border-sky-300",
    activeClass: "bg-slate-900 text-white border-slate-900 shadow-lg shadow-slate-900/10",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <rect x="5" y="2" width="14" height="20" rx="3.5" stroke="currentColor" strokeWidth="1.8"/>
        <circle cx="12" cy="18" r="1" fill="#0284c7"/>
        <path d="M10 5H14" stroke="#0284c7" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    )
  },
  {
    id: "furniture",
    title: "الأثاث والديكور",
    subtitle: "غرف نوم، صالونات، مطابخ",
    gradient: "from-emerald-500/10 via-teal-500/5 to-transparent hover:border-emerald-300",
    activeClass: "bg-slate-900 text-white border-slate-900 shadow-lg shadow-slate-900/10",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <path d="M4 11V7C4 5.9 4.9 5 6 5H18C19.1 5 20 5.9 20 7V11M2 12C2 11.4 2.4 11 3 11H21C21.6 11 22 11.4 22 12V16C22 16.6 21.6 17 21 17H3C2.4 17 2 16.6 2 16V12ZM4 17V20M20 17V20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 11V7M15 11V7" stroke="#10b981" strokeWidth="1.5"/>
      </svg>
    )
  },
  {
    id: "jobs",
    title: "فرص الأعمال",
    subtitle: "وظائف شاغرة، شراكات",
    gradient: "from-purple-500/10 via-indigo-500/5 to-transparent hover:border-purple-300",
    activeClass: "bg-slate-900 text-white border-slate-900 shadow-lg shadow-slate-900/10",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="7" width="18" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M8 7V5C8 3.9 8.9 3 10 3H14C15.1 3 16 3.9 16 5V7" stroke="#8b5cf6" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M3 12H21" stroke="#8b5cf6" strokeWidth="1.5"/>
      </svg>
    )
  },
  {
    id: "services",
    title: "الخدمات والصيانة",
    subtitle: "تصليح، نقل، مقاولات",
    gradient: "from-cyan-500/10 via-blue-500/5 to-transparent hover:border-cyan-300",
    activeClass: "bg-slate-900 text-white border-slate-900 shadow-lg shadow-slate-900/10",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <path d="M14.7 6.3C16.3 7.9 16.3 10.4 14.7 12L7.5 19.2C6.7 20 5.4 20 4.6 19.2L4.8 19C4 18.2 4 16.9 4.8 16.1L12 8.9C13.6 7.3 13.1 4.7 14.7 6.3ZM19 5L15 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <circle cx="15.5" cy="8.5" r="1.5" fill="#06b6d4"/>
      </svg>
    )
  },
  {
    id: "fashion",
    title: "الموضة والأزياء",
    subtitle: "ملابس، ساعات، حقائب",
    gradient: "from-pink-500/10 via-rose-500/5 to-transparent hover:border-pink-300",
    activeClass: "bg-slate-900 text-white border-slate-900 shadow-lg shadow-slate-900/10",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <path d="M6 4L9 2H15L18 4L21 8L18 10V21C18 21.6 17.6 22 17 22H7C6.4 22 6 21.6 6 21V10L3 8L6 4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M9 2C9 3.7 10.3 5 12 5C13.7 5 15 3.7 15 2" stroke="#ec4899" strokeWidth="1.8"/>
      </svg>
    )
  },
  {
    id: "parts",
    title: "قطع الغيار",
    subtitle: "إكسسوارات، محركات، بطاريات",
    gradient: "from-teal-500/10 via-emerald-500/5 to-transparent hover:border-teal-300",
    activeClass: "bg-slate-900 text-white border-slate-900 shadow-lg shadow-slate-900/10",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M12 2V4M12 20V22M4 12H2M22 12H20M5.6 5.6L7 7M17 17L18.4 18.4M5.6 18.4L7 17M17 7L18.4 5.6" stroke="#14b8a6" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    )
  }
];

function renderCategorySpecificSpecs(item: any) {
  const specs = item.specs || {};
  const cat = item.category || "";

  if (cat.includes("مركبات") || cat.includes("سيارات") || cat === "cars") {
    return (
      <div className="space-y-2 text-xs text-slate-700 font-bold px-0.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Gauge className="w-3.5 h-3.5 text-slate-400 stroke-[2.2]" />
            <span className="text-[11px]">{specs.mileage ? `${Number(specs.mileage).toLocaleString()} كم` : "جديدة/مستعملة"}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[11px]">{item.city || "دمشق"}</span>
            <MapPin className="w-3.5 h-3.5 text-slate-400 stroke-[2.2]" />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Fuel className="w-3.5 h-3.5 text-slate-400 stroke-[2.2]" />
            <span className="text-[11px]">{specs.fuel_type || "بنزين"}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[11px]">{specs.origin || "سياحية"}</span>
            <Globe className="w-3.5 h-3.5 text-slate-400 stroke-[2.2]" />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <GitCommitHorizontal className="w-3.5 h-3.5 text-slate-400 stroke-[2.2]" />
            <span className="text-[11px]">{specs.transmission || "أوتوماتيك"}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[11px]">{specs.condition || "بحالة ممتازة"}</span>
            <Car className="w-3.5 h-3.5 text-slate-400 stroke-[2.2]" />
          </div>
        </div>
      </div>
    );
  }

  if (cat.includes("عقارات") || cat.includes("أملاك") || cat === "realestate") {
    return (
      <div className="space-y-2 text-xs text-slate-700 font-bold px-0.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Maximize2 className="w-3.5 h-3.5 text-slate-400 stroke-[2.2]" />
            <span className="text-[11px]">{specs.area ? `${specs.area} م²` : "المساحة متوفرة"}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[11px]">{item.city || "دمشق"}</span>
            <MapPin className="w-3.5 h-3.5 text-slate-400 stroke-[2.2]" />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <DoorOpen className="w-3.5 h-3.5 text-slate-400 stroke-[2.2]" />
            <span className="text-[11px]">{specs.rooms ? `${specs.rooms} غرف` : "جاهز للسكن"}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[11px]">{specs.building_type || "طابو أخضر"}</span>
            <Building className="w-3.5 h-3.5 text-slate-400 stroke-[2.2]" />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-slate-400 stroke-[2.2]" />
            <span className="text-[11px]">{specs.floor ? `الطابق ${specs.floor}` : "موقع مميز"}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[11px]">{specs.furnishing || "كسوة ديلوكس"}</span>
            <Home className="w-3.5 h-3.5 text-slate-400 stroke-[2.2]" />
          </div>
        </div>
      </div>
    );
  }

  if (cat.includes("إلكترونيات") || cat.includes("أجهزة") || cat === "electronics") {
    return (
      <div className="space-y-2 text-xs text-slate-700 font-bold px-0.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <HardDrive className="w-3.5 h-3.5 text-slate-400 stroke-[2.2]" />
            <span className="text-[11px]">{specs.storage || specs.capacity || "ذاكرة وسعة عالية"}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[11px]">{item.city || "دمشق"}</span>
            <MapPin className="w-3.5 h-3.5 text-slate-400 stroke-[2.2]" />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-slate-400 stroke-[2.2]" />
            <span className="text-[11px]">{specs.ram ? `${specs.ram} RAM` : "أداء سريع"}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[11px]">{specs.brand || "أصلي 100%"}</span>
            <Smartphone className="w-3.5 h-3.5 text-slate-400 stroke-[2.2]" />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-slate-400 stroke-[2.2]" />
            <span className="text-[11px]">{specs.condition || "شبه جديد"}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[11px]">{specs.warranty || "فحص مضمون"}</span>
            <ShieldCheck className="w-3.5 h-3.5 text-slate-400 stroke-[2.2]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2 text-xs text-slate-700 font-bold px-0.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-slate-400 stroke-[2.2]" />
          <span className="text-[11px]">{specs.condition || "حالة ممتازة"}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[11px]">{item.city || "دمشق"}</span>
          <MapPin className="w-3.5 h-3.5 text-slate-400 stroke-[2.2]" />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-slate-400 stroke-[2.2]" />
          <span className="text-[11px]">{item.category || "إعلان مميز"}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[11px]">{item.sub_category || "متوفر الآن"}</span>
          <Globe className="w-3.5 h-3.5 text-slate-400 stroke-[2.2]" />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-slate-400 stroke-[2.2]" />
          <span className="text-[11px]">معاينة موثوقة</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[11px]">تسليم مباشر</span>
          <CheckCircle2 className="w-3.5 h-3.5 text-slate-400 stroke-[2.2]" />
        </div>
      </div>
    </div>
  );
}

function InteractiveListingCard({ item }: { item: any }) {
  const router = useRouter();
  const [curr, setCurr] = useState(0);
  const [isFav, setIsFav] = useState(false);
  const touchStartX = useRef<number>(0);

  const images =
    item.images && item.images.length > 0
      ? item.images
      : ["https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&auto=format&fit=crop&q=60"];

  const nextImage = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setCurr((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setCurr((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleImageClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (images.length > 1) {
      setCurr((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    e.stopPropagation();
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 35) {
      setCurr((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    } else if (diff < -35) {
      setCurr((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    }
  };

  const handleCardClick = () => {
    router.push(`/listing/${item.id}`);
  };

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFav(!isFav);
  };

  const handleShare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({ title: item.title, url: `${window.location.origin}/listing/${item.id}` });
    }
  };

  const specs = item.specs || {};

  return (
    <div 
      onClick={handleCardClick}
      className="group outline-none flex flex-col bg-white rounded-3xl border border-slate-200/80 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-900/5 transition-all duration-300 overflow-hidden relative select-none cursor-pointer"
    >
      <div
        className="group/img relative w-full aspect-[16/11] bg-slate-100 overflow-hidden cursor-default border-b border-slate-100"
        onClick={handleImageClick}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <img
          src={images[curr]}
          alt={item.title}
          className="w-full h-full object-cover pointer-events-none group-hover/img:scale-102 transition-transform duration-500"
        />

        <div className="absolute top-3 right-3 z-30 flex items-center gap-2">
          <button
            type="button"
            onClick={handleShare}
            className="w-8 h-8 rounded-full bg-black/35 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-md transition cursor-pointer border border-white/20"
            title="مشاركة"
          >
            <Share2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={toggleFavorite}
            className="w-8 h-8 rounded-full bg-black/35 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-md transition cursor-pointer border border-white/20"
            title="إضافة للمفضلة"
          >
            <Heart className={`w-3.5 h-3.5 ${isFav ? "fill-rose-500 text-rose-500" : ""}`} />
          </button>
        </div>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={nextImage}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/45 hover:bg-black/75 text-white flex items-center justify-center transition opacity-0 group-hover/img:opacity-100 backdrop-blur-md shadow-md z-20 cursor-pointer border border-white/10"
              title="الصورة التالية"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={prevImage}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/45 hover:bg-black/75 text-white flex items-center justify-center transition opacity-0 group-hover/img:opacity-100 backdrop-blur-md shadow-md z-20 cursor-pointer border border-white/10"
              title="الصورة السابقة"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div className="absolute bottom-2.5 inset-x-0 flex items-center justify-center gap-1.5 z-10 pointer-events-none">
              {images.map((_: any, idx: number) => (
                <div
                  key={idx}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    curr === idx ? "w-4 bg-white shadow-xs" : "w-1.5 bg-white/50"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between space-y-3.5">
        <div className="bg-slate-50/80 rounded-2xl p-3 border border-slate-100 text-right space-y-0.5">
          <h3 className="text-sm font-black text-slate-900 leading-snug line-clamp-1 group-hover:text-[#00aaff] transition-colors">
            {item.title}
          </h3>
          <p className="text-[11px] font-bold text-slate-400 truncate">
            {specs.model || item.sub_category || item.category} {specs.year ? `• ${specs.year}` : ""} {specs.area ? `• ${specs.area}م²` : ""}
          </p>
        </div>

        {renderCategorySpecificSpecs(item)}

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-right">
          <div className="h-10 px-4 bg-[#ff4d00] text-white text-[13px] sm:text-sm font-black rounded-xl flex items-center justify-center tracking-normal select-none shadow-xs">
            السعر {Number(item.price || 0).toLocaleString()} {specs.currency === "SYP" ? "ل.س" : "دولار"}
          </div>

          <div className="h-9 px-3.5 rounded-xl bg-slate-100/90 border border-slate-200/80 text-slate-800 text-[11px] font-black flex items-center justify-center shrink-0 truncate">
            {item.category || "عام"}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [listings, setListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_BATCH_SIZE);

  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCategoriesDrawerOpen, setIsCategoriesDrawerOpen] = useState(false);

  const observerTarget = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const supabase = createClient();
        if (!supabase) return;
        const { data, error } = await supabase
          .from("listings")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(MAX_HOME_LISTINGS);
        if (data && !error) {
          setListings(data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  useEffect(() => {
    setVisibleCount(INITIAL_BATCH_SIZE);
  }, [selectedCategory, searchQuery]);

  const filteredListings = useMemo(() => {
    return listings.filter((item) => {
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        q === "" ||
        item.title?.toLowerCase().includes(q) ||
        item.city?.toLowerCase().includes(q);
      const matchCat =
        selectedCategory === "all" || item.category === selectedCategory;

      return matchSearch && matchCat;
    });
  }, [listings, searchQuery, selectedCategory]);

  const displayedListings = useMemo(() => {
    return filteredListings.slice(0, Math.min(visibleCount, MAX_HOME_LISTINGS));
  }, [filteredListings, visibleCount]);

  const hasMoreToLoad =
    visibleCount < filteredListings.length && visibleCount < MAX_HOME_LISTINGS;

  const loadMore = useCallback(() => {
    if (loadingMore || !hasMoreToLoad) return;
    setLoadingMore(true);
    setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + INITIAL_BATCH_SIZE, MAX_HOME_LISTINGS));
      setLoadingMore(false);
    }, 450);
  }, [loadingMore, hasMoreToLoad]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMoreToLoad && !loadingMore && !loading) {
          loadMore();
        }
      },
      { threshold: 0.1, rootMargin: "150px" }
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [loadMore, hasMoreToLoad, loadingMore, loading]);

  const handleSelectCategoryFromDrawer = (catTitle: string) => {
    setSelectedCategory(catTitle);
    setIsCategoriesDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#fcfcfd] text-[#1e293b] font-sans pb-20 md:pb-16 antialiased">
      
      {/* 1. الهيدر الفاخر بشريط بحث نقي وواسع بدون زر الأقسام العلوي */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-2xl border-b border-slate-200/70 shadow-2xs">
        <div className="max-w-[1360px] mx-auto px-4 h-18 flex items-center justify-between gap-3 sm:gap-6">
          
          <div className="flex md:hidden items-center gap-2">
            <Link href="/" className="flex items-center shrink-0">
              <img src="/logo.png" alt="Logo" className="h-8 w-auto object-contain" />
            </Link>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <Link href="/profile" className="w-10 h-10 rounded-2xl bg-slate-100/90 text-slate-700 flex items-center justify-center border border-slate-200/80" title="حسابي">
              <User className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              className="w-10 h-10 rounded-2xl bg-slate-100/90 text-slate-800 flex items-center justify-center border border-slate-200/80"
              title="القائمة"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

          <Link href="/" className="hidden md:flex items-center shrink-0">
            <img src="/logo.png" alt="Logo" className="h-11 w-auto object-contain" />
          </Link>

          {/* شريط البحث المطور النقي والواسع */}
          <div className="hidden md:flex flex-1 max-w-2xl relative items-center">
            <div className="relative w-full group">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث عن سيارات، عقارات، هواتف، أثاث، وظائف، أو أي سلعة..."
                className="w-full h-12 pr-4 pl-12 text-xs font-bold text-slate-800 bg-slate-100/80 hover:bg-slate-100 rounded-2xl border border-transparent focus:border-[#00aaff] focus:bg-white transition-all shadow-2xs outline-none"
              />
              <button 
                type="button" 
                className="absolute left-1.5 top-1.5 bottom-1.5 px-4 bg-[#00aaff] hover:bg-[#0095e0] text-white rounded-xl transition-all flex items-center justify-center shadow-xs cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link 
              href="/profile" 
              className="h-12 px-4 rounded-2xl bg-slate-100/80 hover:bg-slate-100 text-xs font-black text-slate-700 flex items-center gap-2 transition border border-slate-200/60"
            >
              <User className="w-4 h-4 text-slate-500" />
              <span>حسابي</span>
            </Link>

            <Link 
              href="/add-listing" 
              className="h-12 px-5 rounded-2xl bg-[#00aaff] hover:bg-[#0095e0] text-white text-xs font-black flex items-center gap-2 shadow-sm transition active:scale-95"
            >
              <Plus className="w-4 h-4 stroke-[2.8]" />
              <span>أضف إعلان مجاناً</span>
            </Link>
          </div>
        </div>
      </header>

      {/* 2. شريط الفئات مع زر "جميع الأقسام" العصري والمطور */}
      <nav className="bg-white border-b border-slate-200/70 shadow-2xs">
        <div className="max-w-[1360px] mx-auto px-4 flex items-center gap-2.5 overflow-x-auto no-scrollbar py-3.5">
          
          {/* زر جميع الأقسام المطور والمتصل بدرج الأقسام المنزلق من اليسار */}
          <button
            onClick={() => setIsCategoriesDrawerOpen(true)}
            className="group relative h-12 px-5 rounded-2xl text-xs font-black shrink-0 transition-all flex items-center gap-2.5 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white border border-slate-700/60 shadow-md hover:shadow-slate-900/20 active:scale-95 cursor-pointer overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#00aaff]/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="w-6 h-6 rounded-lg bg-white/10 flex items-center justify-center z-10">
              <LayoutGrid className="w-3.5 h-3.5 text-[#00aaff] group-hover:rotate-90 transition-transform duration-300" />
            </div>
            <span className="z-10 font-black tracking-wide">جميع الأقسام</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 z-10 group-hover:translate-y-0.5 transition-transform" />
          </button>

          <div className="h-7 w-[1px] bg-slate-200 shrink-0 mx-1" />

          {/* أزرار الفئات السريعة */}
          {MODERN_LUXURY_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.title;

            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(isSelected ? "all" : cat.title)}
                className={`h-12 px-4 rounded-2xl text-xs font-black shrink-0 transition-all flex items-center gap-3 border ${
                  isSelected
                    ? cat.activeClass
                    : `bg-gradient-to-l ${cat.gradient} text-slate-700 border-slate-200/80 hover:bg-slate-50 shadow-2xs`
                }`}
              >
                <div className={`w-7 h-7 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${
                  isSelected ? "text-white" : "text-slate-800"
                }`}>
                  {cat.icon}
                </div>
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* 3. شبكة الإعلانات */}
      <main className="max-w-[1360px] mx-auto px-4 py-8">
        <div className="space-y-6">
          
          <div className="flex items-center justify-between border-b border-slate-200/80 pb-4">
            <div>
              <h2 className="text-base font-black text-slate-900">
                {selectedCategory === "all" ? "أحدث المعروضات المميزة" : selectedCategory}
              </h2>
              <p className="text-[11px] font-bold text-slate-400">تصفح أفضل العروض الموثوقة والمحدثة لحظياً</p>
            </div>

            <Link
              href="/category/all"
              className="text-xs font-black text-[#00aaff] hover:text-[#0088cc] flex items-center gap-1.5 transition"
            >
              <span>مشاهدة جميع الإعلانات</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-28 gap-3">
              <div className="w-12 h-12 rounded-full border-3 border-slate-200 border-t-[#00aaff] animate-spin" />
              <span className="text-xs font-bold text-slate-400">جاري تحميل الإعلانات...</span>
            </div>
          ) : displayedListings.length === 0 ? (
            <div className="p-16 text-center space-y-3 bg-white rounded-3xl border border-slate-200/80 shadow-2xs">
              <SearchX className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-xs font-bold text-slate-500">لا توجد إعلانات مطابقة في هذا القسم حالياً.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                {displayedListings.map((item) => (
                  <InteractiveListingCard key={item.id} item={item} />
                ))}
              </div>

              {/* مؤشر التمرير اللانهائي */}
              <div ref={observerTarget} className="pt-10 pb-4 flex flex-col items-center justify-center">
                {loadingMore && (
                  <div className="flex items-center justify-center gap-2.5 px-6 py-3 bg-white border border-slate-200/80 rounded-2xl shadow-sm text-slate-700">
                    <Loader2 className="w-5 h-5 animate-spin text-[#00aaff]" />
                    <span className="text-xs font-black">جاري تحميل المزيد من الإعلانات...</span>
                  </div>
                )}

                {!hasMoreToLoad && displayedListings.length > 0 && (
                  <div className="text-center space-y-3 pt-6 border-t border-slate-200/80 w-full max-w-md">
                    <p className="text-xs font-bold text-slate-400">تم عرض أحدث {displayedListings.length} إعلاناً مميزاً</p>
                    <Link
                      href="/category/all"
                      className="inline-flex items-center justify-center gap-2 w-full h-12 bg-slate-900 hover:bg-[#00aaff] text-white text-xs sm:text-sm font-black rounded-2xl shadow-md transition-all active:scale-[0.99]"
                    >
                      <span>عرض جميع الإعلانات في الموقع</span>
                      <ArrowLeft className="w-4 h-4" />
                    </Link>
                  </div>
                )}
              </div>
            </>
          )}

        </div>
      </main>

      {/* 4. درج الأقسام العصري المنبثق من جهة اليسار (Categories Drawer) */}
      {isCategoriesDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex justify-start animate-fade-in">
          <div className="w-[90%] max-w-md bg-white h-full shadow-2xl flex flex-col justify-between overflow-hidden animate-slide-left">
            
            {/* هيدر الدرج الجانبي */}
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-slate-900 text-[#00aaff] flex items-center justify-center">
                  <LayoutGrid className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900">تصفح كافة الأقسام</h3>
                  <p className="text-[10px] font-bold text-slate-400">اختر الفئة لعرض الإعلانات المرتبطة</p>
                </div>
              </div>

              <button
                onClick={() => setIsCategoriesDrawerOpen(false)}
                className="w-9 h-9 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 flex items-center justify-center transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* قائمة الفئات بالكامل */}
            <div className="p-5 overflow-y-auto space-y-2.5 flex-1">
              <button
                onClick={() => handleSelectCategoryFromDrawer("all")}
                className={`w-full p-3.5 rounded-2xl flex items-center justify-between border transition-all ${
                  selectedCategory === "all"
                    ? "bg-slate-900 text-white border-slate-900 shadow-md"
                    : "bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200/80"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-500 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 fill-amber-400" />
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-black block">🌟 جميع الأقسام</span>
                    <span className="text-[10px] text-slate-400 block">عرض كافة المعروضات في الصفحة</span>
                  </div>
                </div>
                <ChevronLeft className="w-4 h-4" />
              </button>

              {MODERN_LUXURY_CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat.title;

                return (
                  <button
                    key={cat.id}
                    onClick={() => handleSelectCategoryFromDrawer(cat.title)}
                    className={`w-full p-3.5 rounded-2xl flex items-center justify-between border transition-all ${
                      isSelected
                        ? "bg-slate-900 text-white border-slate-900 shadow-md"
                        : "bg-white hover:bg-slate-50 text-slate-800 border-slate-200/80"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        isSelected ? "bg-white/20 text-white" : "bg-slate-100 text-slate-800"
                      }`}>
                        {cat.icon}
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-black block">{cat.title}</span>
                        <span className="text-[10px] text-slate-400 block">{cat.subtitle}</span>
                      </div>
                    </div>
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                );
              })}
            </div>

            {/* الفوتر الخاص بالدرج */}
            <div className="p-4 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between">
              <Link
                href="/category/all"
                onClick={() => setIsCategoriesDrawerOpen(false)}
                className="w-full h-11 bg-[#00aaff] hover:bg-[#0095e0] text-white text-xs font-black rounded-xl flex items-center justify-center gap-2 shadow-xs transition"
              >
                <span>مشاهدة جميع الإعلانات في صفحة منفصلة</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

          </div>
        </div>
      )}

      {/* 5. زر الإضافة العائم للهاتف */}
      <Link
        href="/add-listing"
        className="md:hidden fixed bottom-6 right-6 z-40 w-14 h-14 rounded-3xl bg-[#00aaff] text-white flex items-center justify-center shadow-2xl shadow-[#00aaff]/40 hover:scale-105 active:scale-95 transition-all border border-white/20"
        title="أضف إعلانك"
      >
        <Plus className="w-7 h-7 stroke-[2.8]" />
      </Link>

      {/* 6. القائمة الجانبية للموبايل */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end">
          <div className="w-[78%] max-w-xs bg-white h-full p-6 overflow-y-auto space-y-6 shadow-2xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <img src="/logo.png" alt="Logo" className="h-7 w-auto" />
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 rounded-2xl bg-slate-100 text-slate-600">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2.5">
                <Link href="/profile" onClick={() => setIsMobileMenuOpen(false)} className="p-3.5 rounded-2xl bg-sky-50/80 border border-sky-100 flex items-center gap-3 text-slate-800">
                  <div className="w-9 h-9 rounded-xl bg-[#00aaff] text-white flex items-center justify-center">
                    <User className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-black block">الملف الشخصي</span>
                    <span className="text-[10px] text-slate-400 block">إدارة حسابك وإعلاناتك</span>
                  </div>
                </Link>

                <Link href="/add-listing" onClick={() => setIsMobileMenuOpen(false)} className="p-3.5 rounded-2xl bg-orange-50/80 border border-orange-100 flex items-center gap-3 text-slate-800">
                  <div className="w-9 h-9 rounded-xl bg-orange-500 text-white flex items-center justify-center">
                    <Plus className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-black block">أضف إعلانك</span>
                    <span className="text-[10px] text-slate-400 block">نشر إعلان جديد مجاناً</span>
                  </div>
                </Link>

                <Link href="/category/all" onClick={() => setIsMobileMenuOpen(false)} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3 text-slate-800">
                  <div className="w-9 h-9 rounded-xl bg-slate-200 text-slate-700 flex items-center justify-center">
                    <Search className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-black block">جميع الإعلانات</span>
                    <span className="text-[10px] text-slate-400 block">تصفح كافة المعروضات</span>
                  </div>
                </Link>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 text-center text-[10px] font-bold text-slate-400">
              سوق المستعمل © 2026
            </div>
          </div>
        </div>
      )}

    </div>
  );
}