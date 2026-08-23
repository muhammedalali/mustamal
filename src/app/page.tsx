"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import { 
  Plus, 
  Search, 
  MapPin, 
  Tag, 
  SlidersHorizontal, 
  ChevronLeft, 
  ChevronRight, 
  ChevronDown, 
  X, 
  RotateCcw, 
  Filter, 
  Grid3X3, 
  LayoutList, 
  Rows3, 
  CarFront, 
  Building2, 
  Laptop, 
  Armchair, 
  BriefcaseBusiness, 
  Wrench, 
  Sparkles, 
  HelpCircle, 
  User, 
  Calendar, 
  BedDouble, 
  Zap, 
  Check, 
  Layers, 
  Sparkle, 
  Trash2,
  LogOut
} from "lucide-react";
import { createClient } from "@/lib/supabase";
import AuthModal from "@/components/AuthModal";

const CATEGORIES_DATA = [
  {
    id: "cars",
    title: "سيارات ومركبات",
    icon: CarFront,
    bg: "bg-blue-50 text-blue-600 border-blue-200",
    subItems: [
      { name: "تويوتا", models: ["كورولا", "كامري", "راف 4", "لاند كروزر", "ياريس"] },
      { name: "هيونداي", models: ["أفانتي / النترا", "سوناتا", "توسان", "سنتافي", "أكسنت"] },
      { name: "كيا", models: ["سيراتو / فوريتي", "سبورتاج", "سورينتو", "ريو", "K5"] },
      { name: "نيسان", models: ["صني", "التيما", "قشقاي", "باترول", "ميكرا"] },
      { name: "مرسيدس بنز", models: ["C-Class", "E-Class", "S-Class", "GLC", "G-Class"] },
      { name: "بي إم دبليو", models: ["الفئة 3", "الفئة 5", "X5", "X6", "الفئة 7"] },
      { name: "بي واي دي (BYD)", models: ["Song Plus", "Han EV", "Qin Plus", "Seagull"] },
    ],
  },
  {
    id: "realestate",
    title: "عقارات وأملاك",
    icon: Building2,
    bg: "bg-emerald-50 text-emerald-600 border-emerald-200",
    subItems: [
      { name: "شقق للبيع", models: ["1+1", "2+1", "3+1", "4+1 فأكثر", "دوبلكس"] },
      { name: "شقق للإيجار", models: ["مفروش بالكامل", "نصف مفروش", "غير مفروش", "سياحي يومي"] },
      { name: "فلل ومنازل مستقلة", models: ["فيلا مع مسبح", "مزرعة خاصة", "بيت عربي قديم"] },
      { name: "محلات ومكاتب تجارية", models: ["محل تجاري", "مكتب مرخص", "مستودع / هنجر"] },
      { name: "أراضي ومزارع", models: ["أرض زراعية", "أرض إعمار سكنية", "أرض تجارية / صناعية"] },
    ],
  },
  {
    id: "electronics",
    title: "إلكترونيات وموبايل",
    icon: Laptop,
    bg: "bg-indigo-50 text-indigo-600 border-indigo-200",
    subItems: [
      { name: "هواتف ذكية", models: ["Apple iPhone", "Samsung Galaxy", "Xiaomi / Redmi", "Huawei"] },
      { name: "حواسيب ولابتوب", models: ["لابتوب قيمنق", "MacBook", "حواسيب مكتبية"] },
      { name: "شاشات وتلفزيونات", models: ["Smart TV 4K", "OLED / QLED", "رسيفرات وأجهزة صوت"] },
      { name: "ألعاب ومنصات Gaming", models: ["PlayStation 5", "PlayStation 4", "Xbox Series X"] },
    ],
  },
  {
    id: "furniture",
    title: "أثاث ومفروشات",
    icon: Armchair,
    bg: "bg-orange-50 text-orange-600 border-orange-200",
    subItems: [
      { name: "غرف نوم", models: ["غرف ماستر", "غرف أطفال وشبابية", "خزائن ودواليب"] },
      { name: "أطقم كنب وصالونات", models: ["صالون تركي", "أطقم كلاسيك خشب زان", "كنب زاوية L"] },
      { name: "طاولات وسفرة", models: ["طاولات طعام 8 كراسي", "طاولات شاشة ووسط"] },
    ],
  },
  {
    id: "jobs",
    title: "وظائف وأعمال",
    icon: BriefcaseBusiness,
    bg: "bg-amber-50 text-amber-700 border-amber-200",
    subItems: [
      { name: "برمجة وتقنية", models: ["مطور مواقع Web", "تطبيقات موبايل", "دعم فني وشبكات"] },
      { name: "تسويق ومبيعات", models: ["مندوب مبيعات", "مسوق إلكتروني", "إدارة سوشيال ميديا"] },
      { name: "محاسبة وإدارة", models: ["محاسب مالي", "مدير فرع", "سكرتاريا واستقبال"] },
    ],
  },
  {
    id: "services",
    title: "خدمات وصيانة",
    icon: Wrench,
    bg: "bg-rose-50 text-rose-600 border-rose-200",
    subItems: [
      { name: "مقاولات وديكور", models: ["دهان وديكورات", "أعمال جبسم بورد", "تمديدات صحية"] },
      { name: "صيانة أجهزة وطاقة", models: ["طاقة شمسية وبطاريات", "صيانة مكيفات", "تصليح أجهزة منزلية"] },
    ],
  },
  {
    id: "pets",
    title: "حيوانات أليفة",
    icon: Sparkles,
    bg: "bg-teal-50 text-teal-600 border-teal-200",
    subItems: [
      { name: "قطط", models: ["شيرازي", "هملايا", "بريطاني سكوتش"] },
      { name: "خيول ومواشي", models: ["خيول عربية أصيلة", "مهور", "مواشي"] },
      { name: "طيور وببغاوات", models: ["كناري وحسون", "بادجي وكوكتيل", "كاسكو"] },
    ],
  },
  {
    id: "fashion",
    title: "أزياء وموضة",
    icon: Sparkles,
    bg: "bg-fuchsia-50 text-fuchsia-600 border-fuchsia-200",
    subItems: [
      { name: "ساعات ومجوهرات", models: ["ساعات رجالية", "ساعات نسائية", "فضيات وإكسسوار"] },
    ],
  },
  {
    id: "other",
    title: "أشياء أخرى",
    icon: HelpCircle,
    bg: "bg-slate-100 text-slate-700 border-slate-200",
    subItems: [
      { name: "أدوات ومعدات", models: ["عدد صناعية", "تجهيزات عامة"] },
    ],
  },
];

const syrianCities = [
  "كل المحافظات", "دمشق", "ريف دمشق", "حلب", "حمص", "اللاذقية", 
  "حماة", "طرطوس", "إدلب", "دير الزور", "الرقة", "الحسكة", "درعا", "السويداء", "القنيطرة"
];

export interface DetailedListingItem {
  id: string;
  title: string;
  price: string;
  currency: string;
  category: string;
  subCategory?: string;
  city: string;
  district?: string;
  brand?: string;
  model?: string;
  year?: string;
  mileage?: string;
  transmission?: string;
  fuelType?: string;
  itemCondition?: string;
  listingType?: "sale" | "buy" | "exchange";
  isVerified?: boolean;
  rooms?: string;
  bathrooms?: number;
  furnishing?: string;
  areaSize?: string;
  images: string[];
  date: string;
  rawDate?: string;
  isNegotiable?: boolean;
  featured?: boolean;
}

