"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CarFront,
  Building2,
  Laptop,
  Armchair,
  Wrench,
  BriefcaseBusiness,
  Sparkles,
  Cog,
  Upload,
  CheckCircle2,
  X,
  ChevronRight,
  DollarSign,
  Star,
  Sparkle,
  Phone,
  MessageCircle,
  Smartphone,
  Search,
  Settings,
  Car,
  Gauge,
  Store,
  Coins,
  LayoutGrid,
  Plus,
  AlertCircle,
  Check,
  MapPin,
  Calendar,
  Layers,
  Palette,
  ShieldCheck,
  Fuel,
} from "lucide-react";
import {
  carDatabase,
  transmissionTypesData,
  defaultEngineSizes,
  CarBrandItem,
  CarModelItem,
} from "../../data/carData";

// الأقسام الرئيسية
const mainCategories = [
  { id: "cars", title: "سيارات ومركبات", desc: "بيع وشراء وتأجير", icon: CarFront, gradient: "from-blue-500 to-cyan-500" },
  { id: "realestate", title: "عقارات وأراضي", desc: "شقق، فلل، ومحلات", icon: Building2, gradient: "from-emerald-500 to-teal-500" },
  { id: "electronics", title: "إلكترونيات وموبايل", desc: "هواتف، لابتوبات، شاشات", icon: Laptop, gradient: "from-violet-500 to-purple-600" },
  { id: "furniture", title: "أثاث وديكور", desc: "منزل، مكاتب، تجهيزات", icon: Armchair, gradient: "from-amber-500 to-orange-500" },
  { id: "services", title: "خدمات وأعمال", desc: "صيانة، مقاولات، نقل", icon: Wrench, gradient: "from-rose-500 to-pink-600" },
  { id: "jobs", title: "وظائف وشواغر", desc: "فرص عمل وتوظيف", icon: BriefcaseBusiness, gradient: "from-teal-500 to-emerald-600" },
  { id: "fashion", title: "موضة وأزياء", desc: "ملابس، ساعات، إكسسوار", icon: Sparkles, gradient: "from-fuchsia-500 to-pink-500" },
  { id: "parts", title: "قطع واكسسوار", desc: "قطع غيار وتعديل", icon: Cog, gradient: "from-slate-600 to-zinc-800" },
];

const generalSpecsGroups = [
  {
    title: "المواصفات الإقليمية ومصدر الاستيراد",
    icon: Layers,
    field: "regionalSpec",
    options: ["خليجية (GCC)", "وارد كوري", "وارد أوروبي", "وارد أمريكي", "وارد صيني", "وارد ياباني", "وكالة رسمية"],
  },
  {
    title: "اللون الخارجي للمركبة",
    icon: Palette,
    field: "exteriorColor",
    options: ["أبيض", "أسود", "فضي", "رمادي / فيراني", "كحلي / أزرق", "أحمر", "بني / عسلي", "لؤلؤي", "ذهبي"],
  },
  {
    title: "اللون الداخلي للمقصورة",
    icon: Armchair,
    field: "interiorColor",
    options: ["أسود", "بيج", "جملي / كراميل", "رمادي", "أحمر / ماروني", "بني"],
  },
  {
    title: "نوع جسم وهيكل المركبة",
    icon: Car,
    field: "bodyType",
    options: ["سيدان", "SUV / جيب دفع رباعي", "كروس أوفر", "هاتشباك", "كوبيه رياضية", "بيك أب"],
  },
  {
    title: "حالة الهيكل والميكانيك",
    icon: ShieldCheck,
    field: "carCondition",
    options: ["ممتازة خالية من الحوادث", "جيدة جداً", "بحالة جيدة", "تحتاج صيانة خفيفة"],
  },
  {
    title: "نوع الوقود والطاقة",
    icon: Fuel,
    field: "fuelType",
    options: ["بنزين", "هايبرد (هجين)", "كهربائي بالكامل EV", "ديزل"],
  },
  {
    title: "ناقل الحركة (الجير)",
    icon: Settings,
    field: "transmission",
    options: ["أوتوماتيك", "عادي (مانيوال)", "تيبترونيك / مزدوج"],
  },
  {
    title: "سعة المحرك (حجم الموتور)",
    icon: Gauge,
    field: "engineSize",
    options: ["1.6L وأقل", "2.0L", "2.5L", "3.0L", "3.5L فأكثر"],
  },
  {
    title: "الضمان والتأمين",
    icon: Sparkles,
    field: "warranty",
    options: ["تحت ضمان الوكالة", "خارج الضمان", "ضمان شخصي / معرض"],
  },
];

const comfortSpecsOptions = [
  "نوافذ كهربائية أمامية وخلفية", "إضاءة محيطية داخلية", "درج تخزين أمامي مبرد", "حاملات أكواب أمامية وخلفية",
  "عجلة قيادة قابلة للتعديل", "عجلة قيادة متعددة الوظائف", "مرايا جانبية كهربائية", "زجاج ملون مظلّل",
  "مقاعد قماش فاخرة", "مقاعد جلدية", "مقاعد قابلة للطي في الخلف", "تحكم كهربائي بالمقاعد", "تسخين وتبريد المقاعد",
  "فتحة سقف بانوراما", "دخول ذكي بدون مفتاح", "زر تشغيل وإيقاف المحرك"
];

