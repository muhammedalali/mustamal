import { 
  Building2, 
  Car, 
  Briefcase, 
  Laptop, 
  Armchair, 
  Wrench, 
  Sparkles, 
  HelpCircle 
} from "lucide-react";

export const MAIN_CATEGORIES = [
  { id: "cars", title: "سيارات ومركبات", icon: Car, desc: "سيارات خاصة، نقل، دراجات وقطع غيار", lightBg: "bg-blue-50 text-blue-700" },
  { id: "realestate", title: "عقارات وأملاك", icon: Building2, desc: "شقق، فلل، أراضي ومحلات تجارية", lightBg: "bg-emerald-50 text-emerald-700" },
  { id: "electronics", title: "كهربائيات وإلكترونيات", icon: Laptop, desc: "موبايل، حواسيب، شاشات وأجهزة منزلية", lightBg: "bg-indigo-50 text-indigo-700" },
  { id: "furniture", title: "أثاث ومفروشات", icon: Armchair, desc: "منزل، صالونات، مكاتب وتجهيزات", lightBg: "bg-orange-50 text-orange-700" },
  { id: "jobs", title: "وظائف وأعمال", icon: Briefcase, desc: "عروض عمل وشواغر مهنية وتوظيف", lightBg: "bg-amber-50 text-amber-700" },
  { id: "services", title: "خدمات وصيانة", icon: Wrench, desc: "مقاولات، تصليح، شحن ونقل أثاث", lightBg: "bg-rose-50 text-rose-700" },
  { id: "pets", title: "حيوانات أليفة", icon: Sparkles, desc: "طيور، قطط، مستلزمات ورعاية", lightBg: "bg-teal-50 text-teal-700" },
  { id: "fashion", title: "أزياء وموضة", icon: Sparkles, desc: "ملابس، ساعات، حقائب وإكسسوار", lightBg: "bg-fuchsia-50 text-fuchsia-700" },
  { id: "other", title: "أشياء أخرى", icon: HelpCircle, desc: "كل ما هو متنوع وجديد", lightBg: "bg-slate-100 text-slate-700" },
];

export const carSubCategories = [
  { id: "private_cars", title: "سيارات خاصة" },
  { id: "trucks", title: "شاحنات ونقل ثقيل" },
  { id: "motorcycles", title: "دراجات نارية" },
  { id: "car_parts", title: "قطع غيار وإكسسوارات" },
];

export const syrianCities = [
  "دمشق", "حلب", "حمص", "اللاذقية", "حماة", "طرطوس", "إدلب",
  "دير الزور", "الرقة", "الحسكة", "درعا", "السويداء", "القنيطرة", "ريف دمشق"
];

export const displayedYears = Array.from({ length: 28 }, (_, i) => (2026 - i).toString());

export const generalItemConditions = [
  "جديد بالكرتونة (لم يستعمل)",
  "شبه جديد (بحالة الوكالة)",
  "مستعمل بحالة ممتازة",
  "مستعمل بحالة جيدة",
  "يحتاج صيانة بسيطة",
  "للقطع والتشليح",
];