"use client";

import React, { useState, useEffect } from "react";
import { 
  Check, 
  Sparkles, 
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
  Sun, 
  Shield,
  ChevronLeft,
  CarFront,
  SlidersHorizontal,
  Layers
} from "lucide-react";
import { useListing } from "@/context/ListingContext";
import CarBodyDiagram from "@/components/add-listing/CarBodyDiagram";

const carTechnicalSpecs = [
  { field: "transmission", title: "ناقل الحركة (الجير)", desc: "أوتوماتيك، مانيوال، CVT، تيبترونيك، آخر", icon: Sliders, iconStyle: "bg-blue-100 text-blue-700 border-blue-300", options: [{ label: "أوتوماتيك" }, { label: "عادي (مانيوال)" }, { label: "تيبترونيك" }, { label: "CVT" }, { label: "آخر / غير ذلك" }] },
  { field: "fuelType", title: "نوع الوقود والطاقة", desc: "بنزين، هايبرد، كهرباء، ديزل، غاز، آخر", icon: Zap, iconStyle: "bg-amber-100 text-amber-700 border-amber-300", options: [{ label: "بنزين", dotColor: "bg-emerald-500" }, { label: "هايبرد (هجين)", dotColor: "bg-teal-500" }, { label: "كهربائي بالكامل EV", dotColor: "bg-blue-500" }, { label: "ديزل", dotColor: "bg-amber-500" }, { label: "غاز طبيعي LPG", dotColor: "bg-purple-500" }, { label: "آخر / غير ذلك" }] },
  { field: "bodyType", title: "نوع الهيكل والشكل", desc: "سيدان، SUV، كروس أوفر، كوبيه، آخر", icon: Gauge, iconStyle: "bg-indigo-100 text-indigo-700 border-indigo-300", options: [{ label: "سيدان (صالون)" }, { label: "SUV / دفع رباعي جيب" }, { label: "كروس أوفر" }, { label: "هاتشباك" }, { label: "كوبيه رياضية" }, { label: "بيك أب / شاحنة خفيفة" }, { label: "فان عائلي / باص" }, { label: "آخر / غير ذلك" }] },
  { field: "engineSize", title: "سعة المحرك (CC)", desc: "من 1.2L حتى V8 ومحركات EV، آخر", icon: Cpu, iconStyle: "bg-rose-100 text-rose-700 border-rose-300", options: [{ label: "1.2L - 1.4L (اقتصادي جداً)" }, { label: "1.5L - 1.6L (قياسي دارج)" }, { label: "1.8L - 2.0L (متوسط قوي)" }, { label: "2.4L - 2.5L" }, { label: "3.0L فأعلى (V6 / V8)" }, { label: "محرك كهربائي بالكامل" }, { label: "آخر / غير ذلك" }] },
  { field: "regionalSpec", title: "المواصفات الإقليمية", desc: "خليجي، كوري، أوروبي، أمريكي، آخر", icon: Globe2, iconStyle: "bg-teal-100 text-teal-700 border-teal-300", options: [{ label: "مواصفات خليجية" }, { label: "مواصفات أوروبية" }, { label: "مواصفات كورية" }, { label: "مواصفات أمريكية" }, { label: "مواصفات يابانية" }, { label: "مواصفات سورية (محلي)" }, { label: "آخر / غير ذلك" }] },
  { field: "carCondition", title: "الحالة العامة ونظافة المحرك", desc: "وكالة، ممتازة، صيانة خفيفة، آخر", icon: ShieldCheck, iconStyle: "bg-emerald-100 text-emerald-700 border-emerald-300", options: [{ label: "بحالة الوكالة (كالجديدة تماماً)" }, { label: "ممتازة جداً بدون أي أعطال" }, { label: "جيدة جداً جاهزة للاستخدام" }, { label: "تحتاج صيانة خفيفة واستهلاكيات" }, { label: "للقطع والتشليح" }, { label: "آخر / غير ذلك" }] },
  { field: "exteriorColor", title: "اللون الخارجي للهيكل", desc: "أبيض، أسود، فضي، كحلي، أحمر، آخر", icon: Palette, iconStyle: "bg-purple-100 text-purple-700 border-purple-300", options: [{ label: "أبيض لؤلؤي", colorCircle: "bg-slate-100 border border-slate-300" }, { label: "أسود ملوكي", colorCircle: "bg-black" }, { label: "فضي / سيلفر", colorCircle: "bg-slate-300" }, { label: "رمادي / فيراني", colorCircle: "bg-slate-600" }, { label: "كحلي / أزرق غامق", colorCircle: "bg-blue-900" }, { label: "أحمر / نبيذي", colorCircle: "bg-rose-600" }, { label: "بني / برونزي", colorCircle: "bg-amber-800" }, { label: "شامبين / ذهبي", colorCircle: "bg-yellow-200 border border-yellow-400" }, { label: "آخر / لون متعدد" }] },
  { field: "interiorColor", title: "لون الفرش والداخلية", desc: "بيج، أسود، جملي، أحمر، آخر", icon: Armchair, iconStyle: "bg-orange-100 text-orange-700 border-orange-300", options: [{ label: "بيج فاتح", colorCircle: "bg-[#e8d8b8] border border-amber-300" }, { label: "أسود جلد / قماش", colorCircle: "bg-neutral-900" }, { label: "جملي / هافان تان", colorCircle: "bg-[#b26938]" }, { label: "رمادي رصاصي", colorCircle: "bg-slate-400" }, { label: "أحمر ماروني سبورت", colorCircle: "bg-red-800" }, { label: "آخر / لون آخر" }] }
];

