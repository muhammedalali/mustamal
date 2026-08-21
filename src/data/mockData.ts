import {
  CarFront,
  Building2,
  BriefcaseBusiness,
  Laptop,
  Armchair,
  Wrench,
  Sparkles,
  HelpCircle,
} from "lucide-react";

export interface ListingItem {
  id: string;
  title: string;
  price: string;
  currency: string;
  category: string;
  location: string;
  images: string[];
  date: string;
  isNegotiable?: boolean;
}

export const categories = [
  {
    id: "cars",
    title: "سيارات ومركبات",
    icon: CarFront,
    bg: "bg-blue-50",
    color: "text-blue-600",
    border: "border-blue-200 hover:border-blue-500",
    activeBg: "bg-gradient-to-br from-blue-500 to-blue-700 text-white border-blue-600",
  },
  {
    id: "realestate",
    title: "عقارات وأملاك",
    icon: Building2,
    bg: "bg-emerald-50",
    color: "text-emerald-600",
    border: "border-emerald-200 hover:border-emerald-500",
    activeBg: "bg-gradient-to-br from-emerald-500 to-emerald-700 text-white border-emerald-600",
  },
  {
    id: "electronics",
    title: "كهربائيات وإلكترونيات",
    icon: Laptop,
    bg: "bg-indigo-50",
    color: "text-indigo-600",
    border: "border-indigo-200 hover:border-indigo-500",
    activeBg: "bg-gradient-to-br from-indigo-500 to-indigo-700 text-white border-indigo-600",
  },
  {
    id: "furniture",
    title: "أثاث ومفروشات",
    icon: Armchair,
    bg: "bg-orange-50",
    color: "text-orange-600",
    border: "border-orange-200 hover:border-orange-500",
    activeBg: "bg-gradient-to-br from-orange-500 to-orange-700 text-white border-orange-600",
  },
  {
    id: "jobs",
    title: "وظائف وأعمال",
    icon: BriefcaseBusiness,
    bg: "bg-amber-50",
    color: "text-amber-600",
    border: "border-amber-200 hover:border-amber-500",
    activeBg: "bg-gradient-to-br from-amber-500 to-amber-700 text-white border-amber-600",
  },
  {
    id: "services",
    title: "خدمات وصيانة",
    icon: Wrench,
    bg: "bg-rose-50",
    color: "text-rose-600",
    border: "border-rose-200 hover:border-rose-500",
    activeBg: "bg-gradient-to-br from-rose-500 to-rose-700 text-white border-rose-600",
  },
  {
    id: "pets",
    title: "حيوانات أليفة",
    icon: Sparkles,
    bg: "bg-teal-50",
    color: "text-teal-600",
    border: "border-teal-200 hover:border-teal-500",
    activeBg: "bg-gradient-to-br from-teal-500 to-teal-700 text-white border-teal-600",
  },
  {
    id: "other",
    title: "أشياء أخرى",
    icon: HelpCircle,
    bg: "bg-slate-100",
    color: "text-slate-600",
    border: "border-slate-200 hover:border-slate-500",
    activeBg: "bg-gradient-to-br from-slate-600 to-slate-800 text-white border-slate-700",
  },
];

export const listings: ListingItem[] = [
  {
    id: "1",
    title: "نيسان صني 2020 بحالة ممتازة فحص كامل خالية العلام",
    price: "4,500",
    currency: "USD",
    category: "سيارات ومركبات",
    location: "دمشق - المزة",
    images: [],
    date: "اليوم",
    isNegotiable: true,
  },
  {
    id: "2",
    title: "شقة للبيع 140 متر طابو أخضر كسوة سوبر ديلوكس",
    price: "45,000",
    currency: "USD",
    category: "عقارات وأملاك",
    location: "حلب - الشهباء",
    images: [],
    date: "أمس",
    isNegotiable: false,
  },
  {
    id: "3",
    title: "آيفون 14 برو ماكس 256 جيجا بطارية 95% كسر زيرو",
    price: "850",
    currency: "USD",
    category: "كهربائيات وإلكترونيات",
    location: "حمص - الدبلان",
    images: [],
    date: "منذ يومين",
    isNegotiable: true,
  },
  {
    id: "4",
    title: "طقم كنبايات صالون زان تركي ملكي 7 مقاعد بحالة الوكالة",
    price: "400",
    currency: "USD",
    category: "أثاث ومفروشات",
    location: "اللاذقية - الزراعة",
    images: [],
    date: "منذ 3 أيام",
    isNegotiable: true,
  },
];