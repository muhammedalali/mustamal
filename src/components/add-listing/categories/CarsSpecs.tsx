"use client";

import React, { useState } from "react";
import { 
  CheckCircle2, 
  Info, 
  Check, 
  Sparkles, 
  LayoutGrid, 
  X,
  Gauge,
  Zap,
  Sliders,
  Cpu,
  Globe2,
  Palette,
  Armchair,
  ShieldCheck,
  Radio,
  SlidersHorizontal,
  Sun,
  Shield
} from "lucide-react";
import { useListing, statusCycle, partStatusDetails, carBodyPartsList } from "@/context/ListingContext";

// الحقول والمواصفات الفنية مع الأيقونات الحديثة ودوائر الألوان
const carTechnicalSpecs = [
  {
    field: "transmission",
    title: "ناقل الحركة (الجير)",
    icon: Sliders,
    iconStyle: "bg-blue-50 text-blue-600 border-blue-200",
    options: [
      { label: "أوتوماتيك" },
      { label: "عادي (مانيوال)" },
      { label: "تيبترونيك" },
      { label: "CVT" },
    ],
  },
  {
    field: "fuelType",
    title: "نوع الوقود والطاقة",
    icon: Zap,
    iconStyle: "bg-amber-50 text-amber-600 border-amber-200",
    options: [
      { label: "بنزين", dotColor: "bg-emerald-500" },
      { label: "هايبرد (هجين)", dotColor: "bg-teal-500" },
      { label: "كهربائي بالكامل EV", dotColor: "bg-blue-500" },
      { label: "ديزل", dotColor: "bg-amber-500" },
      { label: "غاز طبيعي LPG", dotColor: "bg-purple-500" },
    ],
  },
  {
    field: "bodyType",
    title: "نوع الهيكل والشكل",
    icon: Gauge,
    iconStyle: "bg-indigo-50 text-indigo-600 border-indigo-200",
    options: [
      { label: "سيدان (صالون)" },
      { label: "SUV / دفع رباعي جيب" },
      { label: "كروس أوفر" },
      { label: "هاتشباك" },
      { label: "كوبيه رياضية" },
      { label: "بيك أب / شاحنة خفيفة" },
      { label: "فان عائلي / باص" },
    ],
  },
  {
    field: "engineSize",
    title: "سعة المحرك (CC)",
    icon: Cpu,
    iconStyle: "bg-rose-50 text-rose-600 border-rose-200",
    options: [
      { label: "1.2L - 1.4L (اقتصادي جداً)" },
      { label: "1.5L - 1.6L (قياسي دارج)" },
      { label: "1.8L - 2.0L (متوسط قوي)" },
      { label: "2.4L - 2.5L" },
      { label: "3.0L فأعلى (V6 / V8)" },
      { label: "محرك كهربائي بالكامل" },
    ],
  },
  {
    field: "regionalSpec",
    title: "المواصفات الإقليمية (الوارد)",
    icon: Globe2,
    iconStyle: "bg-teal-50 text-teal-600 border-teal-200",
    options: [
      { label: "مواصفات خليجية" },
      { label: "مواصفات أوروبية" },
      { label: "مواصفات كورية" },
      { label: "مواصفات أمريكية" },
      { label: "مواصفات يابانية" },
      { label: "مواصفات سورية (محلي)" },
    ],
  },
  {
    field: "carCondition",
    title: "الحالة العامة ونظافة المحرك",
    icon: ShieldCheck,
    iconStyle: "bg-emerald-50 text-emerald-600 border-emerald-200",
    options: [
      { label: "بحالة الوكالة (كالجديدة تماماً)" },
      { label: "ممتازة جداً بدون أي أعطال" },
      { label: "جيدة جداً جاهزة للاستخدام" },
      { label: "تحتاج صيانة خفيفة واستهلاكيات" },
      { label: "للقطع والتشليح" },
    ],
  },
  {
    field: "exteriorColor",
    title: "اللون الخارجي للهيكل",
    icon: Palette,
    iconStyle: "bg-purple-50 text-purple-600 border-purple-200",
    options: [
      { label: "أبيض لؤلؤي", colorCircle: "bg-slate-100 border border-slate-300" },
      { label: "أسود ملوكي", colorCircle: "bg-black" },
      { label: "فضي / سيلفر", colorCircle: "bg-slate-300" },
      { label: "رمادي / فيراني", colorCircle: "bg-slate-600" },
      { label: "كحلي / أزرق غامق", colorCircle: "bg-blue-900" },
      { label: "أحمر / نبيذي", colorCircle: "bg-rose-600" },
      { label: "بني / برونزي", colorCircle: "bg-amber-800" },
      { label: "شامبين / ذهبي", colorCircle: "bg-yellow-200 border border-yellow-400" },
    ],
  },
  {
    field: "interiorColor",
    title: "لون الفرش والداخلية",
    icon: Armchair,
    iconStyle: "bg-orange-50 text-orange-600 border-orange-200",
    options: [
      { label: "بيج فاتح", colorCircle: "bg-[#e8d8b8] border border-amber-300" },
      { label: "أسود جلد / قماش", colorCircle: "bg-neutral-900" },
      { label: "جملي / هافان تان", colorCircle: "bg-[#b26938]" },
      { label: "رمادي رصاصي", colorCircle: "bg-slate-400" },
      { label: "أحمر ماروني سبورت", colorCircle: "bg-red-800" },
    ],
  },
];