const carFeatureSections = [
  { id: "safety", title: "مواصفات الأمان والسلامة", desc: "ABS، وسائد هوائية، حساسات، رادار، كاميرات", icon: Shield, iconBg: "bg-rose-100 text-rose-700 border-rose-300", field: "safetyFeatures", options: ["نظام مانع انغلاق المكابح (ABS)", "نظام الثبات والتوازن الإلكتروني (ESP/ESC)", "وسائد هوائية أمامية وجانبية متعددة (Airbags)", "حساسات ركن أمامية وخلفية", "كاميرا خلفية عالية الدقة HD", "نظام كاميرات 360 درجة رؤية شاملة", "نظام مراقبة النقطة العمياء (Blind Spot)", "نظام تحذير الخروج عن المسار (Lane Assist)", "مثبت سرعة ذكي متكيف رادار (Adaptive Cruise)", "نظام مساعدة الفرامل في الطوارئ (BAS)", "نظام مراقبة ضغط الإطارات (TPMS)", "قفل مركزي ذكي مع إنذار ضد السرقة", "مواصفات أمان أخرى"] },
  { id: "comfort", title: "مواصفات الراحة والرفاهية", desc: "فتحة سقف، بانوراما، مقاعد جلد وتبريد، بصمة", icon: Armchair, iconBg: "bg-amber-100 text-amber-700 border-amber-300", field: "comfortFeatures", options: ["فتحة سقف كهربائية عادية", "فتحة سقف بانوراما زجاجية كاملة", "مقاعد جلد طبيعي فاخر", "مقاعد كهربائية مع ذاكرة حفظ وضعيات (Memory Seats)", "تدفئة المقاعد الأمامية والخلفية", "تبريد وتهوية المقاعد", "مكيف ديجيتال أوتوماتيكي ثنائي المناطق", "فتحات تكييف خلفية للمقصورة", "نظام التشغيل والدخول الذكي بدون مفتاح (بصمة Keyless)", "تشغيل المحرك عن بعد بالريموت", "إضاءة محيطية داخلية متعددة الألوان (Ambient Lighting)", "زجاج عازل للحرارة والصوت مع تظليل", "ستائر جانبية وخلفية كهربائية", "صندوق أمتعة خلفي كهربائي (دبة ذكية بمستشعر قدم)", "تجهيزات رفاهية أخرى"] },
  { id: "tech", title: "التقنيات والشاشات والوسائط", desc: "شاشة لمس، Apple CarPlay، شاحن لاسلكي، بروجكتر", icon: Radio, iconBg: "bg-indigo-100 text-indigo-700 border-indigo-300", field: "techFeatures", options: ["شاشة لمس وسائط مركزية كبيرة", "دعم نظام Apple CarPlay اللاسلكي", "دعم نظام Android Auto اللاسلكي", "لوحة عدادات رقمية ديجيتال بالكامل (Virtual Cockpit)", "نظام صوتي فائق الجودة وسماعات محيطية", "شاحن لاسلكي سريع للهواتف الذكية (Wireless Charger)", "نظام ملاحة وتحديد مواقع (GPS)", "بلوتوث ومنافذ شحن USB-C سريعة", "بروجكتر عرض معلومات على الزجاج الأمامي (HUD)", "أزرار تحكم كاملة من مقود السيارة", "أوامر صوتية ذكية (Voice Control)", "تقنيات وسائط أخرى"] },
  { id: "exterior", title: "المظهر الخارجي والإضافات", desc: "LED، جنوط ألمنيوم، كشافات ضباب، كيت سبورت", icon: Sun, iconBg: "bg-teal-100 text-teal-700 border-teal-300", field: "exteriorFeatures", options: ["أنوار أمامية وخلفية LED كاملة مع عدسات زينون", "أنوار نهارية LED نهارية (Daylight)", "كشافات ضباب أمامية وخلفية", "جنوط سبور ألمنيوم مقاس كبير", "مرايا جانبية كهربائية ذاتية الطي والتدفئة", "حساسات مطر للمساحات وتشغيل إضاءة تلقائي", "حزمة سبورت / كيت هوائي رياضي (Body Kit)", "حمالات أمتعة سقفية (Roof Rails)", "عادم رياضي كروم أصلي", "سبويلر خلفي رياضي (جناح خلفي)", "إضافات خارجية أخرى"] }
];

