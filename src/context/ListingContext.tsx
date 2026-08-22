"use client";

import React, { createContext, useContext, useState, useCallback, useMemo, useRef, useEffect } from "react";
import { defaultEngineSizes } from "@/data/carData";

export interface StepItem {
  step: number;
  label: string;
}

export const statusCycle = ["original", "painted", "replaced", "local"];

export const partStatusDetails: Record<string, { label: string; bg: string; fill: string; stroke: string; dot: string }> = {
  original: { label: "أصلي وكالة", bg: "bg-slate-100 text-slate-700 border-slate-300", fill: "#cfd4dc", stroke: "#ffffff", dot: "bg-[#cfd4dc] border border-slate-300" },
  painted: { label: "بويا / دهان", bg: "bg-orange-50 text-orange-800 border-orange-300", fill: "#f97316", stroke: "#ffffff", dot: "bg-orange-500" },
  replaced: { label: "مبدل", bg: "bg-rose-50 text-rose-800 border-rose-300", fill: "#ef4444", stroke: "#ffffff", dot: "bg-rose-500" },
  local: { label: "تجليس / موضعي", bg: "bg-amber-50 text-amber-800 border-amber-300", fill: "#eab308", stroke: "#ffffff", dot: "bg-yellow-400" },
};

export const carBodyPartsList = [
  { id: "front_bumper", name: "الصدام الأمامي" },
  { id: "hood", name: "الكبوت (المحرك)" },
  { id: "roof", name: "السقف" },
  { id: "trunk", name: "صندوق الأمتعة" },
  { id: "rear_bumper", name: "الصدام الخلفي" },
  { id: "fender_fl", name: "الرفراف الأمامي يسار" },
  { id: "door_fl", name: "الباب الأمامي يسار" },
  { id: "door_rl", name: "الباب الخلفي يسار" },
  { id: "fender_rl", name: "الرفراف الخلفي يسار" },
  { id: "fender_fr", name: "الرفراف الأمامي يمين" },
  { id: "door_fr", name: "الباب الأمامي يمين" },
  { id: "door_rr", name: "الباب الخلفي يمين" },
  { id: "fender_rr", name: "الرفراف الخلفي يمين" },
];

export const defaultBodyStatus: Record<string, string> = {
  front_bumper: "original",
  hood: "original",
  roof: "original",
  trunk: "original",
  rear_bumper: "original",
  fender_fl: "original",
  door_fl: "original",
  door_rl: "original",
  fender_rl: "original",
  fender_fr: "original",
  door_fr: "original",
  door_rr: "original",
  fender_rr: "original",
};

const initialFormData = {
  category: "",
  subCategory: "",
  brandKey: "",
  brand: "",
  modelKey: "",
  model: "",
  year: "",
  itemCondition: "",
  isNegotiable: false,
  title: "",
  description: "",
  price: "",
  currency: "TL",
  mileage: "",
  vinNumber: "",
  city: "",
  district: "",
  contactPhone: "",
  contactWhatsapp: "",
  regionalSpec: "",
  bodyType: "",
  transmission: "",
  engineSize: "",
  fuelType: "",
  exteriorColor: "",
  interiorColor: "",
  carCondition: "",
  bodyDamageReport: defaultBodyStatus,
  safetyFeatures: [] as string[],
  comfortFeatures: [] as string[],
  techFeatures: [] as string[],
  exteriorFeatures: [] as string[],
  images: [] as string[],
};