const IMAGE_POOLS: Record<string, string[][]> = {
  cars: [
    [
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&auto=format&fit=crop&q=60",
    ],
    [
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&auto=format&fit=crop&q=60",
    ]
  ],
  realestate: [
    [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&auto=format&fit=crop&q=60",
    ]
  ],
  electronics: [
    [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=800&auto=format&fit=crop&q=60",
    ]
  ],
  furniture: [
    [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&auto=format&fit=crop&q=60",
    ]
  ],
  pets: [
    [
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=800&auto=format&fit=crop&q=60",
    ]
  ],
  jobs: [
    [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop&q=60",
    ]
  ]
};

const generate50DummyListings = (): DetailedListingItem[] => {
  const titles = [
    { cat: "سيارات ومركبات", sub: "تويوتا", mod: "كورولا", title: "تويوتا كورولا 2023 وكالة فحص كامل خالية من الحوادث", p: "18,500", c: "USD", pr: "cars" },
    { cat: "سيارات ومركبات", sub: "هيونداي", mod: "توسان", title: "هيونداي توسان 2020 بانوراما دفع رباعي بحالة ممتازة", p: "17,200", c: "USD", pr: "cars" },
    { cat: "سيارات ومركبات", sub: "كيا", mod: "سيراتو / فوريتي", title: "كيا سيراتو 2021 أوتوماتيك فتحة سقف كفالة سارية", p: "14,800", c: "USD", pr: "cars" },
    { cat: "سيارات ومركبات", sub: "نيسان", mod: "صني", title: "نيسان صني 2022 فحص دوري بحالة الوكالة", p: "9,600", c: "USD", pr: "cars" },
    { cat: "سيارات ومركبات", sub: "مرسيدس بنز", mod: "C-Class", title: "مرسيدس C200 موديل 2022 عداد قليل ديلوكس", p: "38,000", c: "USD", pr: "cars" },
    { cat: "سيارات ومركبات", sub: "بي إم دبليو", mod: "X5", title: "BMW X5 2019 أوتوماتيك فحص كامل خالية تماماً", p: "42,000", c: "USD", pr: "cars" },
    { cat: "عقارات وأملاك", sub: "شقق للبيع", mod: "2+1", title: "شقة للبيع 130م طابق ثالث طابو أخضر نظامي ديلوكس", p: "45,000", c: "USD", pr: "realestate" },
    { cat: "عقارات وأملاك", sub: "شقق للإيجار", mod: "مفروش بالكامل", title: "شقة مفروشة بالكامل للايجار السنوي موقع هادئ ومميز", p: "65,000", c: "TL", pr: "realestate" },
    { cat: "عقارات وأملاك", sub: "فلل ومنازل مستقلة", mod: "فيلا مع مسبح", title: "فيلا مستقلة مع حديقة ومسبح خاص إطلالة جبلية خلابة", p: "135,000", c: "USD", pr: "realestate" },
    { cat: "عقارات وأملاك", sub: "محلات ومكاتب تجارية", mod: "محل تجاري", title: "محل تجاري مساحة 60م في موقع حيوي واستراتيجي", p: "30,000", c: "USD", pr: "realestate" },
    { cat: "إلكترونيات وموبايل", sub: "هواتف ذكية", mod: "Apple iPhone", title: "iPhone 15 Pro Max 256GB تيتانيوم مقيد رسمي", p: "1,150", c: "USD", pr: "electronics" },
    { cat: "إلكترونيات وموبايل", sub: "حواسيب ولابتوب", mod: "لابتوب قيمنق", title: "لابتوب ASUS ROG Gaming RTX 4070 نظيف جداً", p: "1,400", c: "USD", pr: "electronics" },
    { cat: "إلكترونيات وموبايل", sub: "شاشات وتلفزيونات", mod: "Smart TV 4K", title: "شاشة سامسونج 65 بوصة 4K Smart بالكرتونة", p: "650", c: "USD", pr: "electronics" },
    { cat: "أثاث ومفروشات", sub: "أطقم كنب وصالونات", mod: "صالون تركي", title: "طقم صالون تركي 8 مقاعد قماش مخمل خشب زان", p: "16,500,000", c: "SYP", pr: "furniture" },
    { cat: "أثاث ومفروشات", sub: "غرف نوم", mod: "غرف ماستر", title: "غرفة نوم ماستر حديثة خشب MDF تركي نخب أول", p: "22,000,000", c: "SYP", pr: "furniture" },
    { cat: "حيوانات أليفة", sub: "قطط", mod: "شيرازي", title: "قطط شيرازي بيور أعمار شهرين مطعمة مع دفتر لقاح", p: "150", c: "USD", pr: "pets" },
    { cat: "حيوانات أليفة", sub: "خيول ومواشي", mod: "خيول عربية أصيلة", title: "مهر عربي أصيل مسجل ذو نسب عريق وبنية ممتازة", p: "3,500", c: "USD", pr: "pets" },
    { cat: "وظائف وأعمال", sub: "برمجة وتقنية", mod: "مطور مواقع Web", title: "مطلوب مطور Full-Stack React & Node.js لشركة برمجية", p: "4,500,000", c: "SYP", pr: "jobs" },
    { cat: "وظائف وأعمال", sub: "محاسبة وإدارة", mod: "محاسب مالي", title: "مطلوب محاسب مالي ذو خبرة لشركة تجارية بدوام كامل", p: "3,800,000", c: "SYP", pr: "jobs" },
  ];

  const cities = ["دمشق", "ريف دمشق", "حلب", "حمص", "اللاذقية", "طرطوس", "حماة"];
  const list: DetailedListingItem[] = [];

  for (let i = 1; i <= 50; i++) {
    const base = titles[(i - 1) % titles.length];
    const city = cities[(i - 1) % cities.length];
    const pool = IMAGE_POOLS[base.pr] || IMAGE_POOLS["cars"];
    const images = pool[(i - 1) % pool.length];

    list.push({
      id: `test-${i}`,
      title: `${base.title} #${i}`,
      price: base.p,
      currency: base.c,
      category: base.cat,
      subCategory: base.sub,
      brand: base.sub,
      model: base.mod,
      city: city,
      district: "وسط المدينة",
      year: "2022",
      mileage: "35,000 كم",
      transmission: "أوتوماتيك",
      fuelType: "بنزين",
      itemCondition: "بحالة ممتازة",
      listingType: i % 3 === 0 ? "exchange" : "sale",
      isVerified: i % 2 === 0,
      rooms: "2+1",
      bathrooms: 2,
      furnishing: "مفروش",
      areaSize: "120 m²",
      images: images,
      date: `منذ ${i * 10} دقيقة`,
      rawDate: `2026-08-${String(20 - (i % 10)).padStart(2, '0')}`,
      isNegotiable: i % 2 === 0,
      featured: i % 5 === 0,
    });
  }

  return list;
};

