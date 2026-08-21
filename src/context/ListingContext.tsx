"use client";

import React, { createContext, useContext, useState, useCallback, useMemo, useRef } from "react";
import { carDatabase, CarBrandItem, CarModelItem, defaultEngineSizes } from "@/data/carData";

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
  currency: "",
  mileage: "",
  vinNumber: "",
  city: "",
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
  // عقارات
  realEstateType: "",
  realEstatePurpose: "",
  areaSize: "",
  roomCount: "",
  ownershipType: "",
  furnishingStatus: "",
  floorLevel: "",
  // إلكترونيات
  electronicsSubCategory: "",
  storageCapacity: "",
  ramSize: "",
  // وظائف
  jobCategory: "",
  jobContractType: "",
  jobExperience: "",
  // أثاث
  furnitureType: "",
  furnitureMaterial: "",
  // خدمات
  serviceType: "",
  servicePricingUnit: "",
  // حيوانات
  petType: "",
  petVaccinated: "",
  petGender: "",
  // أزياء
  fashionType: "",
  fashionSize: "",
};

interface ListingContextType {
  currentStep: number;
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
  formData: typeof initialFormData;
  setFormData: React.Dispatch<React.SetStateAction<typeof initialFormData>>;
  updateField: (field: string, value: any) => void;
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
  filteredBrands: CarBrandItem[];
  filteredModels: CarModelItem[];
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

  const dynamicSteps = useMemo<StepItem[]>(() => {
    if (formData.category === "سيارات ومركبات") {
      return [
        { step: 1, label: "الفئة والتصنيف" },
        { step: 2, label: "المواصفات العامة" },
        { step: 3, label: "فحص البويا والهيكل" },
        { step: 4, label: "تجهيزات ومميزات" },
        { step: 5, label: "التفاصيل والتسعير" },
        { step: 6, label: "الصور والموقع" },
        { step: 7, label: "معاينة الإعلان" },
      ];
    }
    if (formData.category === "عقارات وأملاك") {
      return [
        { step: 1, label: "الفئة والتصنيف" },
        { step: 2, label: "مواصفات العقار" },
        { step: 3, label: "التفاصيل والتسعير" },
        { step: 4, label: "الصور والموقع" },
        { step: 5, label: "معاينة الإعلان" },
      ];
    }
    return [
      { step: 1, label: "الفئة والتصنيف" },
      { step: 2, label: "المواصفات التخصصية" },
      { step: 3, label: "التفاصيل والتسعير" },
      { step: 4, label: "الصور والموقع" },
      { step: 5, label: "معاينة الإعلان" },
    ];
  }, [formData.category]);

  const activeStepNumber = useMemo(() => {
    if (formData.category === "سيارات ومركبات") {
      if (currentStep <= 4) return 1;
      if (currentStep === 5) return 2;
      if (currentStep === 6) return 3;
      if (currentStep === 7) return 4;
      if (currentStep === 8) return 5;
      if (currentStep === 9) return 6;
      return 7;
    }
    if (currentStep === 0) return 1;
    if (currentStep === 5) return 2;
    if (currentStep === 8) return 3;
    if (currentStep === 9) return 4;
    return 5;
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
    return Object.values(carDatabase).filter((brand: CarBrandItem) => {
      const q = brandSearch.toLowerCase();
      return brand.nameAr.toLowerCase().includes(q) || brand.nameEn.toLowerCase().includes(q);
    });
  }, [brandSearch]);

  const filteredModels = useMemo(() => {
    const brandData = carDatabase[formData.brandKey];
    if (!brandData) return [{ ar: "موديل آخر", en: "Other", engines: defaultEngineSizes }];
    const q = modelSearch.toLowerCase();
    return brandData.models.filter((m) => m.ar.toLowerCase().includes(q) || m.en.toLowerCase().includes(q));
  }, [formData.brandKey, modelSearch]);

  const handleProceedToNext = useCallback(() => {
    if (currentStep === 8) {
      if (!formData.title.trim()) {
        setTitleHasError(true);
        triggerWarning("العنوان إجباري", "يرجى كتابة عنوان واضح ومناسب للإعلان");
        titleInputRef.current?.focus();
        return;
      }
      if (!formData.price.trim()) {
        setPriceHasError(true);
        triggerWarning("السعر إجباري", "يرجى إدخال المبلغ المطلوب للسلعة");
        priceInputRef.current?.focus();
        return;
      }
      if (!formData.currency) {
        setCurrencyHasError(true);
        setIsCurrencyDropdownOpen(true);
        triggerWarning("العملة مطلوبة", "يرجى اختيار العملة (دولار أو ليرة سورية)");
        return;
      }
    }

    if (currentStep === 9) {
      if (!formData.city) {
        setCityHasError(true);
        triggerWarning("المدينة مطلوبة", "يرجى تحديد المحافظة التي تتواجد بها السلعة");
        return;
      }
    }

    setWarningData(null);
    triggerSuccessLaser();
    window.scrollTo({ top: 0, behavior: "instant" });

    if (currentStep === 0) {
      if (formData.category === "سيارات ومركبات") setCurrentStep(1);
      else setCurrentStep(5);
      return;
    }

    if (formData.category !== "سيارات ومركبات" && currentStep === 5) {
      setCurrentStep(8);
      return;
    }

    if (currentStep < 10) {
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