export default function CarsSpecs() {
  const { currentStep, formData, updateField, triggerSuccessLaser } = useListing();
  const [activeTechSpecModal, setActiveTechSpecModal] = useState<string | null>(null);
  const [activeFeatureModal, setActiveFeatureModal] = useState<string | null>(null);
  const [isDiagramOpen, setIsDiagramOpen] = useState(false);

  const isAnyModalOpen = Boolean(activeTechSpecModal || activeFeatureModal || isDiagramOpen);

  useEffect(() => {
    document.body.style.overflow = isAnyModalOpen ? "hidden" : "auto";
    return () => { document.body.style.overflow = "auto"; };
  }, [isAnyModalOpen]);

  const toggleFeature = (field: string, opt: string) => {
    const current = (formData as any)[field] || [];
    updateField(field, current.includes(opt) ? current.filter((x: string) => x !== opt) : [...current, opt]);
  };

  const selectedSpecModal = carTechnicalSpecs.find((s) => s.field === activeTechSpecModal);
  const selectedFeatureModal = carFeatureSections.find((s) => s.id === activeFeatureModal);

  // إظهار القسم 2 (المواصفات الفنية) أو القسم 3 (تجهيزات المركبة)
  const isFeaturesStep = currentStep === 6 || currentStep === 7;

  return (
    <div className="space-y-6 animate-in fade-in duration-200 font-sans" dir="rtl">
      {!isFeaturesStep ? (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-5 sm:p-7 border-2 border-slate-300 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-black text-slate-500 block">{formData.brand} - {formData.model} ({formData.year})</span>
              <h2 className="text-xl font-black text-black mt-0.5">المواصفات الفنية والميكانيكية وتقرير الهيكل</h2>
              <p className="text-xs font-black text-slate-600 mt-1">اختر المواصفات الفنية ثم افتح تقرير فحص الهيكل التفاعلي في الأسفل</p>
            </div>
            <div className="flex items-center gap-2 bg-emerald-100 border-2 border-emerald-400 px-4 py-2 rounded-2xl self-start sm:self-auto shadow-2xs">
              <Sparkles className="w-4 h-4 text-emerald-800" />
              <span className="text-xs font-black text-emerald-950">8 مواصفات + مخطط فحص</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {carTechnicalSpecs.map((spec) => {
              const SpecIcon = spec.icon;
              const currentValue = (formData as any)[spec.field];
              return (
                <button
                  key={spec.field}
                  type="button"
                  onClick={() => setActiveTechSpecModal(spec.field)}
                  className={`p-4 sm:p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between gap-3.5 text-right group active:scale-98 shadow-xs ${
                    currentValue ? "bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/30" : "bg-white border-slate-300 hover:border-slate-400 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center border-2 transition-transform group-hover:scale-105 ${currentValue ? "bg-emerald-600 border-emerald-600 text-white" : spec.iconStyle}`}>
                      <SpecIcon className="w-5 h-5 stroke-[2.5]" />
                    </div>
                    <ChevronLeft className={`w-5 h-5 transition-transform group-hover:-translate-x-1 ${currentValue ? "text-emerald-700" : "text-slate-400"}`} />
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-black text-slate-700 block">{spec.title}</span>
                    <span className={`text-sm font-black block truncate ${currentValue ? "text-emerald-950" : "text-slate-500"}`}>{currentValue || "اضغط للتحديد +"}</span>
                  </div>
                  <div className={`w-full py-2 px-3 rounded-xl text-xs font-black border-2 text-center transition ${currentValue ? "bg-emerald-600 text-white border-emerald-600 shadow-2xs" : "bg-slate-100 text-slate-800 border-slate-300 group-hover:bg-slate-200"}`}>
                    {currentValue ? "تم التحديد بنجاح ✓" : "انقر للاختيار"}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => setIsDiagramOpen(true)}
              className="w-full bg-white text-black p-5 sm:p-6 rounded-3xl border-2 border-slate-300 shadow-xs hover:border-[#00aaff] transition-all flex flex-col sm:flex-row items-center justify-between gap-4 group cursor-pointer active:scale-99"
            >
              <div className="flex items-center gap-4 text-right">
                <div className="w-13 h-13 rounded-2xl bg-sky-100 border-2 border-sky-300 flex items-center justify-center text-[#00aaff] shrink-0 group-hover:scale-110 transition-transform">
                  <CarFront className="w-7 h-7 stroke-[2.2]" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-black text-black">تقرير الفحص ومخطط هيكل السيارة (البدلة)</h3>
                    <span className="bg-sky-100 text-sky-950 text-xs font-black px-2.5 py-0.5 rounded-full border border-sky-300">تفاعلي 13 قطعة</span>
                  </div>
                  <p className="text-xs font-black text-slate-600 mt-1">انقر هنا لفتح الجدول والمخطط الهيكلي التفاعلي لتحديد حالات الدهان والتبديل</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-[#00aaff] hover:bg-[#0095e0] text-white px-5 py-3 rounded-xl text-xs font-black shadow-2xs transition-colors shrink-0">
                <SlidersHorizontal className="w-4 h-4" />
                <span>فتح مخطط الفحص الهيكلي</span>
              </div>
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-5 sm:p-7 border-2 border-slate-300 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-black text-slate-500 block">{formData.brand} - {formData.model}</span>
              <h2 className="text-xl font-black text-black mt-0.5">تجهيزات ومميزات المركبة الإضافية</h2>
              <p className="text-xs font-black text-slate-600 mt-1">حدد المواصفات والميزات الإضافية المتوفرة في سيارتك</p>
            </div>
            <div className="flex items-center gap-2 bg-emerald-100 border-2 border-emerald-400 px-4 py-2 rounded-2xl self-start sm:self-auto shadow-2xs">
              <Sparkles className="w-4 h-4 text-emerald-800" />
              <span className="text-xs font-black text-emerald-950">4 فئات تجهيز</span>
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
                  onClick={() => setActiveFeatureModal(sec.id)}
                  className={`p-5 sm:p-6 rounded-2xl border-2 text-center transition-all cursor-pointer flex flex-col items-center justify-between gap-4 group active:scale-98 shadow-xs ${
                    selectedCount > 0 ? "bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/30" : "bg-white border-slate-300 hover:border-slate-400 hover:bg-slate-50"
                  }`}
                >
                  <div className={`w-13 h-13 rounded-2xl flex items-center justify-center border-2 shadow-2xs transition-transform group-hover:scale-105 ${selectedCount > 0 ? "bg-emerald-600 border-emerald-600 text-white" : sec.iconBg}`}>
                    <SecIcon className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-sm font-black text-black block">{sec.title}</span>
                    <span className="text-xs font-black text-slate-500 block leading-tight">{sec.desc}</span>
                  </div>
                  <div className={`w-full py-2 px-3 rounded-xl text-xs font-black border-2 transition ${selectedCount > 0 ? "bg-emerald-600 text-white border-emerald-600 shadow-2xs" : "bg-slate-100 text-slate-800 border-slate-300 group-hover:bg-slate-200"}`}>
                    {selectedCount > 0 ? `محدد (${selectedCount}) ميزات` : "اضغط للاختيار +"}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* النوافذ المنبثقة للخيارات */}
      {selectedSpecModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl p-6 border-2 border-slate-300 space-y-5 max-h-[85vh] flex flex-col animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-between items-center pb-3 border-b-2 border-slate-200 shrink-0">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center border-2 ${selectedSpecModal.iconStyle}`}>
                  <selectedSpecModal.icon className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="text-base font-black text-black">{selectedSpecModal.title}</h3>
                  <p className="text-xs font-black text-slate-600">{selectedSpecModal.desc}</p>
                </div>
              </div>
              <button onClick={() => setActiveTechSpecModal(null)} className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 cursor-pointer border border-slate-300"><X className="w-5 h-5" /></button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 overflow-y-auto pr-1 flex-1">
              {selectedSpecModal.options.map((opt: any) => {
                const isSelected = (formData as any)[selectedSpecModal.field] === opt.label;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => {
                      if (isSelected) updateField(selectedSpecModal.field, "");
                      else { updateField(selectedSpecModal.field, opt.label); triggerSuccessLaser(); }
                      setActiveTechSpecModal(null);
                    }}
                    className={`flex items-center justify-between p-3.5 rounded-2xl border-2 transition-all cursor-pointer text-right active:scale-98 ${isSelected ? "bg-emerald-50 text-emerald-950 border-emerald-500 font-black shadow-2xs" : "bg-white text-slate-900 border-slate-300 hover:bg-slate-100 font-extrabold"}`}
                  >
                    <div className="flex items-center gap-2.5">
                      {opt.colorCircle && <span className={`w-4 h-4 rounded-full shrink-0 shadow-2xs ${opt.colorCircle}`} />}
                      {opt.dotColor && !isSelected && <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${opt.dotColor}`} />}
                      <span className="text-xs sm:text-sm font-black">{opt.label}</span>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-emerald-600 stroke-[3]" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {selectedFeatureModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-xl bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl p-6 border-2 border-slate-300 space-y-5 max-h-[85vh] flex flex-col animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-between items-center pb-4 border-b-2 border-slate-200 shrink-0">
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center border-2 ${selectedFeatureModal.iconBg}`}>
                  <selectedFeatureModal.icon className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="text-base font-black text-black">{selectedFeatureModal.title}</h3>
                  <p className="text-xs font-black text-slate-600">حدد الميزات المتوفرة في مركبتك</p>
                </div>
              </div>
              <button onClick={() => setActiveFeatureModal(null)} className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-2 overflow-y-auto pr-1 flex-1">
              {selectedFeatureModal.options.map((opt) => {
                const field = selectedFeatureModal.field;
                const isChecked = ((formData as any)[field] || []).includes(opt);
                return (
                  <div
                    key={opt}
                    onClick={() => toggleFeature(field, opt)}
                    className={`flex items-center justify-between p-3.5 rounded-2xl border-2 transition-all cursor-pointer active:scale-98 ${isChecked ? "bg-emerald-50 text-emerald-950 border-emerald-500 font-black shadow-2xs" : "bg-white text-slate-900 border-slate-300 hover:bg-slate-100 font-extrabold"}`}
                  >
                    <span className="text-xs sm:text-sm font-black">{opt}</span>
                    <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition ${isChecked ? "bg-emerald-600 text-white border-emerald-600" : "border-slate-400 bg-white"}`}>
                      {isChecked && <Check className="w-4 h-4 stroke-[3]" />}
                    </div>
                  </div>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => { setActiveFeatureModal(null); triggerSuccessLaser(); }}
              className="w-full bg-[#00aaff] hover:bg-[#0095e0] text-white py-3.5 rounded-2xl font-black text-sm shadow-md transition cursor-pointer active:scale-98 shrink-0"
            >
              حفظ التحديد والمتابعة
            </button>
          </div>
        </div>
      )}

      {isDiagramOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-4xl bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl p-4 sm:p-6 border-2 border-slate-300 space-y-4 max-h-[90vh] flex flex-col animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-between items-center pb-3 border-b-2 border-slate-200 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-sky-100 text-[#00aaff] border-2 border-sky-300 flex items-center justify-center">
                  <Layers className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="text-base font-black text-black">تقرير ومخطط فحص الهيكل (البدلة)</h3>
                  <p className="text-xs font-black text-slate-600">فحص دقيق لكافة أجزاء المركبة الـ 13</p>
                </div>
              </div>
              <button onClick={() => setIsDiagramOpen(false)} className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            <div className="overflow-y-auto flex-1 pr-1">
              <CarBodyDiagram />
            </div>
            <button
              type="button"
              onClick={() => { setIsDiagramOpen(false); triggerSuccessLaser(); }}
              className="w-full bg-[#00aaff] hover:bg-[#0095e0] text-white py-3.5 rounded-2xl font-black text-sm shadow-md transition cursor-pointer active:scale-98 shrink-0"
            >
              إغلاق وحفظ التقرير
            </button>
          </div>
        </div>
      )}
    </div>
  );
}