const techSpecsOptions = [
  "بلوتوث Bluetooth", "منفذ USB", "شاحن لاسلكي سريع", "شاحن سريع USB-C",
  "دعم Apple CarPlay", "دعم Android Auto", "نظام ملاحة وتحديد مواقع GPS", "منفذ AUX",
  "كاميرا 360 درجة", "شاشة عرض رقمية للمعلومات", "نظام صوتي فخم", "أنظمة تحكم عن بعد بالمكيف والأقفال"
];

const exteriorSpecsOptions = [
  "إطار احتياطي أصلي", "إشارات انعطاف مدمجة بالمرايا", "إضاءة نهارية LED", "جنوط ألمنيوم سبور",
  "حساسات ركن خلفية", "حساسات ركن أمامية", "كاميرا خلفية", "مصابيح أمامية زينون / LED",
  "مصابيح ضباب أمامية وخلفية", "جناح خلفي رياضي (سبويلر)", "عوارض سقف لحمل الأمتعة"
];

const safetySpecsOptions = [
  "وسائد هوائية أمامية وجانبية", "نظام المكابح المانعة للانغلاق ABS", "نظام الثبات الإلكتروني ESP",
  "نظام مراقبة ضغط الإطارات TPMS", "نظام النقطة العمياء", "نظام المساعدة على صعود المرتفعات",
  "مثبت سرعة ذكي متكيف", "نظام تحذير مغادرة المسار", "مانع سرقة مع إنذار صوتي"
];

const yearsList = Array.from({ length: 35 }, (_, i) => (2026 - i).toString());

const syrianCities = [
  "دمشق", "حلب", "حمص", "اللاذقية", "حماة", "طرطوس", "إدلب",
  "دير الزور", "الرقة", "الحسكة", "درعا", "السويداء", "القنيطرة", "ريف دمشق"
];