const ImageSlider = ({ images, title, category }: { images: string[]; title: string; category: string }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDraggingState, setIsDraggingState] = useState(false);

  const touchStartPos = useRef<{ x: number; y: number } | null>(null);
  const isMouseDown = useRef<boolean>(false);
  const mouseStartX = useRef<number | null>(null);
  const isSwiping = useRef<boolean>(false);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    isSwiping.current = false;
    touchStartPos.current = {
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY,
    };
    setIsDraggingState(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchStartPos.current) return;
    const currentX = e.targetTouches[0].clientX;
    const currentY = e.targetTouches[0].clientY;
    const diffX = currentX - touchStartPos.current.x;
    const diffY = currentY - touchStartPos.current.y;

    if (Math.abs(diffX) > 6) {
      isSwiping.current = true;
    }

    if (Math.abs(diffX) > Math.abs(diffY)) {
      setDragOffset(diffX);
    }
  };

  const handleTouchEnd = () => {
    setIsDraggingState(false);
    const minDistance = 40;

    if (dragOffset > minDistance) {
      nextImage();
    } else if (dragOffset < -minDistance) {
      prevImage();
    }
    setDragOffset(0);
    touchStartPos.current = null;
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    isMouseDown.current = true;
    mouseStartX.current = e.clientX;
    isSwiping.current = false;
    setIsDraggingState(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isMouseDown.current || mouseStartX.current === null) return;
    const diffX = e.clientX - mouseStartX.current;
    if (Math.abs(diffX) > 6) {
      isSwiping.current = true;
    }
    setDragOffset(diffX);
  };

  const handleMouseUp = () => {
    if (!isMouseDown.current) return;
    isMouseDown.current = false;
    setIsDraggingState(false);

    const minDistance = 40;
    if (dragOffset > minDistance) {
      nextImage();
    } else if (dragOffset < -minDistance) {
      prevImage();
    }

    setDragOffset(0);
    mouseStartX.current = null;
  };

  const handleClickCapture = (e: React.MouseEvent) => {
    if (isSwiping.current) {
      e.preventDefault();
      e.stopPropagation();
      isSwiping.current = false;
    }
  };

  return (
    <div 
      onClickCapture={handleClickCapture}
      className={`relative w-full aspect-[4/3] overflow-hidden bg-slate-100 group/slider select-none touch-pan-y ${
        isDraggingState ? "cursor-grabbing" : "cursor-grab"
      }`}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={() => {
        if (isMouseDown.current) {
          isMouseDown.current = false;
          setIsDraggingState(false);
          setDragOffset(0);
        }
      }}
    >
      <div className="relative w-full h-full">
        {images && images.length > 0 ? (
          images.map((img, idx) => {
            const offsetIndex = currentIndex - idx;
            const isCurrent = idx === currentIndex;
            
            return (
              <div
                key={idx}
                className={`absolute inset-0 w-full h-full ${
                  isDraggingState ? "transition-none" : "transition-transform duration-300 ease-out"
                }`}
                style={{
                  transform: `translateX(calc(${offsetIndex * 100}% + ${dragOffset}px))`,
                  zIndex: isCurrent ? 2 : 1,
                  visibility: Math.abs(offsetIndex) <= 1 ? "visible" : "hidden",
                }}
              >
                <img
                  src={img}
                  alt={`${title} - صورة ${idx + 1}`}
                  className="w-full h-full object-cover pointer-events-none"
                  loading="lazy"
                  draggable={false}
                />
              </div>
            );
          })
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs font-bold">
            لا توجد صور
          </div>
        )}
      </div>

      <div className="absolute top-2.5 right-2.5 bg-white/90 backdrop-blur-xs text-[#00aaff] px-2 py-0.5 rounded-lg text-[10px] font-black shadow-xs z-10 pointer-events-none">
        {category}
      </div>

      {images && images.length > 0 && (
        <div className="absolute top-2.5 left-2.5 bg-black/60 backdrop-blur-xs text-white px-2 py-0.5 rounded-md text-[9px] font-black z-10 pointer-events-none">
          {currentIndex + 1} / {images.length}
        </div>
      )}

      {images && images.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); nextImage(); }}
            className="absolute left-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-xs opacity-0 group-hover/slider:opacity-100 transition-opacity z-20 cursor-pointer"
            title="تحريك لليسار"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); prevImage(); }}
            className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-xs opacity-0 group-hover/slider:opacity-100 transition-opacity z-20 cursor-pointer"
            title="تحريك لليمين"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </>
      )}

      {images && images.length > 1 && (
        <div className="absolute bottom-2 inset-x-0 flex justify-center items-center gap-1.5 z-20 pointer-events-none" dir="rtl">
          {images.map((_, idx) => (
            <span
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentIndex ? "w-4 bg-white shadow-xs" : "w-1.5 bg-white/60"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSubItem, setSelectedSubItem] = useState("all");
  const [selectedModel, setSelectedModel] = useState("all");
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const [selectedCity, setSelectedCity] = useState("كل المحافظات");
  const [listingTypeFilter, setListingTypeFilter] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [currencyFilter, setCurrencyFilter] = useState("all");
  const [conditionFilter, setConditionFilter] = useState("all");
  const [transmissionFilter, setTransmissionFilter] = useState("all");
  const [fuelFilter, setFuelFilter] = useState("all");
  const [yearFilter, setYearFilter] = useState("all");
  const [isNegotiableFilter, setIsNegotiableFilter] = useState(false);
  const [isVerifiedOnly, setIsVerifiedOnly] = useState(false);

  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "price_low" | "price_high">("newest");
  const [viewLayout, setViewLayout] = useState<"grid" | "list" | "classic">("classic");

  const [isTestModeActive, setIsTestModeActive] = useState(false);
  const [realListings, setRealListings] = useState<DetailedListingItem[]>([]);
  const [currentUser, setCurrentUser] = useState<any>(null);

  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [isCityDrawerOpen, setIsCityDrawerOpen] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const profileMenuRef = useRef<HTMLDivElement>(null);
  const categoriesScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const supabase = createClient();
        if (!supabase) return;

        const { data: sessionData } = await supabase.auth.getSession();
        if (sessionData?.session?.user) {
          setCurrentUser(sessionData.session.user);
        }

        const { data, error } = await supabase
          .from("listings")
          .select("*")
          .order("created_at", { ascending: false });

        if (data && !error) {
          const mapped: DetailedListingItem[] = data.map((item: any) => ({
            id: item.id,
            title: item.title,
            price: Number(item.price || 0).toLocaleString("en-US"),
            currency: item.specs?.currency || "USD",
            category: item.category,
            subCategory: item.specs?.brand || undefined,
            brand: item.specs?.brand || undefined,
            model: item.specs?.model || undefined,
            city: item.city,
            district: item.specs?.district || "وسط المدينة",
            year: item.specs?.year || undefined,
            transmission: item.specs?.transmission || undefined,
            fuelType: item.specs?.fuelType || undefined,
            images: item.images && item.images.length > 0 ? item.images : ["https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&auto=format&fit=crop&q=60"],
            date: "نُشر حديثاً",
            rawDate: item.created_at,
            isNegotiable: item.specs?.isNegotiable || false,
          }));
          setRealListings(mapped);
        }
      } catch (err) {
        console.error("Supabase load error safely caught:", err);
      }
    }

    loadData();
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.scrollTo({ left: 0, top: 0 });
    }
    if (categoriesScrollRef.current) {
      categoriesScrollRef.current.scrollLeft = 0;
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      setCurrentUser(null);
      setIsProfileMenuOpen(false);
    } catch (e) {
      console.error(e);
    }
  };

  const currentAllListings = useMemo(() => {
    if (isTestModeActive) {
      return generate50DummyListings();
    }
    return realListings;
  }, [isTestModeActive, realListings]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedSubItem("all");
    setSelectedModel("all");
    setExpandedCategory(null);
    setSelectedCity("كل المحافظات");
    setListingTypeFilter("all");
    setMinPrice("");
    setMaxPrice("");
    setCurrencyFilter("all");
    setConditionFilter("all");
    setTransmissionFilter("all");
    setFuelFilter("all");
    setYearFilter("all");
    setIsNegotiableFilter(false);
    setIsVerifiedOnly(false);
    setSortBy("newest");
    setIsFilterModalOpen(false);
    setIsCityDrawerOpen(false);
    setIsCategoryModalOpen(false);
  };

  const filteredListings = useMemo(() => {
    return currentAllListings
      .filter((item) => {
        const q = searchQuery.toLowerCase().trim();
        const matchSearch =
          q === "" ||
          item.title.toLowerCase().includes(q) ||
          item.city.toLowerCase().includes(q) ||
          (item.district && item.district.toLowerCase().includes(q)) ||
          (item.brand && item.brand.toLowerCase().includes(q)) ||
          (item.model && item.model.toLowerCase().includes(q));

        const matchCategory = selectedCategory === "all" || item.category === selectedCategory;
        const matchSubItem = selectedSubItem === "all" || item.subCategory === selectedSubItem || item.brand === selectedSubItem;
        const matchModel = selectedModel === "all" || item.model === selectedModel || item.rooms === selectedModel;
        const matchCity = selectedCity === "كل المحافظات" || item.city === selectedCity;
        const matchListingType = listingTypeFilter === "all" || item.listingType === listingTypeFilter;
        const matchCurrency = currencyFilter === "all" || item.currency === currencyFilter;
        const matchCondition = conditionFilter === "all" || item.itemCondition?.includes(conditionFilter);
        const matchTransmission = transmissionFilter === "all" || item.transmission === transmissionFilter;
        const matchFuel = fuelFilter === "all" || item.fuelType === fuelFilter;
        const matchYear = yearFilter === "all" || item.year === yearFilter;
        const matchNegotiable = !isNegotiableFilter || item.isNegotiable === true;
        const matchVerified = !isVerifiedOnly || item.isVerified === true;

        const numericPrice = parseFloat(item.price.replace(/,/g, "")) || 0;
        const min = minPrice ? parseFloat(minPrice.replace(/,/g, "")) : 0;
        const max = maxPrice ? parseFloat(maxPrice.replace(/,/g, "")) : Infinity;
        const matchPrice = numericPrice >= min && numericPrice <= max;

        return (
          matchSearch &&
          matchCategory &&
          matchSubItem &&
          matchModel &&
          matchCity &&
          matchListingType &&
          matchCurrency &&
          matchCondition &&
          matchTransmission &&
          matchFuel &&
          matchYear &&
          matchNegotiable &&
          matchVerified &&
          matchPrice
        );
      })
      .sort((a, b) => {
        const priceA = parseFloat(a.price.replace(/,/g, "")) || 0;
        const priceB = parseFloat(b.price.replace(/,/g, "")) || 0;
        const dateA = a.rawDate ? new Date(a.rawDate).getTime() : 0;
        const dateB = b.rawDate ? new Date(b.rawDate).getTime() : 0;

        if (sortBy === "price_low") return priceA - priceB;
        if (sortBy === "price_high") return priceB - priceA;
        if (sortBy === "oldest") return dateA - dateB;
        return dateB - dateA;
      });
  }, [
    currentAllListings,
    searchQuery,
    selectedCategory,
    selectedSubItem,
    selectedModel,
    selectedCity,
    listingTypeFilter,
    currencyFilter,
    conditionFilter,
    transmissionFilter,
    fuelFilter,
    yearFilter,
    isNegotiableFilter,
    isVerifiedOnly,
    minPrice,
    maxPrice,
    sortBy,
  ]);

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (selectedCategory !== "all") count++;
    if (selectedSubItem !== "all") count++;
    if (selectedModel !== "all") count++;
    if (selectedCity !== "كل المحافظات") count++;
    if (listingTypeFilter !== "all") count++;
    if (currencyFilter !== "all") count++;
    if (conditionFilter !== "all") count++;
    if (transmissionFilter !== "all") count++;
    if (fuelFilter !== "all") count++;
    if (yearFilter !== "all") count++;
    if (isNegotiableFilter) count++;
    if (isVerifiedOnly) count++;
    if (minPrice || maxPrice) count++;
    if (searchQuery) count++;
    return count;
  }, [
    selectedCategory,
    selectedSubItem,
    selectedModel,
    selectedCity,
    listingTypeFilter,
    currencyFilter,
    conditionFilter,
    transmissionFilter,
    fuelFilter,
    yearFilter,
    isNegotiableFilter,
    isVerifiedOnly,
    minPrice,
    maxPrice,
    searchQuery,
  ]);

  const getCategoryCount = (categoryTitle: string) => {
    return currentAllListings.filter((i) => i.category === categoryTitle).length;
  };

  const getSubItemCount = (categoryTitle: string, subName: string) => {
    return currentAllListings.filter(
      (i) => i.category === categoryTitle && (i.subCategory === subName || i.brand === subName)
    ).length;
  };

  const getModelCount = (categoryTitle: string, subName: string, modelName: string) => {
    return currentAllListings.filter(
      (i) =>
        i.category === categoryTitle &&
        (i.subCategory === subName || i.brand === subName) &&
        (i.model === modelName || i.rooms === modelName || i.title.includes(modelName))
    ).length;
  };

  const currentSortLabel = useMemo(() => {
    switch (sortBy) {
      case "newest":
        return "الأحدث أولاً";
      case "oldest":
        return "الأقدم أولاً";
      case "price_low":
        return "السعر: الأقل للأعلى";
      case "price_high":
        return "السعر: الأعلى للأقل";
      default:
        return "الترتيب";
    }
  }, [sortBy]);

  const renderCategoriesList = () => (
    <div className="space-y-1">
      {CATEGORIES_DATA.map((cat) => {
        const Icon = cat.icon;
        const isExpanded = expandedCategory === cat.id;
        const catCount = getCategoryCount(cat.title);

        return (
          <div key={cat.id} className="rounded-xl overflow-hidden border border-slate-100/90">
            <button
              type="button"
              onClick={() => {
                setExpandedCategory(isExpanded ? null : cat.id);
              }}
              className={`w-full flex items-center justify-between px-3 py-2.5 text-xs font-bold transition cursor-pointer ${
                isExpanded
                  ? "bg-slate-50 text-[#00aaff] font-black"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isExpanded ? "rotate-180 text-[#00aaff]" : "text-slate-400"}`} />
                <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-1.5 py-0.2 rounded-full">
                  ({catCount})
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span>{cat.title}</span>
                <Icon className={`w-4 h-4 ${isExpanded ? "text-[#00aaff]" : "text-slate-400"}`} />
              </div>
            </button>

            {isExpanded && (
              <div className="bg-slate-50/70 p-2 space-y-1.5 border-t border-slate-100 animate-in fade-in duration-200">
                {cat.subItems.map((sub) => {
                  const isSubSelected = selectedSubItem === sub.name;
                  const subCount = getSubItemCount(cat.title, sub.name);

                  return (
                    <div key={sub.name} className="space-y-1">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedSubItem(isSubSelected ? "all" : sub.name);
                          setSelectedModel("all");
                          setIsCategoryModalOpen(false);
                        }}
                        className={`w-full text-right px-2.5 py-1.5 rounded-lg text-[11px] font-black flex items-center justify-between transition cursor-pointer ${
                          isSubSelected
                            ? "bg-white text-[#00aaff] shadow-2xs border border-blue-200"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        <span className="text-[10px] font-bold text-slate-400">
                          ({subCount})
                        </span>

                        <div className="flex items-center gap-1.5">
                          <span>{sub.name}</span>
                          <ChevronLeft className="w-3 h-3 text-slate-300" />
                        </div>
                      </button>

                      {isSubSelected && (
                        <div className="pr-4 pl-1 py-1 space-y-0.5 border-r-2 border-[#00aaff] mr-2">
                          {sub.models.map((mod) => {
                            const modCount = getModelCount(cat.title, sub.name, mod);

                            return (
                              <button
                                key={mod}
                                type="button"
                                onClick={() => {
                                  setSelectedModel(selectedModel === mod ? "all" : mod);
                                  setIsCategoryModalOpen(false);
                                }}
                                className={`w-full text-right px-2 py-1 rounded text-[10px] font-bold flex items-center justify-between transition cursor-pointer ${
                                  selectedModel === mod
                                    ? "bg-[#00aaff] text-white font-black"
                                    : "text-slate-500 hover:text-[#00aaff]"
                                }`}
                              >
                                <span className="opacity-80">({modCount})</span>
                                <span>• {mod}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <div dir="rtl" className="min-h-screen w-full overflow-x-hidden bg-[#f8fafc] text-slate-900 font-sans pb-24 antialiased selection:bg-[#00aaff] selection:text-white">
      
      {/* 1. الهيدر */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200/90 shadow-2xs w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-3 md:gap-6">
          
          <Link href="/" className="flex items-center shrink-0 transition hover:opacity-90">
            <img
              src="/logo.png"
              alt="سوق المستعمل"
              style={{ width: "180px", minWidth: "180px", height: "auto" }}
              className="object-contain select-none block"
            />
          </Link>

          {/* حقل البحث (كمبيوتر) */}
          <div className="flex-1 max-w-xl hidden md:flex items-center relative">
            <div className="relative w-full flex items-center bg-slate-50 hover:bg-slate-100/80 rounded-2xl border border-slate-200/90 focus-within:border-[#00aaff] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#00aaff]/10 transition-all shadow-2xs">
              <Search className="w-4.5 h-4.5 text-slate-400 absolute right-3.5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث عن سيارة، شقة، لابتوب، وظيفة..."
                className="w-full h-11 pr-10 pl-32 text-xs font-bold text-slate-900 bg-transparent outline-none placeholder:text-slate-400"
              />
              
              <div className="absolute left-1.5 top-1/2 -translate-y-1/2 flex items-center border-r border-slate-200 pr-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-600 ml-1 shrink-0" />
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="text-[11px] font-black text-slate-700 bg-transparent outline-none cursor-pointer pr-0.5"
                >
                  {syrianCities.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* أزرار الحساب */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            
            <div className="relative" ref={profileMenuRef}>
              <button
                type="button"
                onClick={() => setIsProfileMenuOpen((prev) => !prev)}
                className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl text-xs font-black text-slate-700 hover:text-[#00aaff] bg-slate-50 hover:bg-blue-50 border border-slate-200 transition-all active:scale-95 cursor-pointer"
              >
                <User className="w-4 h-4 text-slate-500" />
                <span className="hidden sm:inline">
                  {currentUser ? (currentUser.user_metadata?.full_name || "حسابي") : "حسابي"}
                </span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${isProfileMenuOpen ? "rotate-180" : ""}`} />
              </button>

              {isProfileMenuOpen && (
                <div className="absolute left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-3 py-2 border-b border-slate-100 mb-1">
                    <p className="text-xs font-black text-slate-900">
                      {currentUser ? (currentUser.user_metadata?.full_name || "مستخدم مسجل") : "الملف الشخصي"}
                    </p>
                    <p className="text-[10px] text-slate-400 font-bold truncate">
                      {currentUser ? currentUser.email : "سجل الدخول لإدارة إعلاناتك"}
                    </p>
                  </div>

                  <div className="p-1">
                    <button
                      type="button"
                      onClick={() => {
                        setIsTestModeActive((prev) => !prev);
                        setIsProfileMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-black transition cursor-pointer ${
                        isTestModeActive
                          ? "bg-rose-50 text-rose-600 hover:bg-rose-100 border border-rose-200"
                          : "bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {isTestModeActive ? <Trash2 className="w-4 h-4 text-rose-500" /> : <Sparkle className="w-4 h-4 text-amber-500 animate-pulse" />}
                        <span>{isTestModeActive ? "إخفاء الـ 50 إعلان" : "توليد 50 إعلان تجريبي"}</span>
                      </div>
                      <span className="text-[9px] px-1.5 py-0.5 rounded-md bg-white font-bold shadow-2xs">
                        {isTestModeActive ? "مفعل" : "تجربة"}
                      </span>
                    </button>
                  </div>

                  {currentUser ? (
                    <div className="space-y-1 pt-1 border-t border-slate-100">
                      <Link
                        href="/profile"
                        onClick={() => setIsProfileMenuOpen(false)}
                        className="w-full flex items-center gap-2 p-2.5 rounded-xl text-xs font-bold text-slate-700 hover:bg-blue-50 hover:text-[#00aaff] transition cursor-pointer"
                      >
                        <User className="w-4 h-4 text-slate-400" />
                        <span>إعلاناتي وملفي الشخصي</span>
                      </Link>

                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 p-2.5 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                      >
                        <LogOut className="w-4 h-4 text-rose-400" />
                        <span>تسجيل الخروج</span>
                      </button>
                    </div>
                  ) : (
                    <div className="pt-1 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => {
                          setIsProfileMenuOpen(false);
                          setIsAuthModalOpen(true);
                        }}
                        className="w-full flex items-center gap-2 p-2.5 rounded-xl text-xs font-black bg-[#00aaff] text-white hover:bg-blue-600 transition cursor-pointer justify-center shadow-xs"
                      >
                        <User className="w-4 h-4 text-white" />
                        <span>تسجيل الدخول</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            <Link
              href="/add-listing"
              className="flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-[#00aaff] to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-4 sm:px-5 py-2.5 rounded-2xl font-black text-xs sm:text-sm shadow-md shadow-blue-500/20 transition-all active:scale-95 cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>أضف إعلانك</span>
            </Link>
          </div>
        </div>

        {/* حقل البحث للموبايل */}
        <div className="md:hidden px-4 pb-3 pt-1 flex items-center gap-2">
          <div className="relative flex-1 bg-slate-50 rounded-2xl border border-slate-200 focus-within:border-[#00aaff] focus-within:bg-white flex items-center">
            <Search className="w-4 h-4 text-slate-400 absolute right-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث في آلاف الإعلانات..."
              className="w-full h-10 pr-9 pl-3 text-xs font-bold text-slate-900 bg-transparent outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => setIsFilterModalOpen(true)}
            className="h-10 px-3.5 rounded-2xl bg-slate-900 text-white font-black text-xs flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#00aaff]" />
            <span>فلترة</span>
          </button>
        </div>
      </header>

      {/* 2. شريط الأقسام */}
      <section className="sticky top-20 z-30 bg-[#f8fafc]/95 border-b border-slate-200/90 py-2.5 transition-all shadow-2xs w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div 
            ref={categoriesScrollRef}
            className="flex items-center gap-2 overflow-x-auto pb-0.5 scrollbar-none snap-x"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setSelectedSubItem("all");
                setSelectedModel("all");
                setExpandedCategory(null);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-black border transition-all shrink-0 snap-start cursor-pointer ${
                selectedCategory === "all"
                  ? "bg-[#00aaff] text-white border-[#00aaff] shadow-xs"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:border-slate-300 shadow-2xs"
              }`}
            >
              جميع الأقسام
            </button>

            {CATEGORIES_DATA.map((cat) => {
              const Icon = cat.icon;
              const isSelected = selectedCategory === cat.title;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat.title);
                    setSelectedSubItem("all");
                    setSelectedModel("all");
                    setExpandedCategory(cat.id);
                  }}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-black border transition-all shrink-0 snap-start cursor-pointer active:scale-95 shadow-2xs ${
                    isSelected
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-white hover:bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className={`p-1 rounded-md border ${cat.bg}`}>
                    <Icon className="w-3 h-3" />
                  </div>
                  <span className="leading-none">{cat.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. شريط الفلاتر */}
      <div className="bg-[#f8fafc] border-b border-slate-200/90 py-2.5 shadow-2xs w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-3">
          
          <div className="flex flex-wrap items-center gap-2">
            {selectedCategory !== "all" && (
              <span className="h-8.5 inline-flex items-center text-[11px] font-black bg-blue-50 text-blue-700 border border-blue-200 px-2.5 rounded-lg shadow-2xs gap-1.5">
                {selectedCategory}
                <X className="w-3 h-3 cursor-pointer hover:text-red-600" onClick={() => {
                  setSelectedCategory("all");
                  setExpandedCategory(null);
                }} />
              </span>
            )}

            {selectedCity !== "كل المحافظات" && (
              <span className="h-8.5 inline-flex items-center text-[11px] font-black bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 rounded-lg shadow-2xs gap-1.5">
                {selectedCity}
                <X className="w-3 h-3 cursor-pointer hover:text-red-600" onClick={() => setSelectedCity("كل المحافظات")} />
              </span>
            )}

            {selectedSubItem !== "all" && (
              <span className="h-8.5 inline-flex items-center text-[11px] font-black bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 rounded-lg shadow-2xs gap-1.5">
                {selectedSubItem}
                <X className="w-3 h-3 cursor-pointer hover:text-red-600" onClick={() => setSelectedSubItem("all")} />
              </span>
            )}

            {activeFiltersCount > 0 && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="h-8.5 inline-flex items-center text-[11px] font-black text-rose-600 hover:underline gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>إعادة ضبط</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 mr-auto md:mr-0">
            
            <button
              type="button"
              onClick={() => setIsFilterModalOpen(true)}
              className="hidden md:flex h-8.5 items-center gap-1.5 px-3 rounded-lg bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 text-[11px] font-black transition cursor-pointer shadow-2xs active:scale-95 shrink-0"
            >
              <Filter className="w-3.5 h-3.5 text-[#00aaff]" />
              <span>فلاتر متطورة</span>
              {activeFiltersCount > 0 && (
                <span className="w-3.5 h-3.5 rounded-full bg-[#00aaff] text-white text-[9px] flex items-center justify-center font-black">
                  {activeFiltersCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsCityDrawerOpen(true)}
              className="md:hidden h-8.5 flex items-center gap-1.5 px-3 rounded-lg bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 text-[11px] font-black transition cursor-pointer shadow-2xs active:scale-95 shrink-0"
            >
              <MapPin className="w-3.5 h-3.5 text-emerald-600" />
              <span className="truncate max-w-[90px]">{selectedCity === "كل المحافظات" ? "الموقع" : selectedCity}</span>
            </button>

            <div className="h-8.5 relative flex items-center gap-1.5 bg-white px-3 rounded-lg border border-slate-200 text-slate-800 text-[11px] font-black shadow-2xs hover:bg-slate-50 transition cursor-pointer shrink-0">
              <span className="truncate max-w-[110px] sm:max-w-[130px] pointer-events-none">{currentSortLabel}</span>
              <ChevronDown className="w-3 h-3 text-slate-400 shrink-0 pointer-events-none" />
              
              <select
                value={sortBy}
                onChange={(e: any) => setSortBy(e.target.value)}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer text-[11px] font-black"
              >
                <option value="newest">الأحدث أولاً</option>
                <option value="oldest">الأقدم أولاً</option>
                <option value="price_low">السعر: الأقل للأعلى</option>
                <option value="price_high">السعر: الأعلى للأقل</option>
              </select>
            </div>

            <div className="h-8.5 flex items-center bg-white p-0.5 rounded-lg border border-slate-200 shadow-2xs shrink-0">
              <button
                type="button"
                onClick={() => setViewLayout("grid")}
                className={`h-full px-2 rounded-md transition cursor-pointer flex items-center justify-center ${
                  viewLayout === "grid" ? "bg-slate-100 text-[#00aaff]" : "text-slate-400 hover:text-slate-600"
                }`}
                title="عرض شبكي"
              >
                <Grid3X3 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewLayout("list")}
                className={`h-full px-2 rounded-md transition cursor-pointer flex items-center justify-center ${
                  viewLayout === "list" ? "bg-slate-100 text-[#00aaff]" : "text-slate-400 hover:text-slate-600"
                }`}
                title="عرض قائمة"
              >
                <LayoutList className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewLayout("classic")}
                className={`h-full px-2 rounded-md transition cursor-pointer flex items-center justify-center ${
                  viewLayout === "classic" ? "bg-slate-100 text-[#00aaff]" : "text-slate-400 hover:text-slate-600"
                }`}
                title="عرض كلاسيكي"
              >
                <Rows3 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* 4. المحتوى الرئيسي */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 w-full">
        
        {viewLayout === "classic" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            <div className="lg:col-span-9 space-y-4">
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <h2 className="text-base sm:text-xl font-black text-slate-950">
                    {selectedCategory === "all" ? "سوق السيارات والعقارات والسلع" : selectedCategory}
                  </h2>
                </div>
                
                <button
                  type="button"
                  onClick={() => {
                    if (typeof window !== "undefined" && window.innerWidth < 1024) {
                      setIsCategoryModalOpen(true);
                    } else {
                      handleResetFilters();
                    }
                  }}
                  className="text-xs font-black text-emerald-600 hover:text-emerald-700 flex items-center gap-1 cursor-pointer bg-emerald-50 lg:bg-transparent px-2.5 py-1 lg:p-0 rounded-lg"
                >
                  <Layers className="w-3.5 h-3.5 lg:hidden" />
                  <span>عرض الكل</span>
                </button>
              </div>

              {filteredListings.length === 0 ? (
                <div className="bg-white rounded-2xl p-12 border border-slate-200 text-center space-y-3 shadow-2xs">
                  <Tag className="w-12 h-12 text-slate-300 mx-auto" />
                  <h3 className="text-base font-black text-slate-800">
                    {isTestModeActive ? "لا توجد إعلانات مطابقة للمواصفات" : "لا توجد إعلانات منشورة حالياً في قاعدة البيانات"}
                  </h3>
                  <p className="text-xs text-slate-400 font-bold">كن أول من ينشر إعلاناً في الموقع الآن!</p>
                  <div className="pt-2 flex flex-wrap justify-center gap-2">
                    <Link
                      href="/add-listing"
                      className="text-xs font-black bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-5 py-2.5 rounded-xl shadow-md hover:from-emerald-600 hover:to-teal-700 cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <Plus className="w-4 h-4" />
                      <span>نشر إعلان جديد</span>
                    </Link>
                    {!isTestModeActive && (
                      <button
                        type="button"
                        onClick={() => setIsTestModeActive(true)}
                        className="text-xs font-black bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-xs hover:bg-slate-800 cursor-pointer inline-flex items-center gap-1.5"
                      >
                        <Sparkle className="w-3.5 h-3.5" />
                        <span>توليد 50 إعلان تجريبي</span>
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                  {filteredListings.map((item) => (
                    <Link
                      key={item.id}
                      href={`/listing/${item.id}`}
                      className="bg-white rounded-2xl border border-slate-200/90 hover:border-[#00aaff] hover:shadow-lg transition-all flex flex-col justify-between overflow-hidden group cursor-pointer"
                    >
                      <ImageSlider images={item.images} title={item.title} category={item.category} />

                      <div className="p-3.5 space-y-2 flex-1 flex flex-col justify-between">
                        <div className="space-y-1.5">
                          <h3 className="font-bold text-xs text-slate-900 group-hover:text-[#00aaff] transition leading-snug line-clamp-2 min-h-[32px]">
                            {item.title}
                          </h3>

                          <div className="flex items-center justify-end">
                            <span className="text-sm font-black text-emerald-600">
                              {item.currency === "TL" ? "TL " : item.currency === "USD" ? "$ " : "ل.س "}
                              {item.price}
                            </span>
                          </div>
                        </div>

                        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-bold">
                          {item.category === "عقارات وأملاك" ? (
                            <>
                              <span className="text-slate-600">{item.furnishing || "غير مفروش"}</span>
                              {item.rooms && (
                                <span className="flex items-center gap-0.5">
                                  <BedDouble className="w-3 h-3 text-slate-400" />
                                  <span>{item.rooms}</span>
                                </span>
                              )}
                              {item.areaSize && <span>{item.areaSize}</span>}
                            </>
                          ) : item.category === "سيارات ومركبات" ? (
                            <>
                              <span>{item.brand || "مركبة"}</span>
                              <span>{item.model || ""}</span>
                              <span>{item.year || "2021"}</span>
                            </>
                          ) : (
                            <>
                              <span>{item.category}</span>
                              <span>{item.itemCondition || "ممتاز"}</span>
                            </>
                          )}
                        </div>

                        <div className="pt-1.5 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-medium">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-slate-300" />
                            <span>{item.date}</span>
                          </span>
                          <span className="flex items-center gap-1 text-slate-500 truncate max-w-[120px]">
                            <span>{item.district ? `${item.district}, ${item.city}` : item.city}</span>
                            <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* القائمة الجانبية (كمبيوتر) */}
            <aside className="hidden lg:block lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-3.5 space-y-2 shadow-2xs">
              <div className="pb-2.5 mb-1 px-2 border-b border-slate-100 flex items-center justify-between">
                <span className="text-xs font-black text-slate-900">الأقسام والتصنيفات</span>
                <span className="text-[11px] font-black text-[#00aaff] bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
                  {currentAllListings.length} إعلان
                </span>
              </div>
              {renderCategoriesList()}
            </aside>

          </div>
        ) : viewLayout === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {filteredListings.map((item) => (
              <Link
                key={item.id}
                href={`/listing/${item.id}`}
                className="bg-white rounded-3xl border border-slate-200/90 hover:border-[#00aaff] shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group cursor-pointer active:scale-98 overflow-hidden"
              >
                <ImageSlider images={item.images} title={item.title} category={item.category} />

                <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between space-y-2.5">
                  <h3 className="font-black text-xs sm:text-sm text-slate-900 group-hover:text-[#00aaff] transition leading-snug line-clamp-2">
                    {item.title}
                  </h3>

                  <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                    <span className="text-base sm:text-lg font-black text-emerald-600">
                      {item.price} {item.currency}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#00aaff]" />
                      <span>{item.city}</span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="space-y-3 max-w-4xl mx-auto">
            {filteredListings.map((item) => (
              <Link
                key={item.id}
                href={`/listing/${item.id}`}
                className="bg-white rounded-2xl border border-slate-200 hover:border-[#00aaff] shadow-2xs hover:shadow-md transition-all flex flex-row items-center h-36 sm:h-40 overflow-hidden group cursor-pointer"
              >
                <div className="relative w-36 sm:w-52 h-full shrink-0 overflow-hidden bg-slate-100">
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute bottom-2 left-2 bg-black/60 text-white px-1.5 py-0.5 rounded text-[9px] font-black">
                    {item.images.length} صور
                  </div>
                </div>
                <div className="p-3 sm:p-4 flex-1 h-full flex flex-col justify-between">
                  <h3 className="font-black text-xs sm:text-sm text-slate-900 group-hover:text-[#00aaff] transition line-clamp-1">
                    {item.title}
                  </h3>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <span className="text-base sm:text-lg font-black text-emerald-600">
                      {item.price} {item.currency}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">{item.city} • {item.date}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

      </main>

      {/* 5. نافذة الأقسام للهواتف */}
      {isCategoryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl p-5 border border-slate-200 space-y-4 max-h-[85vh] flex flex-col">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-blue-50 text-[#00aaff]">
                  <Layers className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-black text-slate-950">الأقسام والتصنيفات</h3>
                <span className="text-[10px] font-black text-[#00aaff] bg-blue-50 px-2 py-0.5 rounded-md">
                  {currentAllListings.length} إعلان
                </span>
              </div>
              <button 
                type="button" 
                onClick={() => setIsCategoryModalOpen(false)} 
                className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto flex-1 pr-1">
              {renderCategoriesList()}
            </div>

            <button
              type="button"
              onClick={() => {
                handleResetFilters();
                setIsCategoryModalOpen(false);
              }}
              className="w-full py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-black hover:bg-slate-200"
            >
              عرض كل الإعلانات بدون تصنيف
            </button>
          </div>
        </div>
      )}

      {/* 6. نافذة المحافظات (موبايل) */}
      {isCityDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-start bg-slate-950/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-4/5 max-w-xs h-full bg-white shadow-2xl p-5 flex flex-col justify-between animate-in slide-in-from-left duration-300">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-emerald-600" />
                  <h3 className="text-sm font-black text-slate-900">اختر المحافظة السورية</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsCityDrawerOpen(false)}
                  className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-1 overflow-y-auto max-h-[75vh] pr-1">
                {syrianCities.map((city) => {
                  const isSelected = selectedCity === city;
                  return (
                    <button
                      key={city}
                      type="button"
                      onClick={() => {
                        setSelectedCity(city);
                        setIsCityDrawerOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                        isSelected
                          ? "bg-emerald-50 text-emerald-700 font-black border border-emerald-200"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <span>{city}</span>
                      {isSelected && <Check className="w-4 h-4 text-emerald-600" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setSelectedCity("كل المحافظات");
                setIsCityDrawerOpen(false);
              }}
              className="w-full py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-black hover:bg-slate-200"
            >
              عرض كل المحافظات
            </button>
          </div>
          
          <div className="flex-1" onClick={() => setIsCityDrawerOpen(false)} />
        </div>
      )}

      {/* 7. نافذة الفلترة الشاملة */}
      {isFilterModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-3xl bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl p-6 border border-slate-200 space-y-6 max-h-[90vh] overflow-y-auto">
            
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-blue-50 text-[#00aaff]">
                  <Filter className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-950">نظام الفلترة الذكي الشامل</h3>
                  <p className="text-[11px] font-bold text-slate-400">خصص نتائجك بدقة وسرعة فائقة</p>
                </div>
              </div>
              <button 
                type="button" 
                onClick={() => setIsFilterModalOpen(false)} 
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              
              <div className="space-y-1.5 md:col-span-3">
                <label className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#00aaff]" />
                  <span>نوع الإعلان والطلب:</span>
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "all", label: "كل العروض والطلبات" },
                    { id: "sale", label: "للبيع والشراء المباشر" },
                    { id: "exchange", label: "متاح للمداكشة / البدل" },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setListingTypeFilter(t.id)}
                      className={`py-2 px-3 rounded-xl text-xs font-bold border transition cursor-pointer ${
                        listingTypeFilter === t.id
                          ? "bg-slate-900 text-white border-slate-900 font-black shadow-xs"
                          : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-black text-slate-800">المحافظة والمدينة:</label>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full h-11 px-3 bg-slate-50 rounded-xl border border-slate-200 text-xs font-bold outline-none"
                >
                  {syrianCities.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-black text-slate-800">العملة:</label>
                <div className="grid grid-cols-3 gap-1">
                  {["all", "USD", "SYP"].map((cur) => (
                    <button
                      key={cur}
                      type="button"
                      onClick={() => setCurrencyFilter(cur)}
                      className={`py-2 rounded-xl text-xs font-black border transition cursor-pointer ${
                        currencyFilter === cur ? "bg-[#00aaff] text-white border-[#00aaff]" : "bg-slate-50 text-slate-700 border-slate-200"
                      }`}
                    >
                      {cur === "all" ? "الكل" : cur === "USD" ? "دولار" : "ليرة"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-black text-slate-800">نطاق السعر:</label>
                <div className="grid grid-cols-2 gap-1.5">
                  <input
                    type="number"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    placeholder="الأدنى..."
                    className="w-full h-11 px-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs font-bold outline-none"
                  />
                  <input
                    type="number"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    placeholder="الأعلى..."
                    className="w-full h-11 px-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs font-bold outline-none"
                  />
                </div>
              </div>

              {(selectedCategory === "سيارات ومركبات" || selectedCategory === "all") && (
                <>
                  <div className="space-y-1.5">
                    <label className="text-xs font-black text-slate-800">ناقل الحركة (الجير):</label>
                    <select
                      value={transmissionFilter}
                      onChange={(e) => setTransmissionFilter(e.target.value)}
                      className="w-full h-11 px-3 bg-slate-50 rounded-xl border border-slate-200 text-xs font-bold outline-none"
                    >
                      <option value="all">كل النواقل</option>
                      <option value="أوتوماتيك">أوتوماتيك</option>
                      <option value="عادي (مانيوال)">عادي (مانيوال)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-black text-slate-800">نوع الوقود:</label>
                    <select
                      value={fuelFilter}
                      onChange={(e) => setFuelFilter(e.target.value)}
                      className="w-full h-11 px-3 bg-slate-50 rounded-xl border border-slate-200 text-xs font-bold outline-none"
                    >
                      <option value="all">كل أنواع الوقود</option>
                      <option value="بنزين">بنزين</option>
                      <option value="هايبرد">هايبرد (هجين)</option>
                      <option value="كهربائي">كهربائي EV</option>
                      <option value="ديزل">ديزل</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-black text-slate-800">سنة الصنع:</label>
                    <select
                      value={yearFilter}
                      onChange={(e) => setYearFilter(e.target.value)}
                      className="w-full h-11 px-3 bg-slate-50 rounded-xl border border-slate-200 text-xs font-bold outline-none"
                    >
                      <option value="all">كل السنوات</option>
                      {["2024", "2023", "2022", "2021", "2020", "2019", "2018", "2015", "2010"].map((y) => (
                        <option key={y} value={y}>{y}</option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              <div className="space-y-1.5">
                <label className="text-xs font-black text-slate-800">حالة السلعة / العقار:</label>
                <select
                  value={conditionFilter}
                  onChange={(e) => setConditionFilter(e.target.value)}
                  className="w-full h-11 px-3 bg-slate-50 rounded-xl border border-slate-200 text-xs font-bold outline-none"
                >
                  <option value="all">كل الحالات</option>
                  <option value="جديد">جديد بالكرتونة</option>
                  <option value="وكالة">بحالة الوكالة</option>
                  <option value="ممتاز">مستعمل بحالة ممتازة</option>
                  <option value="مفروش">مفروش بالكامل (للعقارات)</option>
                </select>
              </div>

              <div className="md:col-span-2 flex flex-wrap items-center gap-4 pt-2">
                <label className="inline-flex items-center gap-2 cursor-pointer bg-slate-50 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-100">
                  <input
                    type="checkbox"
                    checked={isNegotiableFilter}
                    onChange={(e) => setIsNegotiableFilter(e.target.checked)}
                    className="w-4 h-4 rounded text-emerald-600 cursor-pointer"
                  />
                  <span className="text-xs font-bold text-slate-800">قابل للتفاوض (بازار) فقط</span>
                </label>

                <label className="inline-flex items-center gap-2 cursor-pointer bg-slate-50 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-100">
                  <input
                    type="checkbox"
                    checked={isVerifiedOnly}
                    onChange={(e) => setIsVerifiedOnly(e.target.checked)}
                    className="w-4 h-4 rounded text-[#00aaff] cursor-pointer"
                  />
                  <span className="text-xs font-bold text-slate-800">الإعلانات الموثقة فقط</span>
                </label>
              </div>

            </div>

            <div className="flex gap-2.5 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={handleResetFilters}
                className="flex-1 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-xs transition cursor-pointer"
              >
                إعادة ضبط
              </button>
              <button
                type="button"
                onClick={() => setIsFilterModalOpen(false)}
                className="flex-2 py-3.5 rounded-2xl bg-gradient-to-r from-[#00aaff] to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-black text-xs shadow-md transition cursor-pointer"
              >
                تطبيق الفلاتر ({filteredListings.length})
              </button>
            </div>

          </div>
        </div>
      )}

      {/* نافذة تسجيل الدخول */}
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />

    </div>
  );
}