// التجهيزات الـ 4 مع الأيقونات الحديثة والمميزات
const carFeatureSections = [
  {
    id: "safety",
    title: "مواصفات الأمان والسلامة",
    desc: "ABS، وسائد هوائية، حساسات وكاميرات",
    icon: Shield,
    iconBg: "bg-rose-50 text-rose-600 border-rose-200",
    field: "safetyFeatures",
    options: [
      "نظام مانع انغلاق المكابح (ABS)",
      "نظام الثبات والتوازن الإلكتروني (ESP/ESC)",
      "وسائد هوائية أمامية وجانبية متعددة (Airbags)",
      "حساسات ركن أمامية وخلفية",
      "كاميرا خلفية عالية الدقة HD",
      "نظام كاميرات 360 درجة رؤية شاملة",
      "نظام مراقبة النقطة العمياء (Blind Spot)",
      "نظام تحذير الخروج عن المسار (Lane Assist)",
      "مثبت سرعة ذكي متكيف رادار (Adaptive Cruise)",
      "نظام مساعدة الفرامل في الطوارئ (BAS)",
      "نظام مراقبة ضغط الإطارات (TPMS)",
      "قفل مركزي ذكي مع إنذار ضد السرقة",
    ],
  },
  {
    id: "comfort",
    title: "مواصفات الراحة والرفاهية",
    desc: "فتحة سقف، جلد، تدفئة، بصمة",
    icon: Armchair,
    iconBg: "bg-amber-50 text-amber-600 border-amber-200",
    field: "comfortFeatures",
    options: [
      "فتحة سقف كهربائية عادية",
      "فتحة سقف بانوراما زجاجية كاملة",
      "مقاعد جلد طبيعي فاخر",
      "مقاعد كهربائية مع ذاكرة حفظ وضعيات (Memory Seats)",
      "تدفئة المقاعد الأمامية والخلفية",
      "تبريد وتهوية المقاعد",
      "مكيف ديجيتال أوتوماتيكي ثنائي المناطق",
      "فتحات تكييف خلفية للمقصورة",
      "نظام التشغيل والدخول الذكي بدون مفتاح (بصمة Keyless)",
      "تشغيل المحرك عن بعد بالريموت",
      "إضاءة محيطية داخلية متعددة الألوان (Ambient Lighting)",
      "زجاج عازل للحرارة والصوت مع تظليل",
      "ستائر جانبية وخلفية كهربائية",
      "صندوق أمتعة خلفي كهربائي (دبة ذكية بمستشعر قدم)",
    ],
  },
  {
    id: "tech",
    title: "التقنيات والشاشات والوسائط",
    desc: "شاشة لمس، Apple CarPlay، صوت، شاحن",
    icon: Radio,
    iconBg: "bg-indigo-50 text-indigo-600 border-indigo-200",
    field: "techFeatures",
    options: [
      "شاشة لمس وسائط مركزية كبيرة",
      "دعم نظام Apple CarPlay اللاسلكي",
      "دعم نظام Android Auto اللاسلكي",
      "لوحة عدادات رقمية ديجيتال بالكامل (Virtual Cockpit)",
      "نظام صوتي فائق الجودة وسماعات محيطية",
      "شاحن لاسلكي سريع للهواتف الذكية (Wireless Charger)",
      "نظام ملاحة وتحديد مواقع (GPS)",
      "بلوتوث ومنافذ شحن USB-C سريعة",
      "بروجكتر عرض معلومات على الزجاج الأمامي (HUD)",
      "أزرار تحكم كاملة من مقود السيارة",
      "أوامر صوتية ذكية (Voice Control)",
    ],
  },
  {
    id: "exterior",
    title: "المظهر الخارجي والإضافات",
    desc: "جنوط ألمنيوم، أنوار LED، كشافات ضباب",
    icon: Sun,
    iconBg: "bg-teal-50 text-teal-600 border-teal-200",
    field: "exteriorFeatures",
    options: [
      "أنوار أمامية وخلفية LED كاملة مع عدسات زينون",
      "أنوار نهارية LED نهارية (Daylight)",
      "كشافات ضباب أمامية وخلفية",
      "جنوط سبور ألمنيوم مقاس كبير",
      "مرايا جانبية كهربائية ذاتية الطي والتدفئة",
      "حساسات مطر للمساحات وتشغيل إضاءة تلقائي",
      "حزمة سبورت / كيت هوائي رياضي (Body Kit)",
      "حمالات أمتعة سقفية (Roof Rails)",
      "عادم رياضي كروم أصلي",
      "سبويلر خلفي رياضي (جناح خلفي)",
    ],
  },
];