interface ListingContextType {
  currentStep: number;
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
  formData: typeof initialFormData;
  setFormData: React.Dispatch<React.SetStateAction<typeof initialFormData>>;
  updateField: (field: string, value: any) => void;
  listings: any[];
  submitListing: () => void;
  isCarCategory: boolean;
  isSubmitted: boolean;
  setIsSubmitted: React.Dispatch<React.SetStateAction<boolean>>;
  coverIndex: number;
  setCoverIndex: React.Dispatch<React.SetStateAction<number>>;
  brandSearch: string;
  setBrandSearch: (val: string) => void;
  modelSearch: string;
  setModelSearch: (val: string) => void;
  showCustomYearInput: boolean;
  setShowCustomYearInput: (val: boolean) => void;
  customYearError: string;
  setCustomYearError: (val: string) => void;
  contactMethod: "both" | "phone" | "whatsapp";
  setContactMethod: (val: "both" | "phone" | "whatsapp") => void;
  isCurrencyDropdownOpen: boolean;
  setIsCurrencyDropdownOpen: (val: boolean) => void;
  titleHasError: boolean;
  priceHasError: boolean;
  currencyHasError: boolean;
  cityHasError: boolean;
  warningData: { title: string; desc: string } | null;
  showSuccessLaser: boolean;
  triggerSuccessLaser: () => void;
  triggerWarning: (title: string, desc: string) => void;
  closeWarning: () => void;
  toggleBodyPartDirectly: (partId: string) => void;
  setAllBodyOriginal: () => void;
  lastToggledPart: string | null;
  bodyStats: { original: number; painted: number; replaced: number; local: number; total: number };
  activeStepNumber: number;
  dynamicSteps: StepItem[];
  filteredBrands: any[];
  filteredModels: any[];
  handleProceedToNext: () => void;
  handleStepBack: () => void;
  handleResetDraft: () => void;
  titleInputRef: React.RefObject<HTMLInputElement | null>;
  priceInputRef: React.RefObject<HTMLInputElement | null>;
  currencyDropdownRef: React.RefObject<HTMLDivElement | null>;
}

const ListingContext = createContext<ListingContextType | undefined>(undefined);

