import { CarBrandItem } from "./privateCarsData";

export const heavyTrucksDatabase: Record<string, CarBrandItem> = {
  mercedes_trucks: {
    id: "mercedes_trucks", nameAr: "مرسيدس شاحنات (Actros / Atego / Axor)", nameEn: "Mercedes Trucks",
    models: [
      { ar: "أكتروس (Actros)", en: "Actros" },
      { ar: "أتيجو (Atego)", en: "Atego" },
      { ar: "أكسور (Axor)", en: "Axor" },
      { ar: "شاحنة بوز / سكس (الكلاسيكية)", en: "Classic Truck" }
    ]
  },
  volvo_trucks: {
    id: "volvo_trucks", nameAr: "فولفو شاحنات (Volvo Trucks)", nameEn: "Volvo Trucks",
    models: [
      { ar: "FH12 / FH16 / FH", en: "FH Series" },
      { ar: "FM / FMX", en: "FM Series" },
      { ar: "F10 / F12 (قديم)", en: "Classic Volvo" }
    ]
  },
  man_trucks: {
    id: "man_trucks", nameAr: "مان (MAN)", nameEn: "MAN",
    models: [
      { ar: "TGX / TGS", en: "TGX" },
      { ar: "TGM / TGL", en: "TGL" },
      { ar: "شاحنة مان كلاسيك", en: "Classic MAN" }
    ]
  },
  scania: {
    id: "scania", nameAr: "اسكانيا (Scania)", nameEn: "Scania",
    models: [
      { ar: "السلسلة R (R-Series)", en: "R-Series" },
      { ar: "السلسلة G / S", en: "G-Series" },
      { ar: "اسكانيا 113 / 143 (قديم)", en: "Classic Scania" }
    ]
  },
  daf: {
    id: "daf", nameAr: "داف (DAF)", nameEn: "DAF",
    models: [
      { ar: "XF 105 / XF 106", en: "XF Series" },
      { ar: "CF / LF", en: "CF Series" }
    ]
  },
  renault_trucks: {
    id: "renault_trucks", nameAr: "رينو شاحنات (Renault Trucks)", nameEn: "Renault Trucks",
    models: [
      { ar: "بريميوم (Premium)", en: "Premium" },
      { ar: "ماجنوم (Magnum)", en: "Magnum" },
      { ar: "السلسلة T / C / K", en: "T-Series" }
    ]
  },
  iveco: {
    id: "iveco", nameAr: "إيفيكو (Iveco)", nameEn: "Iveco",
    models: [
      { ar: "ستراليس (Stralis)", en: "Stralis" },
      { ar: "ديلي (Daily)", en: "Daily" },
      { ar: "تراكير (Trakker)", en: "Trakker" }
    ]
  },
  isuzu_trucks: {
    id: "isuzu_trucks", nameAr: "إيسوزو (Isuzu Dina / NPR / NQR)", nameEn: "Isuzu Trucks",
    models: [
      { ar: "إيسوزو داينا NPR", en: "NPR" },
      { ar: "إيسوزو NQR / FSR", en: "NQR" }
    ]
  },
  mitsubishi_fuso: {
    id: "mitsubishi_fuso", nameAr: "ميتسوبيشي فوزو (Mitsubishi Fuso Canter)", nameEn: "Fuso",
    models: [
      { ar: "كانتر (Canter)", en: "Canter" },
      { ar: "فايتر (Fighter)", en: "Fighter" }
    ]
  },
  heavy_machinery: {
    id: "heavy_machinery", nameAr: "معدات ثقيلة (كاتربيلر، كوماتسو، JCB)", nameEn: "Heavy Machinery",
    models: [
      { ar: "كاتربيلر (Caterpillar)", en: "CAT" },
      { ar: "كوماتسو (Komatsu)", en: "Komatsu" },
      { ar: "JCB / رافعات وخلاطات", en: "JCB" }
    ]
  }
};