export default function CarsSpecs() {
  const { currentStep, formData, updateField, triggerSuccessLaser, toggleBodyPartDirectly, setAllBodyOriginal, lastToggledPart, bodyStats } = useListing();
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const getSvgFillColor = (partId: string) => {
    const status = (formData.bodyDamageReport as any)?.[partId] || "original";
    return partStatusDetails[status]?.fill || "#cfd4dc";
  };

  const toggleFeature = (field: string, opt: string) => {
    const current = (formData as any)[field] || [];
    if (current.includes(opt)) {
      updateField(field, current.filter((x: string) => x !== opt));
    } else {
      updateField(field, [...current, opt]);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* 1. الخطوة 5: المواصفات الفنية والميكانيك */}
      {currentStep === 5 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <span className="text-xs font-bold text-slate-400 block">{formData.brand} - {formData.model} ({formData.year})</span>
              <h2 className="text-lg font-black text-slate-950 mt-0.5">المواصفات الفنية والميكانيك للمركبة</h2>
            </div>
            <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-2xl self-start sm:self-auto shadow-2xs">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span className="text-xs font-black text-emerald-800">مواصفات وتفاصيل دقيقة</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {carTechnicalSpecs.map((spec) => {
              const SpecIcon = spec.icon;
              const currentValue = (formData as any)[spec.field];

              return (
                <div key={spec.field} className="p-5 rounded-2xl border-2 bg-slate-50/70 border-slate-200 space-y-3 shadow-2xs">
                  <div className="flex items-center gap-2.5 pb-2 border-b border-slate-200">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center border shrink-0 ${spec.iconStyle}`}>
                      <SpecIcon className="w-4 h-4" />
                    </div>
                    <div className="overflow-hidden">
                      <h4 className="text-xs font-black text-slate-900 truncate">{spec.title}</h4>
                      <span className="text-[10px] font-bold text-slate-400 block truncate">
                        {currentValue ? `المحدد: ${currentValue}` : "لم يتم التحديد"}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {spec.options.map((opt: any) => {
                      const isSelected = currentValue === opt.label;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => { updateField(spec.field, opt.label); triggerSuccessLaser(); }}
                          className={`px-3 py-2 rounded-xl text-xs font-black transition flex items-center gap-1.5 cursor-pointer border active:scale-95 ${
                            isSelected
                              ? "bg-emerald-600 text-white border-emerald-500 shadow-md ring-2 ring-emerald-400/25"
                              : "bg-white text-slate-800 border-slate-200 hover:bg-slate-100 hover:border-slate-300"
                          }`}
                        >
                          {opt.colorCircle && <span className={`w-3.5 h-3.5 rounded-full shrink-0 ${opt.colorCircle}`} />}
                          {opt.dotColor && !isSelected && <span className={`w-2 h-2 rounded-full shrink-0 ${opt.dotColor}`} />}
                          <span>{opt.label}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 stroke-[3] text-white" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. الخطوة 6: فحص الهيكل والبويا الهندسي (Ekspertiz) */}
      {currentStep === 6 && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-7 border-2 border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-slate-400 block">فحص البويا وتغيير القطع:</span>
              <h2 className="text-lg font-black text-slate-950 mt-0.5">مخطط حالة هيكل المركبة (Ekspertiz)</h2>
              <p className="text-xs font-bold text-emerald-700 mt-1 flex items-center gap-1">
                <Info className="w-3.5 h-3.5" />
                <span>اضغط مباشرة على أي قطعة لتغيير حالتها ولونها فوراً (أصلي ➔ بويا ➔ مبدل ➔ موضعي)</span>
              </p>
            </div>

            <button
              type="button"
              onClick={setAllBodyOriginal}
              className="inline-flex items-center gap-1.5 text-xs font-black text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 px-4 py-2.5 rounded-2xl transition cursor-pointer shadow-xs active:scale-95"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>إعادة كل القطع أصلي وكالة</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 border-2 border-slate-200 shadow-sm space-y-5 flex flex-col items-center">
              <div className="w-full flex flex-wrap items-center justify-center gap-2 sm:gap-4 p-3 bg-slate-50 rounded-2xl border border-slate-200 text-xs font-black">
                {statusCycle.map((k) => (
                  <div key={k} className="flex items-center gap-1.5">
                    <span className={`w-3.5 h-3.5 rounded-md shadow-xs ${partStatusDetails[k].dot}`} />
                    <span className="text-slate-800">{partStatusDetails[k].label}</span>
                  </div>
                ))}
              </div>

              {/* الرسم الهندسي التفاعلي */}
              <div className="relative w-full max-w-[370px] aspect-[1/1.2] flex items-center justify-center p-3 bg-white rounded-3xl border border-slate-200 shadow-xs">
                <svg viewBox="0 0 400 480" className="w-full h-full select-none">
                  <g onClick={() => toggleBodyPartDirectly("front_bumper")} className="cursor-pointer">
                    <rect x="145" y="16" width="24" height="14" rx="4" fill={getSvgFillColor("front_bumper")} opacity="0.6" stroke="#ffffff" strokeWidth="2" />
                    <rect x="231" y="16" width="24" height="14" rx="4" fill={getSvgFillColor("front_bumper")} opacity="0.6" stroke="#ffffff" strokeWidth="2" />
                    <rect x="135" y="28" width="130" height="26" rx="7" fill={getSvgFillColor("front_bumper")} stroke="#ffffff" strokeWidth="2.5" />
                    <ellipse cx="158" cy="41" rx="12" ry="5" fill="#ffffff" />
                    <ellipse cx="242" cy="41" rx="12" ry="5" fill="#ffffff" />
                  </g>

                  <g pointerEvents="none">
                    <circle cx="55" cy="120" r="26" fill="#f1f5f9" stroke="#ffffff" strokeWidth="3" /><circle cx="55" cy="120" r="18" fill="#e2e8f0" />
                    <circle cx="345" cy="120" r="26" fill="#f1f5f9" stroke="#ffffff" strokeWidth="3" /><circle cx="345" cy="120" r="18" fill="#e2e8f0" />
                    <circle cx="55" cy="365" r="26" fill="#f1f5f9" stroke="#ffffff" strokeWidth="3" /><circle cx="55" cy="365" r="18" fill="#e2e8f0" />
                    <circle cx="345" cy="365" r="26" fill="#f1f5f9" stroke="#ffffff" strokeWidth="3" /><circle cx="345" cy="365" r="18" fill="#e2e8f0" />
                  </g>

                  <g onClick={() => toggleBodyPartDirectly("hood")} className="cursor-pointer">
                    <path d="M 136 68 C 158 60, 242 60, 264 68 C 270 105, 272 150, 272 150 C 230 140, 170 140, 128 150 C 128 150, 130 105, 136 68 Z" fill={getSvgFillColor("hood")} stroke="#ffffff" strokeWidth="3" />
                  </g>

                  <g onClick={() => toggleBodyPartDirectly("fender_fl")} className="cursor-pointer">
                    <path d="M 58 65 L 88 72 L 85 158 L 54 158 L 54 78 Q 55 68 58 65 Z" fill={getSvgFillColor("fender_fl")} stroke="#ffffff" strokeWidth="2.5" />
                  </g>

                  <g onClick={() => toggleBodyPartDirectly("fender_fr")} className="cursor-pointer">
                    <path d="M 342 65 L 312 72 L 315 158 L 346 158 L 346 78 Q 345 68 342 65 Z" fill={getSvgFillColor("fender_fr")} stroke="#ffffff" strokeWidth="2.5" />
                  </g>

                  <g onClick={() => toggleBodyPartDirectly("door_fl")} className="cursor-pointer">
                    <path d="M 52 165 L 85 165 L 85 260 L 52 260 Z" fill={getSvgFillColor("door_fl")} stroke="#ffffff" strokeWidth="2.5" />
                    <path d="M 87 165 C 118 235, 125 260, 138 260 L 87 260 Z" fill="#f8fafc" stroke="#cfd4dc" strokeWidth="3" />
                  </g>

                  <g onClick={() => toggleBodyPartDirectly("roof")} className="cursor-pointer">
                    <path d="M 128 154 C 170 144, 230 144, 272 154 C 266 195, 260 250, 260 260 L 140 260 C 140 250, 134 195, 128 154 Z" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2.5" />
                    <rect x="150" y="265" width="100" height="55" rx="5" fill={getSvgFillColor("roof")} stroke="#ffffff" strokeWidth="3" />
                  </g>

                  <g onClick={() => toggleBodyPartDirectly("door_fr")} className="cursor-pointer">
                    <path d="M 348 165 L 315 165 L 315 260 L 348 260 Z" fill={getSvgFillColor("door_fr")} stroke="#ffffff" strokeWidth="2.5" />
                    <path d="M 313 165 C 282 235, 275 260, 262 260 L 313 260 Z" fill="#f8fafc" stroke="#cfd4dc" strokeWidth="3" />
                  </g>

                  <g onClick={() => toggleBodyPartDirectly("door_rl")} className="cursor-pointer">
                    <path d="M 52 268 L 85 268 L 85 350 L 52 350 Z" fill={getSvgFillColor("door_rl")} stroke="#ffffff" strokeWidth="2.5" />
                    <path d="M 87 268 C 122 268, 135 268, 138 325 L 87 325 Z" fill="#f8fafc" stroke="#cfd4dc" strokeWidth="3" />
                  </g>

                  <g onClick={() => toggleBodyPartDirectly("door_rr")} className="cursor-pointer">
                    <path d="M 348 268 L 315 268 L 315 350 L 348 350 Z" fill={getSvgFillColor("door_rr")} stroke="#ffffff" strokeWidth="2.5" />
                    <path d="M 313 268 C 278 268, 265 268, 262 325 L 313 325 Z" fill="#f8fafc" stroke="#cfd4dc" strokeWidth="3" />
                  </g>

                  <g onClick={() => toggleBodyPartDirectly("trunk")} className="cursor-pointer">
                    <path d="M 148 325 C 172 318, 228 318, 252 325 C 258 375, 262 398, 262 398 L 138 398 C 138 398, 142 375, 148 325 Z" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2.5" />
                    <path d="M 136 405 C 168 414, 232 414, 264 405 C 264 418, 258 436, 252 436 C 224 440, 176 440, 148 436 C 142 436, 136 418, 136 405 Z" fill={getSvgFillColor("trunk")} stroke="#ffffff" strokeWidth="3" />
                  </g>

                  <g onClick={() => toggleBodyPartDirectly("fender_rl")} className="cursor-pointer">
                    <path d="M 52 358 L 85 358 L 87 425 Q 82 435 68 430 L 52 430 Z" fill={getSvgFillColor("fender_rl")} stroke="#ffffff" strokeWidth="2.5" />
                  </g>

                  <g onClick={() => toggleBodyPartDirectly("fender_rr")} className="cursor-pointer">
                    <path d="M 348 358 L 315 358 L 313 425 Q 318 435 332 430 L 348 430 Z" fill={getSvgFillColor("fender_rr")} stroke="#ffffff" strokeWidth="2.5" />
                  </g>

                  <g onClick={() => toggleBodyPartDirectly("rear_bumper")} className="cursor-pointer">
                    <rect x="140" y="445" width="120" height="24" rx="6" fill={getSvgFillColor("rear_bumper")} stroke="#ffffff" strokeWidth="2.5" />
                    <ellipse cx="162" cy="457" rx="10" ry="4" fill="#ffffff" />
                    <ellipse cx="238" cy="457" rx="10" ry="4" fill="#ffffff" />
                  </g>
                </svg>
              </div>

              {lastToggledPart && (
                <div className="w-full text-center p-2.5 rounded-xl bg-slate-100 border border-slate-200 text-xs font-bold">
                  تم تعديل <span className="font-black text-slate-900">({carBodyPartsList.find((p) => p.id === lastToggledPart)?.name})</span> إلى: <span className="font-black text-emerald-700">{partStatusDetails[(formData.bodyDamageReport as any)?.[lastToggledPart]]?.label}</span>
                </div>
              )}
            </div>

            <div className="lg:col-span-5 bg-white rounded-3xl p-6 border-2 border-slate-200 shadow-sm space-y-5 flex flex-col justify-between">
              <div className="space-y-3">
                <h3 className="text-base font-black text-slate-900">ملخص المركبة</h3>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs font-bold flex justify-between">
                  <span className="text-slate-400">السيارة:</span>
                  <span className="text-slate-900 font-black">{formData.brand} - {formData.model} ({formData.year})</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 space-y-2.5">
                <span className="text-xs font-black text-slate-800 block">إحصائيات فحص البويا والقطع:</span>
                <div className="grid grid-cols-2 gap-2 text-center text-xs font-black">
                  <div className="p-2.5 rounded-xl bg-slate-100 text-slate-800 border border-slate-300">{bodyStats.original} قطع أصلية</div>
                  <div className="p-2.5 rounded-xl bg-orange-50 text-orange-800 border border-orange-200">{bodyStats.painted} قطع بويا</div>
                  <div className="p-2.5 rounded-xl bg-rose-50 text-rose-800 border border-rose-200">{bodyStats.replaced} قطع تبديل</div>
                  <div className="p-2.5 rounded-xl bg-amber-50 text-amber-800 border border-amber-200">{bodyStats.local} قطع موضعي</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. الخطوة 7: تجهيزات ومميزات المركبة الـ 4 */}
      {currentStep === 7 && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-7 border-2 border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold text-slate-400 block">{formData.brand} - {formData.model}</span>
              <h2 className="text-lg font-black text-slate-950 mt-0.5">تجهيزات ومميزات المركبة الإضافية</h2>
              <p className="text-xs font-bold text-slate-400 mt-1">اضغط على أي فئة لاختيار المواصفات والميزات المتوفرة في سيارتك</p>
            </div>
            <div className="flex items-center gap-2 bg-blue-50 border border-blue-200 px-4 py-2 rounded-2xl self-start sm:self-auto shadow-2xs">
              <Sparkles className="w-4 h-4 text-[#00aaff]" />
              <span className="text-xs font-black text-blue-800">4 فئات تجهيز كاملة</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {carFeatureSections.map((sec) => {
              const SecIcon = sec.icon;
              const selectedCount = ((formData as any)[sec.field] || []).length;

              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setActiveModal(sec.id)}
                  className={`p-6 rounded-3xl border-2 text-center transition-all cursor-pointer flex flex-col items-center justify-between gap-4 group active:scale-95 ${
                    selectedCount > 0
                      ? "bg-emerald-50/60 border-emerald-500 shadow-md ring-4 ring-emerald-400/20"
                      : "bg-white border-slate-200 hover:border-[#00aaff] shadow-xs hover:bg-slate-50"
                  }`}
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border shadow-xs transition-transform group-hover:scale-110 ${sec.iconBg}`}>
                    <SecIcon className="w-7 h-7 stroke-[2.2]" />
                  </div>

                  <div className="space-y-1">
                    <span className="text-sm font-black text-slate-900 block">{sec.title}</span>
                    <span className="text-[11px] font-bold text-slate-400 block leading-tight">{sec.desc}</span>
                  </div>

                  <div className={`w-full py-2 px-3 rounded-xl text-xs font-black border transition ${
                    selectedCount > 0
                      ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                      : "bg-slate-100 text-slate-600 border-slate-200 group-hover:bg-blue-50 group-hover:text-[#00aaff]"
                  }`}>
                    {selectedCount > 0 ? `تم تحديد (${selectedCount}) ميزات` : "اضغط للاختيار +"}
                  </div>
                </button>
              );
            })}
          </div>

          {/* نافذة الاختيار المنبثقة الفاخرة */}
          {activeModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
              <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl p-6 sm:p-7 border-2 border-slate-200 space-y-5 animate-in zoom-in-95 duration-200">
                <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                  <div>
                    <h3 className="text-base font-black text-slate-900">{carFeatureSections.find((s) => s.id === activeModal)?.title}</h3>
                    <p className="text-xs font-bold text-slate-400 mt-0.5">حدد الميزات المتوفرة في سيارتك</p>
                  </div>
                  <button onClick={() => setActiveModal(null)} className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                  {carFeatureSections.find((s) => s.id === activeModal)?.options.map((opt) => {
                    const field = carFeatureSections.find((s) => s.id === activeModal)!.field;
                    const isChecked = ((formData as any)[field] || []).includes(opt);

                    return (
                      <div
                        key={opt}
                        onClick={() => toggleFeature(field, opt)}
                        className={`flex items-center justify-between p-3.5 rounded-2xl border-2 transition cursor-pointer active:scale-98 ${
                          isChecked
                            ? "bg-emerald-50 border-emerald-500 text-emerald-950 shadow-xs"
                            : "bg-slate-50/70 border-slate-200 hover:bg-slate-100 text-slate-800"
                        }`}
                      >
                        <span className="text-xs font-black">{opt}</span>
                        <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition ${
                          isChecked ? "bg-emerald-600 text-white border-emerald-600 shadow-xs" : "border-slate-300 bg-white"
                        }`}>
                          {isChecked && <Check className="w-4 h-4 stroke-[3]" />}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => { setActiveModal(null); triggerSuccessLaser(); }}
                  className="w-full bg-[#00aaff] hover:bg-[#0095e0] text-white py-3.5 rounded-2xl font-black text-sm shadow-md transition cursor-pointer active:scale-98"
                >
                  حفظ التحديد والمتابعة
                </button>
              </div>
            </div>
          )}
        </div>
      )}

    </div>
  );
}