export function ListingProvider({ children }: { children: React.ReactNode }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [coverIndex, setCoverIndex] = useState(0);
  const [listings, setListings] = useState<any[]>([]);

  const [vehiclesData, setVehiclesData] = useState<any>(null);

  const [brandSearch, setBrandSearch] = useState("");
  const [modelSearch, setModelSearch] = useState("");
  const [showCustomYearInput, setShowCustomYearInput] = useState(false);
  const [customYearError, setCustomYearError] = useState("");

  const [contactMethod, setContactMethod] = useState<"both" | "phone" | "whatsapp">("both");
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);

  const [titleHasError, setTitleHasError] = useState(false);
  const [priceHasError, setPriceHasError] = useState(false);
  const [currencyHasError, setCurrencyHasError] = useState(false);
  const [cityHasError, setCityHasError] = useState(false);

  const [warningData, setWarningData] = useState<{ title: string; desc: string } | null>(null);
  const [showSuccessLaser, setShowSuccessLaser] = useState(false);
  const [lastToggledPart, setLastToggledPart] = useState<string | null>(null);

  const titleInputRef = useRef<HTMLInputElement>(null);
  const priceInputRef = useRef<HTMLInputElement>(null);
  const currencyDropdownRef = useRef<HTMLDivElement>(null);

  const isCarCategory = formData.category === "سيارات ومركبات";

  // استرجاع الإعلانات من الذاكرة المحلية فور تحميل الصفحة
  useEffect(() => {
    const savedListings = localStorage.getItem("souq_listings");
    if (savedListings) {
      try {
        setListings(JSON.parse(savedListings));
      } catch (e) {
        console.error("Error loading listings", e);
      }
    }
  }, []);

  useEffect(() => {
    fetch("/data/vehicles.json")
      .then((res) => res.json())
      .then((data) => setVehiclesData(data))
      .catch(() => {});
  }, []);

  // دالة نشر الإعلان وإضافته للقائمة
  const submitListing = useCallback(() => {
    const newListing = {
      ...formData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };

    setListings((prev) => {
      const updated = [newListing, ...prev];
      localStorage.setItem("souq_listings", JSON.stringify(updated));
      return updated;
    });

    setIsSubmitted(true);
    setFormData(initialFormData);
    setCurrentStep(0);
  }, [formData]);

  const dynamicSteps = useMemo<StepItem[]>(() => {
    if (formData.category === "سيارات ومركبات") {
      return [
        { step: 1, label: "اختيار الفئة" },
        { step: 2, label: "نوع السيارة" },
        { step: 3, label: "المواصفات الفنية" },
        { step: 4, label: "تفاصيل الإعلان" },
        { step: 5, label: "التواصل والمكان" },
        { step: 6, label: "صور الإعلان" },
        { step: 7, label: "المعاينة والنشر" },
      ];
    }
    return [
      { step: 1, label: "اختيار الفئة" },
      { step: 2, label: "مواصفات الفئة" },
      { step: 3, label: "تفاصيل الإعلان" },
      { step: 4, label: "التواصل والمكان" },
      { step: 5, label: "صور الإعلان" },
      { step: 6, label: "المعاينة والنشر" },
    ];
  }, [formData.category]);

  const activeStepNumber = useMemo(() => {
    if (formData.category === "سيارات ومركبات") {
      if (currentStep === 0) return 1;
      if (currentStep >= 1 && currentStep <= 4) return 2;
      if (currentStep >= 5 && currentStep <= 7) return 3;
      if (currentStep === 8) return 4;
      if (currentStep === 9) return 5;
      if (currentStep === 10) return 6;
      return 7;
    }
    if (currentStep === 0) return 1;
    if (currentStep === 5) return 2;
    if (currentStep === 8) return 3;
    if (currentStep === 9) return 4;
    if (currentStep === 10) return 5;
    return 6;
  }, [currentStep, formData.category]);

  const triggerSuccessLaser = useCallback(() => {
    setShowSuccessLaser(false);
    setTimeout(() => setShowSuccessLaser(true), 10);
    setTimeout(() => setShowSuccessLaser(false), 1600);
  }, []);

  const triggerWarning = useCallback((title: string, desc: string) => {
    setWarningData({ title, desc });
  }, []);

  const closeWarning = useCallback(() => {
    setWarningData(null);
  }, []);

  const updateField = useCallback((field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }, []);

  const toggleBodyPartDirectly = useCallback((partId: string) => {
    setFormData((prev) => {
      const currentStatus = (prev.bodyDamageReport as any)?.[partId] || "original";
      const currentIndex = statusCycle.indexOf(currentStatus);
      const nextStatus = statusCycle[(currentIndex + 1) % statusCycle.length];
      return {
        ...prev,
        bodyDamageReport: {
          ...prev.bodyDamageReport,
          [partId]: nextStatus,
        },
      };
    });
    setLastToggledPart(partId);
    triggerSuccessLaser();
  }, [triggerSuccessLaser]);

  const setAllBodyOriginal = useCallback(() => {
    setFormData((prev) => ({
      ...prev,
      bodyDamageReport: defaultBodyStatus,
    }));
    setLastToggledPart(null);
    triggerSuccessLaser();
  }, [triggerSuccessLaser]);

  const bodyStats = useMemo(() => {
    const report = formData.bodyDamageReport || defaultBodyStatus;
    let painted = 0, replaced = 0, local = 0, original = 0;
    Object.values(report).forEach((s) => {
      if (s === "painted") painted++;
      else if (s === "replaced") replaced++;
      else if (s === "local") local++;
      else original++;
    });
    return { painted, replaced, local, original, total: Object.keys(report).length };
  }, [formData.bodyDamageReport]);

  const filteredBrands = useMemo(() => {
    if (!vehiclesData) return [];
    const sub = formData.subCategory;

    let list = vehiclesData.privateCars || [];

    if (sub === "شاحنات ونقل ثقيل") {
      list = vehiclesData.trucks || [];
    } else if (sub === "دراجات نارية و ATV - UTV") {
      list = vehiclesData.motorcycles || [];
    } else if (sub === "آليات زراعية") {
      list = vehiclesData.agricultural || [];
    } else if (sub && sub.startsWith("قطع غيار")) {
      if (sub.includes("شاحنات")) list = vehiclesData.trucks || [];
      else if (sub.includes("دراجات")) list = vehiclesData.motorcycles || [];
      else if (sub.includes("زراعية")) list = vehiclesData.agricultural || [];
      else list = [...(vehiclesData.privateCars || []), ...(vehiclesData.trucks || [])];
    }

    return list.filter((b: any) =>
      b.nameAr.toLowerCase().includes(brandSearch.toLowerCase())
    );
  }, [vehiclesData, formData.subCategory, brandSearch]);

  const filteredModels = useMemo(() => {
    if (!vehiclesData || !formData.brandKey) return [];
    const sub = formData.subCategory;

    let list = vehiclesData.privateCars || [];
    if (sub === "شاحنات ونقل ثقيل") list = vehiclesData.trucks || [];
    else if (sub === "دراجات نارية و ATV - UTV") list = vehiclesData.motorcycles || [];
    else if (sub === "آليات زراعية") list = vehiclesData.agricultural || [];
    else if (sub && sub.startsWith("قطع غيار")) {
      if (sub.includes("شاحنات")) list = vehiclesData.trucks || [];
      else if (sub.includes("دراجات")) list = vehiclesData.motorcycles || [];
      else if (sub.includes("زراعية")) list = vehiclesData.agricultural || [];
      else list = [...(vehiclesData.privateCars || []), ...(vehiclesData.trucks || [])];
    }

    const brandData = list.find((b: any) => b.id === formData.brandKey);
    if (!brandData) return ["موديل آخر / غير مدرج"];

    return brandData.models.filter((m: string) =>
      m.toLowerCase().includes(modelSearch.toLowerCase())
    );
  }, [vehiclesData, formData.subCategory, formData.brandKey, modelSearch]);

  const handleProceedToNext = useCallback(() => {
    if (currentStep === 8) {
      if (!formData.title.trim()) {
        setTitleHasError(true);
        triggerWarning("العنوان إجباري", "يرجى كتابة عنوان واضح للإعلان");
        titleInputRef.current?.focus();
        return;
      }
      if (!formData.price.trim()) {
        setPriceHasError(true);
        triggerWarning("السعر إجباري", "يرجى إدخال المبلغ المطلوب للسلعة");
        priceInputRef.current?.focus();
        return;
      }
    }

    if (currentStep === 9) {
      if (!formData.city) {
        setCityHasError(true);
        triggerWarning("المحافظة مطلوبة", "يرجى اختيار المحافظة التابعة للسلعة");
        return;
      }
    }

    setWarningData(null);
    triggerSuccessLaser();
    window.scrollTo({ top: 0, behavior: "instant" });

    if (currentStep === 0) {
      if (formData.category === "سيارات ومركبات") {
        setCurrentStep(1);
      } else {
        setCurrentStep(5);
      }
      return;
    }

    if (formData.category !== "سيارات ومركبات" && currentStep === 5) {
      setCurrentStep(8);
      return;
    }

    if (currentStep < 11) {
      setCurrentStep((prev) => prev + 1);
    }
  }, [currentStep, formData, triggerSuccessLaser, triggerWarning]);

  const handleStepBack = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    if (formData.category !== "سيارات ومركبات") {
      if (currentStep === 5) {
        setCurrentStep(0);
        return;
      }
      if (currentStep === 8) {
        setCurrentStep(5);
        return;
      }
    } else {
      if (currentStep === 8) {
        setCurrentStep(7);
        return;
      }
      if (currentStep === 5) {
        setCurrentStep(4);
        return;
      }
    }
    setCurrentStep((prev) => Math.max(0, prev - 1));
  }, [currentStep, formData.category]);

  const handleResetDraft = useCallback(() => {
    if (window.confirm("هل أنت متأكد من رغبتك في مسح كافة البيانات والبدء من جديد؟")) {
      setFormData(initialFormData);
      setCurrentStep(0);
      setShowCustomYearInput(false);
      setCustomYearError("");
      setTitleHasError(false);
      setPriceHasError(false);
      setCurrencyHasError(false);
      setCityHasError(false);
      setWarningData(null);
    }
  }, []);

  return (
    <ListingContext.Provider
      value={{
        currentStep,
        setCurrentStep,
        formData,
        setFormData,
        updateField,
        listings,
        submitListing,
        isCarCategory,
        isSubmitted,
        setIsSubmitted,
        coverIndex,
        setCoverIndex,
        brandSearch,
        setBrandSearch,
        modelSearch,
        setModelSearch,
        showCustomYearInput,
        setShowCustomYearInput,
        customYearError,
        setCustomYearError,
        contactMethod,
        setContactMethod,
        isCurrencyDropdownOpen,
        setIsCurrencyDropdownOpen,
        titleHasError,
        priceHasError,
        currencyHasError,
        cityHasError,
        warningData,
        showSuccessLaser,
        triggerSuccessLaser,
        triggerWarning,
        closeWarning,
        toggleBodyPartDirectly,
        setAllBodyOriginal,
        lastToggledPart,
        bodyStats,
        activeStepNumber,
        dynamicSteps,
        filteredBrands,
        filteredModels,
        handleProceedToNext,
        handleStepBack,
        handleResetDraft,
        titleInputRef,
        priceInputRef,
        currencyDropdownRef,
      }}
    >
      {children}
    </ListingContext.Provider>
  );
}

export function useListing() {
  const context = useContext(ListingContext);
  if (!context) throw new Error("useListing must be used within ListingProvider");
  return context;
}