"use client";

import React from "react";
import { 
  CarFront, 
  Home, 
  Smartphone, 
  Sofa, 
  Briefcase, 
  Wrench, 
  Cat, 
  Watch, 
  Package
} from "lucide-react";

interface DesktopSidebarProps {
  categoriesData: any[];
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  selectedSubItem: string;
  setSelectedSubItem: (sub: string) => void;
  selectedModel: string;
  setSelectedModel: (mod: string) => void;
  realListings?: any[];
}

// تصنيفات المركبات الدقيقة المتوافقة مع نموذج الإضافة
export const VEHICLE_SUB_ITEMS = [
  { 
    name: "سيارات", 
    models: ["تويوتا", "هيونداي", "كيا", "نيسان", "مرسيدس بنز", "بي إم دبليو", "فولكس فاجن", "بي واي دي (BYD)"] 
  },
  { 
    name: "سيارات دفع رباعي وبيك آب", 
    models: ["تويوتا هايلوكس", "لاند كروزر", "نيسان باترول", "ميتسوبيشي L200", "فورد رينجر", "شفروليه تاهو"] 
  },
  { 
    name: "شاحنات ونقل ثقيل", 
    models: ["شاحنات مرسيدس Actros", "شاحنات فولفو", "شاحنات MAN", "قاطرة ومقطورة", "صهاريج ونقليات"] 
  },
  { 
    name: "دراجات نارية و ATV - UTV", 
    models: ["دراجات هوندا", "دراجات ياماها", "دراجات سوزوكي", "سكوترات صينية", "ATV بيتش باجي 4x4"] 
  },
  { 
    name: "آليات زراعية", 
    models: ["جرارات ماسي فيرجسون", "جرارات نيوهولاند", "حاصدات", "مقطورات وعزاقات زراعية"] 
  },
  { 
    name: "قطع غيار وإكسسوارات (سيارات)", 
    models: ["محركات وجيرات", "جنوط وإطارات", "فوانيس وإضاءة", "شاشات وكاميرات", "بطاريات"] 
  },
  { 
    name: "قطع غيار وإكسسوارات (دفع رباعي وبيك آب)", 
    models: ["دعامات وهوك سحب", "أطقم رفع وتدبيل", "إطارات جبلية Off-road", "أغطية صناديق بيك آب"] 
  },
];

const CATEGORY_CONFIG: Record<string, { gradient: string; shadow: string; icon: any }> = {
  cars: { gradient: "from-rose-500 to-red-600", shadow: "shadow-red-500/20", icon: CarFront },
  realestate: { gradient: "from-orange-500 to-amber-600", shadow: "shadow-orange-500/20", icon: Home },
  electronics: { gradient: "from-sky-500 to-blue-600", shadow: "shadow-sky-500/20", icon: Smartphone },
  furniture: { gradient: "from-amber-600 to-yellow-600", shadow: "shadow-amber-500/20", icon: Sofa },
  jobs: { gradient: "from-indigo-500 to-violet-600", shadow: "shadow-indigo-500/20", icon: Briefcase },
  services: { gradient: "from-emerald-500 to-teal-600", shadow: "shadow-emerald-500/20", icon: Wrench },
  pets: { gradient: "from-teal-500 to-emerald-600", shadow: "shadow-teal-500/20", icon: Cat },
  fashion: { gradient: "from-fuchsia-500 to-pink-600", shadow: "shadow-fuchsia-500/20", icon: Watch },
  other: { gradient: "from-slate-600 to-slate-800", shadow: "shadow-slate-500/20", icon: Package },
};