export default function AddListingPage() {
  const router = useRouter();

  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [coverIndex, setCoverIndex] = useState(0);
  const [logoImgError, setLogoImgError] = useState(false);

  const [brandSearch, setBrandSearch] = useState("");
  const [modelSearch, setModelSearch] = useState("");
  const [activeModal, setActiveModal] = useState<"comfort" | "tech" | "exterior" | "safety" | null>(null);

  // تم تصفير جميع القيم الافتراضية لمنع أي تحديد تلقائي
  const [formData, setFormData] = useState({
    category: "",
    brandKey: "",
    brand: "",
    modelKey: "",
    model: "",
    year: "",
    title: "",
    description: "",
    price: "",
    currency: "USD",
    isPriceOnContact: false,
    isNegotiable: false,
    isExchangeable: false,
    hasDelivery: false,
    mileage: "",
    isZeroMileage: false,
    vinNumber: "",
    isVinOnContact: false,
    city: "",
    contactPhone: "",
    contactWhatsapp: "",
    contactPref: "all",
    
    // قيم فارغة بدون تحديد مسبق
    regionalSpec: "",
    interiorColor: "",
    exteriorColor: "",
    bodyType: "",
    carCondition: "",
    fuelType: "",
    transmission: "",
    engineSize: "",
    warranty: "",

    comfortSpecs: [] as string[],
    techSpecs: [] as string[],
    exteriorSpecs: [] as string[],
    safetySpecs: [] as string[],

    images: [] as string[],
  });

  useEffect(() => {
    return () => {
      formData.images.forEach((url) => {
        if (url.startsWith("blob:")) URL.revokeObjectURL(url);
      });
    };
  }, [formData.images]);

  const updateField = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleArrayItem = (field: "comfortSpecs" | "techSpecs" | "exteriorSpecs" | "safetySpecs", item: string) => {
    setFormData((prev) => {
      const exists = prev[field].includes(item);
      const updated = exists ? prev[field].filter((i) => i !== item) : [...prev[field], item];
      return { ...prev, [field]: updated };
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      const newImages = filesArray.map((file) => URL.createObjectURL(file));
      setFormData((prev) => ({
        ...prev,
        images: [...prev.images, ...newImages].slice(0, 40),
      }));
    }
  };

  const removeImage = (index: number) => {
    setFormData((prev) => {
      const urlToRemove = prev.images[index];
      if (urlToRemove && urlToRemove.startsWith("blob:")) URL.revokeObjectURL(urlToRemove);
      const updated = prev.images.filter((_, i) => i !== index);
      if (coverIndex >= updated.length) setCoverIndex(Math.max(0, updated.length - 1));
      return { ...prev, images: updated };
    });
  };

  const isCarCategory = formData.category === "سيارات ومركبات";
  const totalSteps = isCarCategory ? 9 : 3;

  const nextStep = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setCurrentStep((prev) => prev + 1);
  };
  
  const prevStep = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setCurrentStep((prev) => Math.max(0, prev - 1));
  };

  const filteredBrands = useMemo(() => {
    return Object.values(carDatabase).filter((brand: CarBrandItem) => {
      const q = brandSearch.toLowerCase();
      return (
        brand.nameAr.toLowerCase().includes(q) ||
        brand.nameEn.toLowerCase().includes(q)
      );
    });
  }, [brandSearch]);

  const filteredModels = useMemo(() => {
    const brandData = carDatabase[formData.brandKey];
    if (!brandData) return [{ ar: "موديل مخصص آخر", en: "Custom Model", engines: defaultEngineSizes }];
    const q = modelSearch.toLowerCase();
    return brandData.models.filter(
      (m) => m.ar.toLowerCase().includes(q) || m.en.toLowerCase().includes(q)
    );
  }, [formData.brandKey, modelSearch]);

  return (
    <div dir="rtl" className="min-h-screen w-full bg-[#f8fafc] text-slate-900 font-sans flex flex-col items-center">
      
      {/* 1. الهيدر بارتفاع 15 وشعار 40 مدمج */}
      <header className="w-full bg-white border-b border-slate-100 sticky top-0 z-40">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-15 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 cursor-pointer group shrink-0">
            {!logoImgError ? (
              <img
                src="/logo.png"
                alt="سوق المستعمل"
                className="h-40 w-auto max-h-[140px] object-contain transition-transform duration-300 group-hover:scale-105"
                onError={() => setLogoImgError(true)}
              />
            ) : (
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#00aaff] to-cyan-400 flex items-center justify-center text-white">
                  <Store className="w-5 h-5 stroke-[2.3]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-black text-slate-900 tracking-tight leading-none">سوق المستعمل</span>
                  <span className="text-xs font-bold text-slate-400 mt-0.5">SOUQ ALMUSTAEMAL</span>
                </div>
              </div>
            )}
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-black text-slate-700 hover:text-[#00aaff] bg-slate-50 hover:bg-slate-100 px-5 py-2.5 rounded-xl transition-all active:scale-95 cursor-pointer"
          >
            <span>الرئيسية</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </Link>
        </div>
      </header>

      {/* 2. الحاوية الرئيسية الواسعة والمريحة بصرياً */}
      <div className="w-full flex-1 flex flex-col items-center justify-start px-4 sm:px-8 mt-8 mb-20">
        <div className="w-full max-w-5xl flex flex-col items-center justify-center space-y-6">
          
          {/* شريط التنقل العلوي */}
          {currentStep > 0 && !isSubmitted && (
            <div className="w-full flex items-center justify-between px-2">
              <button
                onClick={prevStep}
                className="inline-flex items-center gap-2 text-sm font-black text-slate-700 hover:text-[#00aaff] bg-white px-5 py-2.5 rounded-xl transition cursor-pointer"
              >
                <ChevronRight className="w-5 h-5 stroke-[2.5]" />
                <span>الخطوة السابقة</span>
              </button>

              <span className="text-sm font-black text-slate-500 bg-white px-5 py-2.5 rounded-xl">
                الخطوة <strong className="text-[#00aaff] text-base">{currentStep}</strong> من {totalSteps}
              </span>
            </div>
          )}

          {/* محتوى النوافذ الواسعة المدمجة */}
          <main className="w-full bg-transparent p-2 sm:p-4">
            {isSubmitted ? (
              <div className="text-center py-16 space-y-6 animate-in fade-in duration-300">
                <div className="w-24 h-24 bg-emerald-500 text-white rounded-3xl flex items-center justify-center mx-auto shadow-xl shadow-emerald-500/20">
                  <CheckCircle2 className="w-14 h-14 stroke-2" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-3xl sm:text-4xl font-black text-slate-900">تم نشر إعلانك بنجاح!</h2>
                  <p className="text-base font-bold text-slate-500 max-w-md mx-auto leading-relaxed">
                    أصبح إعلانك متاحاً الآن في سوق المستعمل ليراه المشترون والمهتمون مباشرة.
                  </p>
                </div>
                <div className="pt-4 flex justify-center gap-4">
                  <button
                    onClick={() => router.push("/")}
                    className="bg-[#00aaff] hover:bg-[#0095e0] text-white px-10 py-4 rounded-2xl font-black text-base transition cursor-pointer active:scale-95"
                  >
                    العودة للرئيسية وتصفح الإعلانات
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* الخطوة 0: اختيار القسم الرئيسي */}
                {currentStep === 0 && (
                  <div className="space-y-10 animate-in fade-in duration-200">
                    <div className="text-center space-y-2">
                      <h1 className="text-3xl sm:text-4xl font-black text-slate-900">ما الذي ترغب في بيعه اليوم؟</h1>
                      <p className="text-base font-bold text-slate-400">اختر القسم المناسب لتخصيص المواصفات بدقة وسهولة</p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                      {mainCategories.map((cat) => {
                        const Icon = cat.icon;
                        return (
                          <button
                            key={cat.id}
                            onClick={() => {
                              updateField("category", cat.title);
                              nextStep();
                            }}
                            className="flex flex-col items-center justify-center p-6 rounded-3xl bg-white hover:bg-slate-50 transition-all duration-200 cursor-pointer group hover:-translate-y-1 active:scale-95"
                          >
                            <div className={`p-5 rounded-2xl bg-gradient-to-tr ${cat.gradient} text-white shadow-sm group-hover:scale-105 transition mb-4`}>
                              <Icon className="w-8 h-8 stroke-[2.3]" />
                            </div>
                            <span className="text-base font-black text-slate-900">{cat.title}</span>
                            <span className="text-xs font-bold text-slate-400 mt-1">{cat.desc}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* مسار السيارات والمركبات */}
                {isCarCategory && (
                  <>
                    {/* الخطوة 1: الماركة */}
                    {currentStep === 1 && (
                      <div className="space-y-8 animate-in fade-in duration-200">
                        <div className="text-center space-y-2">
                          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">اختر ماركة السيارة</h2>
                          <p className="text-sm font-bold text-slate-400">ابحث باسم الماركة بالعربية أو الإنجليزية</p>
                        </div>

                        <div className="relative max-w-2xl mx-auto">
                          <input
                            type="text"
                            value={brandSearch}
                            onChange={(e) => setBrandSearch(e.target.value)}
                            placeholder="ابحث عن ماركة سيارة (مثلاً: تويوتا، كيا، هيونداي، BMW)..."
                            className="w-full bg-white rounded-2xl p-4.5 pr-12 text-base font-bold text-slate-900 outline-none focus:ring-2 focus:ring-[#00aaff]/30"
                          />
                          <Search className="w-6 h-6 text-slate-400 absolute right-4 top-1/2 -translate-y-1/2" />
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4 max-h-[60vh] overflow-y-auto p-1">
                          {filteredBrands.map((brand: CarBrandItem) => (
                            <button
                              key={brand.id}
                              onClick={() => {
                                updateField("brandKey", brand.id);
                                updateField("brand", `${brand.nameAr} - ${brand.nameEn}`);
                                setBrandSearch("");
                                nextStep();
                              }}
                              className={`p-5 rounded-2xl flex flex-col items-center justify-center gap-3 transition cursor-pointer active:scale-95 ${
                                formData.brandKey === brand.id
                                  ? "bg-blue-50 text-[#00aaff] ring-2 ring-[#00aaff]"
                                  : "bg-white hover:bg-slate-50 text-slate-800"
                              }`}
                            >
                              <div className="w-12 h-12 flex items-center justify-center">
                                {brand.logo && brand.logo.trim() !== "" ? (
                                  <img src={brand.logo} alt={brand.nameEn} className="max-w-full max-h-full object-contain" />
                                ) : (
                                  <CarFront className="w-8 h-8 text-slate-400" />
                                )}
                              </div>
                              <span className="font-black text-sm block leading-tight">{brand.nameAr}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* الخطوة 2: الموديل */}
                    {currentStep === 2 && (
                      <div className="space-y-8 animate-in fade-in duration-200">
                        <div className="text-center space-y-2">
                          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">الموديل والطراز</h2>
                          <p className="text-sm font-bold text-slate-400">موديلات سيارات {formData.brand}</p>
                        </div>

                        <div className="relative max-w-2xl mx-auto">
                          <input
                            type="text"
                            value={modelSearch}
                            onChange={(e) => setModelSearch(e.target.value)}
                            placeholder="ابحث عن الموديل (مثلاً: كورولا، سبورتاج، سوناتا)..."
                            className="w-full bg-white rounded-2xl p-4.5 pr-12 text-base font-bold text-slate-900 outline-none focus:ring-2 focus:ring-[#00aaff]/30"
                          />
                          <Search className="w-6 h-6 text-slate-400 absolute right-4 top-1/2 -translate-y-1/2" />
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-h-[60vh] overflow-y-auto p-1">
                          {filteredModels.map((modelItem: CarModelItem) => (
                            <button
                              key={modelItem.en}
                              onClick={() => {
                                updateField("modelKey", modelItem.en);
                                updateField("model", `${modelItem.ar} (${modelItem.en})`);
                                setModelSearch("");
                                nextStep();
                              }}
                              className={`p-5 rounded-2xl text-center transition cursor-pointer active:scale-95 ${
                                formData.model.includes(modelItem.en)
                                  ? "bg-[#00aaff] text-white"
                                  : "bg-white text-slate-800 hover:bg-slate-50"
                              }`}
                            >
                              <span className="font-black text-base block">{modelItem.ar}</span>
                              <span className={`text-xs block mt-1 ${formData.model.includes(modelItem.en) ? "text-blue-100" : "text-slate-400 font-bold"}`}>
                                {modelItem.en}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* الخطوة 3: سنة الصنع */}
                    {currentStep === 3 && (
                      <div className="space-y-8 animate-in fade-in duration-200">
                        <div className="text-center space-y-2">
                          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">سنة وتاريخ الصنع</h2>
                          <p className="text-sm font-bold text-slate-400">حدد سنة إصدار المركبة ({formData.brand} - {formData.model})</p>
                        </div>

                        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 gap-3.5 max-h-[60vh] overflow-y-auto p-1">
                          {yearsList.map((yr: string) => (
                            <button
                              key={yr}
                              onClick={() => {
                                updateField("year", yr);
                                nextStep();
                              }}
                              className={`p-4 rounded-2xl text-center font-black text-base transition cursor-pointer active:scale-95 ${
                                formData.year === yr
                                  ? "bg-[#00aaff] text-white"
                                  : "bg-white text-slate-800 hover:bg-slate-50"
                              }`}
                            >
                              {yr}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* الخطوة 4: المعلومات الأساسية */}
                    {currentStep === 4 && (
                      <div className="space-y-8 animate-in fade-in duration-200">
                        <div className="text-center space-y-2">
                          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">المعلومات الأساسية للمركبة</h2>
                          <p className="text-sm font-bold text-slate-400">أدخل تفاصيل العنوان والسعر والمسافة المقطوعة</p>
                        </div>

                        <div className="space-y-6 max-w-2xl mx-auto">
                          <div className="space-y-2">
                            <label className="block text-sm font-black text-slate-700">عنوان الإعلان المميز</label>
                            <input
                              type="text"
                              value={formData.title}
                              onChange={(e) => updateField("title", e.target.value)}
                              placeholder="مثال: تويوتا كورولا بحالة الوكالة موديل 2024..."
                              className="w-full bg-white rounded-2xl p-4.5 text-base font-bold text-slate-900 outline-none focus:ring-2 focus:ring-[#00aaff]/30 placeholder:text-slate-400"
                            />
                          </div>

                          <div className="space-y-2">
                            <div className="flex justify-between items-center">
                              <label className="block text-sm font-black text-slate-700">السعر المطلوب والعملة</label>
                              <button
                                type="button"
                                onClick={() => updateField("isPriceOnContact", !formData.isPriceOnContact)}
                                className={`px-4 py-1.5 rounded-xl text-xs font-black flex items-center gap-2 transition cursor-pointer ${
                                  formData.isPriceOnContact ? "bg-slate-900 text-white" : "bg-slate-200/70 text-slate-700"
                                }`}
                              >
                                <span className={`w-4 h-4 rounded flex items-center justify-center ${formData.isPriceOnContact ? "bg-[#00aaff] text-white" : "bg-white"}`}>
                                  {formData.isPriceOnContact && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                                </span>
                                <span>السعر عند الاتصال</span>
                              </button>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3">
                              <div className="relative flex-1">
                                <input
                                  type="text"
                                  disabled={formData.isPriceOnContact}
                                  value={formData.isPriceOnContact ? "" : formData.price}
                                  onChange={(e) => updateField("price", e.target.value)}
                                  placeholder={formData.isPriceOnContact ? "تم تفعيل خيار السعر عند الاتصال" : "أدخل المبلغ..."}
                                  className="w-full bg-white disabled:bg-slate-100 rounded-2xl p-4.5 pr-12 text-base font-bold text-slate-900 outline-none focus:ring-2 focus:ring-[#00aaff]/30"
                                />
                                <Coins className="w-5 h-5 text-slate-400 absolute right-4 top-1/2 -translate-y-1/2" />
                              </div>

                              <div className="flex gap-2 sm:w-56">
                                <button
                                  type="button"
                                  onClick={() => updateField("currency", "USD")}
                                  className={`flex-1 p-4 rounded-2xl font-black text-sm transition cursor-pointer ${
                                    formData.currency === "USD" ? "bg-emerald-600 text-white" : "bg-white text-slate-700 hover:bg-slate-50"
                                  }`}
                                >
                                  دولار ($)
                                </button>
                                <button
                                  type="button"
                                  onClick={() => updateField("currency", "SYP")}
                                  className={`flex-1 p-4 rounded-2xl font-black text-sm transition cursor-pointer ${
                                    formData.currency === "SYP" ? "bg-emerald-600 text-white" : "bg-white text-slate-700 hover:bg-slate-50"
                                  }`}
                                >
                                  ل.س
                                </button>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <div className="flex justify-between items-center">
                              <label className="block text-sm font-black text-slate-700">المسافة المقطوعة (كم)</label>
                              <button
                                type="button"
                                onClick={() => {
                                  const nextVal = !formData.isZeroMileage;
                                  updateField("isZeroMileage", nextVal);
                                  if (nextVal) updateField("mileage", "0");
                                }}
                                className={`px-4 py-1.5 rounded-xl text-xs font-black flex items-center gap-2 transition cursor-pointer ${
                                  formData.isZeroMileage ? "bg-slate-900 text-white" : "bg-slate-200/70 text-slate-700"
                                }`}
                              >
                                <span className={`w-4 h-4 rounded flex items-center justify-center ${formData.isZeroMileage ? "bg-[#00aaff] text-white" : "bg-white"}`}>
                                  {formData.isZeroMileage && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                                </span>
                                <span>صفر جديدة تماماً</span>
                              </button>
                            </div>
                            <input
                              type="text"
                              disabled={formData.isZeroMileage}
                              value={formData.isZeroMileage ? "0 كم (جديدة)" : formData.mileage}
                              onChange={(e) => updateField("mileage", e.target.value)}
                              placeholder="أدخل المسافة المقطوعة..."
                              className="w-full bg-white disabled:bg-slate-100 rounded-2xl p-4.5 text-base font-bold text-slate-900 outline-none focus:ring-2 focus:ring-[#00aaff]/30"
                            />
                          </div>

                          <div className="space-y-2">
                            <div className="flex justify-between items-center">
                              <label className="block text-sm font-black text-slate-700">رقم الهيكل (VIN)</label>
                              <button
                                type="button"
                                onClick={() => updateField("isVinOnContact", !formData.isVinOnContact)}
                                className={`px-4 py-1.5 rounded-xl text-xs font-black flex items-center gap-2 transition cursor-pointer ${
                                  formData.isVinOnContact ? "bg-slate-900 text-white" : "bg-slate-200/70 text-slate-700"
                                }`}
                              >
                                <span className={`w-4 h-4 rounded flex items-center justify-center ${formData.isVinOnContact ? "bg-[#00aaff] text-white" : "bg-white"}`}>
                                  {formData.isVinOnContact && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                                </span>
                                <span>متاح عند التواصل</span>
                              </button>
                            </div>
                            <input
                              type="text"
                              disabled={formData.isVinOnContact}
                              value={formData.isVinOnContact ? "" : formData.vinNumber}
                              onChange={(e) => updateField("vinNumber", e.target.value)}
                              placeholder={formData.isVinOnContact ? "رقم VIN متاح عند التواصل المباشر" : "أدخل رقم الهيكل VIN..."}
                              className="w-full bg-white disabled:bg-slate-100 rounded-2xl p-4.5 text-base font-bold text-slate-900 outline-none focus:ring-2 focus:ring-[#00aaff]/30"
                            />
                          </div>

                          <button
                            disabled={!formData.title.trim() || (!formData.price.trim() && !formData.isPriceOnContact)}
                            onClick={nextStep}
                            className="w-full bg-[#00aaff] hover:bg-[#0095e0] disabled:bg-slate-300 text-white p-4.5 rounded-2xl font-black text-base transition cursor-pointer active:scale-98 mt-4"
                          >
                            متابعة إلى تحديد المنطقة وبيانات الاتصال
                          </button>
                        </div>
                      </div>
                    )}

                    {/* الخطوة 5: تحديد المنطقة ورقم الاتصال */}
                    {currentStep === 5 && (
                      <div className="space-y-8 animate-in fade-in duration-200">
                        <div className="text-center space-y-2">
                          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">تحديد المنطقة والتواصل</h2>
                          <p className="text-sm font-bold text-slate-400">حدد موقع المركبة وبيانات التواصل المباشر</p>
                        </div>

                        <div className="space-y-6 max-w-2xl mx-auto">
                          <div className="space-y-2">
                            <label className="block text-sm font-black text-slate-700">المحافظة أو المدينة</label>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-56 overflow-y-auto p-1">
                              {syrianCities.map((city: string) => {
                                const isSelected = formData.city === city;
                                return (
                                  <button
                                    key={city}
                                    type="button"
                                    onClick={() => updateField("city", city)}
                                    className={`p-3.5 rounded-2xl font-black text-sm transition cursor-pointer flex items-center justify-center gap-2 ${
                                      isSelected
                                        ? "bg-emerald-600 text-white"
                                        : "bg-white text-slate-800 hover:bg-slate-50"
                                    }`}
                                  >
                                    {isSelected && <Check className="w-4 h-4 stroke-[3]" />}
                                    <span>{city}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <label className="block text-sm font-black text-slate-700">رقم الاتصال</label>
                              <input
                                type="text"
                                value={formData.contactPhone}
                                onChange={(e) => updateField("contactPhone", e.target.value)}
                                placeholder="09xxxxxxxx"
                                className="w-full bg-white rounded-2xl p-4 text-base font-bold text-slate-900 outline-none focus:ring-2 focus:ring-[#00aaff]/30"
                              />
                            </div>
                            <div className="space-y-2">
                              <label className="block text-sm font-black text-slate-700">رقم الواتساب</label>
                              <input
                                type="text"
                                value={formData.contactWhatsapp}
                                onChange={(e) => updateField("contactWhatsapp", e.target.value)}
                                placeholder="09xxxxxxxx"
                                className="w-full bg-white rounded-2xl p-4 text-base font-bold text-slate-900 outline-none focus:ring-2 focus:ring-[#00aaff]/30"
                              />
                            </div>
                          </div>

                          <button
                            disabled={!formData.city}
                            onClick={nextStep}
                            className="w-full bg-[#00aaff] hover:bg-[#0095e0] text-white p-4.5 rounded-2xl font-black text-base transition cursor-pointer active:scale-98 mt-4"
                          >
                            متابعة إلى المعلومات العامة للمركبة
                          </button>
                        </div>
                      </div>
                    )}

                    {/* الخطوة 6: المعلومات العامة مرتبة بنظام البطاقات المتباعدة وشرائح الاختيار بدون أي تحديد تلقائي */}
                    {currentStep === 6 && (
                      <div className="space-y-8 animate-in fade-in duration-200">
                        <div className="text-center space-y-2">
                          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">المعلومات العامة للمركبة</h2>
                          <p className="text-sm font-bold text-slate-400">انقر على الخيار المناسب في كل قسم (يتحول للأخضر مع علامة ✓)</p>
                        </div>

                        <div className="space-y-6 max-h-[65vh] overflow-y-auto p-1 pr-3">
                          {generalSpecsGroups.map((group) => {
                            const IconComponent = group.icon;
                            const currentValue = (formData as any)[group.field];

                            return (
                              <div key={group.field} className="bg-white rounded-3xl p-6 space-y-4">
                                <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#00aaff] flex items-center justify-center">
                                    <IconComponent className="w-5 h-5" />
                                  </div>
                                  <h3 className="text-base font-black text-slate-900">{group.title}</h3>
                                </div>

                                <div className="flex flex-wrap gap-2.5 pt-1">
                                  {group.options.map((opt) => {
                                    const isSelected = currentValue === opt;
                                    return (
                                      <button
                                        key={opt}
                                        type="button"
                                        onClick={() => updateField(group.field, opt)}
                                        className={`px-5 py-3.5 rounded-2xl text-sm font-bold transition flex items-center gap-2 cursor-pointer ${
                                          isSelected
                                            ? "bg-emerald-600 text-white shadow-sm scale-105"
                                            : "bg-slate-50 text-slate-700 hover:bg-slate-100"
                                        }`}
                                      >
                                        <span>{opt}</span>
                                        {isSelected && <Check className="w-4 h-4 stroke-[3]" />}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        <button
                          onClick={nextStep}
                          className="w-full bg-[#00aaff] hover:bg-[#0095e0] text-white p-4.5 rounded-2xl font-black text-base transition cursor-pointer active:scale-98"
                        >
                          متابعة إلى المواصفات والتجهيزات الإضافية
                        </button>
                      </div>
                    )}

                    {/* الخطوة 7: التجهيزات والمواصفات الإضافية */}
                    {currentStep === 7 && (
                      <div className="space-y-8 animate-in fade-in duration-200">
                        <div className="text-center space-y-2">
                          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">المواصفات والتجهيزات الإضافية</h2>
                          <p className="text-sm font-bold text-slate-400">انقر لإضافة ميزات الأمان والراحة والتقنية</p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
                          {[
                            { id: "safety", title: "مواصفات الأمان للمركبة", count: formData.safetySpecs.length },
                            { id: "comfort", title: "مواصفات الراحة بالمركبة", count: formData.comfortSpecs.length },
                            { id: "tech", title: "المواصفات التقنية للمركبة", count: formData.techSpecs.length },
                            { id: "exterior", title: "المواصفات الخارجية للمركبة", count: formData.exteriorSpecs.length },
                          ].map((spec) => (
                            <button
                              key={spec.id}
                              type="button"
                              onClick={() => setActiveModal(spec.id as any)}
                              className="p-5 rounded-3xl bg-white hover:bg-slate-50 flex items-center justify-between transition cursor-pointer"
                            >
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-[#00aaff]">
                                  <LayoutGrid className="w-6 h-6" />
                                </div>
                                <div className="text-right">
                                  <span className="text-base font-black text-slate-900 block">{spec.title}</span>
                                  <span className="text-xs font-bold text-slate-400 mt-1">
                                    {spec.count > 0 ? `تم تحديد ${spec.count} ميزة` : "اضغط للإضافة"}
                                  </span>
                                </div>
                              </div>
                              <Plus className="w-5 h-5 text-slate-400" />
                            </button>
                          ))}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto pt-2">
                          <label
                            className={`flex items-center gap-3 p-4.5 rounded-2xl cursor-pointer transition ${
                              formData.isNegotiable ? "bg-emerald-50 text-emerald-800" : "bg-white text-slate-700"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={formData.isNegotiable}
                              onChange={(e) => updateField("isNegotiable", e.target.checked)}
                              className="w-5 h-5 rounded accent-emerald-600"
                            />
                            <span className="text-sm font-black">السعر قابل للتفاوض</span>
                          </label>

                          <label
                            className={`flex items-center gap-3 p-4.5 rounded-2xl cursor-pointer transition ${
                              formData.isExchangeable ? "bg-emerald-50 text-emerald-800" : "bg-white text-slate-700"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={formData.isExchangeable}
                              onChange={(e) => updateField("isExchangeable", e.target.checked)}
                              className="w-5 h-5 rounded accent-emerald-600"
                            />
                            <span className="text-sm font-black">أقبل بالبدل على مركبة أخرى</span>
                          </label>
                        </div>

                        <button
                          onClick={nextStep}
                          className="w-full bg-[#00aaff] hover:bg-[#0095e0] text-white p-4.5 rounded-2xl font-black text-base transition cursor-pointer active:scale-98"
                        >
                          متابعة إلى رفع الصور
                        </button>
                      </div>
                    )}

                    {/* الخطوة 8: رفع الصور */}
                    {currentStep === 8 && (
                      <div className="space-y-8 animate-in fade-in duration-200">
                        <div className="text-center space-y-2">
                          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">صور المركبة</h2>
                          <p className="text-sm font-bold text-slate-400">أضف صوراً واضحة للمركبة من الداخل والخارج</p>
                        </div>

                        <label className="rounded-3xl p-10 flex flex-col items-center justify-center cursor-pointer transition bg-white hover:bg-slate-50 group max-w-3xl mx-auto">
                          <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center text-[#00aaff] group-hover:scale-105 transition mb-3">
                            <Upload className="w-8 h-8 stroke-2" />
                          </div>
                          <span className="text-base font-black text-slate-800">اسحب الصور إلى هنا أو اضغط للاختيار</span>
                          <span className="text-xs font-bold text-slate-400 mt-1">{40 - formData.images.length} صورة متبقية</span>
                          <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="hidden" />
                        </label>

                        {formData.images.length > 0 && (
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
                            {formData.images.map((img, idx) => (
                              <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden group shadow-sm">
                                <img src={img} alt="car" className="w-full h-full object-cover" />
                                {idx === coverIndex && (
                                  <span className="absolute top-2 right-2 bg-[#00aaff] text-white text-xs font-black px-2.5 py-1 rounded-md flex items-center gap-1">
                                    <Star className="w-3.5 h-3.5 fill-white" />
                                    الرئيسية
                                  </span>
                                )}
                                <button
                                  type="button"
                                  onClick={() => removeImage(idx)}
                                  className="absolute top-2 left-2 p-1.5 bg-red-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition cursor-pointer"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}

                        <button
                          onClick={nextStep}
                          className="w-full bg-[#00aaff] hover:bg-[#0095e0] text-white p-4.5 rounded-2xl font-black text-base transition cursor-pointer active:scale-98"
                        >
                          معاينة الإعلان بالكامل
                        </button>
                      </div>
                    )}

                    {/* الخطوة 9: المعاينة والنشر */}
                    {currentStep === 9 && (
                      <div className="space-y-8 animate-in fade-in duration-200">
                        <div className="text-center space-y-2">
                          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">معاينة تفاصيل الإعلان</h2>
                          <p className="text-sm font-bold text-slate-400">راجع جميع البيانات المدخلة قبل تأكيد النشر</p>
                        </div>

                        <div className="bg-white rounded-3xl p-8 space-y-5 text-sm font-bold max-w-3xl mx-auto">
                          <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                            <span className="text-slate-400">المركبة:</span>
                            <span className="font-black text-slate-900 text-base">{formData.brand} - {formData.model}</span>
                          </div>

                          <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                            <span className="text-slate-400">سنة الصنع:</span>
                            <span className="text-slate-900">{formData.year}</span>
                          </div>

                          <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                            <span className="text-slate-400">السعر:</span>
                            <span className="font-black text-emerald-600 text-base">
                              {formData.isPriceOnContact ? "السعر عند الاتصال" : `${formData.price} ${formData.currency === "USD" ? "دولار ($)" : "ليرة سورية"}`}
                            </span>
                          </div>

                          <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                            <span className="text-slate-400">الموقع:</span>
                            <span className="text-slate-900">{formData.city}</span>
                          </div>

                          <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                            <span className="text-slate-400">المواصفات:</span>
                            <span className="text-slate-900">{formData.regionalSpec || "غير محدد"} • {formData.exteriorColor || "غير محدد"} • {formData.transmission || "غير محدد"}</span>
                          </div>
                        </div>

                        <button
                          onClick={() => setIsSubmitted(true)}
                          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white p-5 rounded-2xl font-black text-lg transition active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <Sparkle className="w-6 h-6 fill-white" />
                          <span>تأكيد ونشر الإعلان الآن</span>
                        </button>
                      </div>
                    )}
                  </>
                )}

                {/* الأقسام الأخرى */}
                {!isCarCategory && currentStep > 0 && (
                  <div className="space-y-8 animate-in fade-in duration-200">
                    <div className="space-y-5 max-w-2xl mx-auto">
                      <h3 className="text-xl font-black text-slate-900">تفاصيل إعلان {formData.category}</h3>
                      <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => updateField("title", e.target.value)}
                        placeholder="عنوان الإعلان..."
                        className="w-full bg-white rounded-2xl p-4.5 text-base font-bold outline-none"
                      />
                      <textarea
                        rows={4}
                        value={formData.description}
                        onChange={(e) => updateField("description", e.target.value)}
                        placeholder="تفاصيل ووصف الإعلان..."
                        className="w-full bg-white rounded-2xl p-4.5 text-base font-bold outline-none"
                      />
                      <input
                        type="text"
                        value={formData.price}
                        onChange={(e) => updateField("price", e.target.value)}
                        placeholder="السعر المطلوب..."
                        className="w-full bg-white rounded-2xl p-4.5 text-base font-bold outline-none"
                      />
                      <button
                        onClick={() => setIsSubmitted(true)}
                        className="w-full bg-[#00aaff] text-white p-4.5 rounded-2xl font-black text-base cursor-pointer"
                      >
                        نشر الإعلان
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>

      {/* 3. النوافذ المنبثقة لاختيار المواصفات الإضافية */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 p-0 sm:p-4 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-lg rounded-t-3xl sm:rounded-3xl p-6 space-y-5 max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 shrink-0">
              <h3 className="text-base font-black text-slate-900">
                {activeModal === "comfort" && "تحديد مواصفات الراحة"}
                {activeModal === "tech" && "تحديد المواصفات التقنية"}
                {activeModal === "exterior" && "تحديد المواصفات الخارجية"}
                {activeModal === "safety" && "تحديد مواصفات الأمان"}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-slate-200 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2.5 py-1">
              {(activeModal === "comfort" ? comfortSpecsOptions :
                activeModal === "tech" ? techSpecsOptions :
                activeModal === "exterior" ? exteriorSpecsOptions :
                safetySpecsOptions
              ).map((option) => {
                const fieldName = `${activeModal}Specs` as "comfortSpecs" | "techSpecs" | "exteriorSpecs" | "safetySpecs";
                const isChecked = (formData[fieldName] || []).includes(option);

                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => toggleArrayItem(fieldName, option)}
                    className={`w-full flex items-center justify-between p-4 rounded-2xl text-sm font-bold transition cursor-pointer ${
                      isChecked ? "bg-emerald-50 text-emerald-800" : "bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <span>{option}</span>
                    <div className={`w-5 h-5 rounded-lg flex items-center justify-center ${
                      isChecked ? "bg-emerald-600 text-white" : "border border-slate-300 bg-white"
                    }`}>
                      {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 shrink-0">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="w-full bg-[#00aaff] hover:bg-[#0095e0] text-white font-black py-4 rounded-2xl text-sm transition cursor-pointer"
              >
                حفظ وإغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}