export default function DesktopSidebar({
  categoriesData,
  selectedCategory,
  setSelectedCategory,
  selectedSubItem,
  setSelectedSubItem,
  selectedModel,
  setSelectedModel,
  realListings = [],
}: DesktopSidebarProps) {
  
  const getCatCount = (catTitle: string) => {
    return realListings.filter((i) => i.category === catTitle).length;
  };

  const getSubCount = (catTitle: string, subName: string) => {
    return realListings.filter(
      (i) => i.category === catTitle && (i.subCategory === subName || i.brand === subName)
    ).length;
  };

  return (
    <aside className="hidden lg:block lg:col-span-3 space-y-4 pt-1 sticky top-36 select-none">
      <div className="space-y-3.5">
        {categoriesData.map((cat) => {
          const config = CATEGORY_CONFIG[cat.id] || { 
            gradient: "from-slate-600 to-slate-800", 
            shadow: "shadow-slate-500/20", 
            icon: Package 
          };
          const Icon = config.icon;
          const isCatSelected = selectedCategory === cat.title;
          const catCount = getCatCount(cat.title);

          // استخدام الأقسام الدقيقة للمركبات
          const currentSubItems = cat.id === "cars" ? VEHICLE_SUB_ITEMS : cat.subItems;

          return (
            <div key={cat.id} className="space-y-1">
              
              {/* ترويسة القسم الرئيسي */}
              <div 
                onClick={() => {
                  if (isCatSelected) {
                    setSelectedCategory("all");
                    setSelectedSubItem("all");
                    setSelectedModel("all");
                  } else {
                    setSelectedCategory(cat.title);
                    setSelectedSubItem("all");
                    setSelectedModel("all");
                  }
                }}
                className={`flex items-center gap-2.5 px-2 py-1.5 rounded-xl cursor-pointer transition-colors duration-150 ${
                  isCatSelected 
                    ? "bg-slate-100" 
                    : "hover:bg-slate-50"
                }`}
              >
                <div className={`w-7 h-7 rounded-xl bg-gradient-to-tr ${config.gradient} text-white flex items-center justify-center shadow-md ${config.shadow} shrink-0`}>
                  <Icon className="w-3.5 h-3.5 stroke-[2.3]" />
                </div>
                
                <div className="flex flex-col">
                  <h3 className={`text-[13px] flex items-center gap-1.5 transition-colors leading-tight ${
                    isCatSelected 
                      ? "text-[#00aaff] font-black" 
                      : "text-slate-900 font-extrabold"
                  }`}>
                    <span>{cat.title}</span>
                    <span className="text-slate-400 font-bold text-[11px]">
                      ({catCount})
                    </span>
                  </h3>
                  
                  {/* خط متساوٍ وثابت */}
                  <span className={`h-[1.5px] w-36 rounded-full mt-1 shrink-0 ${
                    isCatSelected ? "bg-[#00aaff]" : "bg-slate-300"
                  }`} />
                </div>
              </div>

              {/* قائمة الفئات الفرعية التابعة للقسم */}
              <div className="pr-9 space-y-0.5">
                {currentSubItems.map((sub: any) => {
                  const isSubSelected = selectedSubItem === sub.name;
                  const subCount = getSubCount(cat.title, sub.name);

                  return (
                    <div key={sub.name} className="space-y-0.5">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCategory(cat.title);
                          setSelectedSubItem(isSubSelected ? "all" : sub.name);
                          setSelectedModel("all");
                        }}
                        className={`text-right text-[12px] transition cursor-pointer flex items-center gap-1.5 py-0.5 w-full ${
                          isSubSelected
                            ? "text-[#00aaff] font-black underline"
                            : "text-[#1d4ed8] hover:underline font-bold hover:text-blue-900"
                        }`}
                      >
                        <span>{sub.name}</span>
                        <span className="text-slate-400 font-medium text-[10px]">
                          ({subCount})
                        </span>
                      </button>

                      {/* الموديلات التابعة للفئة */}
                      {isSubSelected && sub.models && (
                        <div className="pr-3 py-1 space-y-1 border-r-2 border-[#00aaff] mr-1">
                          {sub.models.map((mod: string) => {
                            const isModSelected = selectedModel === mod;

                            return (
                              <button
                                key={mod}
                                type="button"
                                onClick={() => setSelectedModel(isModSelected ? "all" : mod)}
                                className={`block text-right text-[11px] transition cursor-pointer ${
                                  isModSelected
                                    ? "text-[#00aaff] font-black"
                                    : "text-slate-600 hover:text-slate-950 font-semibold"
                                }`}
                              >
                                • {mod}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

            </div>
          );
        })}
      </div>
    </aside>
  );
}