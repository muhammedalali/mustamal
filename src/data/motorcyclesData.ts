import { CarBrandItem } from "./privateCarsData";

export const motorcyclesDatabase: Record<string, CarBrandItem> = {
  kuba: {
    id: "kuba", nameAr: "كوبا (Kuba)", nameEn: "Kuba",
    models: [
      { ar: "كوبا 50cc (تعديل 100/125)", en: "50cc Series" },
      { ar: "كوبا 150cc / 200cc", en: "150cc Series" },
      { ar: "سكوتر كوبا (TK-03 / Brilliant)", en: "Scooter" }
    ]
  },
  mondial: {
    id: "mondial", nameAr: "مونديال (Mondial)", nameEn: "Mondial",
    models: [
      { ar: "مونديال 50cc / Wing / Drift", en: "Drift/Wing" },
      { ar: "مونديال 125 / 150 Vulture", en: "Vulture" },
      { ar: "سكوتر مونديال", en: "Scooter" }
    ]
  },
  honda_bikes: {
    id: "honda_bikes", nameAr: "هوندا (Honda Bikes)", nameEn: "Honda Bikes",
    models: [
      { ar: "CBR (250/600/1000)", en: "CBR" },
      { ar: "سكوتر هوندا (Activa / Dio / PCX)", en: "Scooter" },
      { ar: "CG 125 / بضاعة", en: "CG 125" }
    ]
  },
  yamaha: {
    id: "yamaha", nameAr: "ياماحا (Yamaha)", nameEn: "Yamaha",
    models: [
      { ar: "R1 / R6 / R3", en: "R-Series" },
      { ar: "سكوتر ياماحا T-MAX / N-MAX", en: "TMAX" },
      { ar: "XT 600 / جبلية", en: "XT 600" }
    ]
  },
  bmw_motorrad: {
    id: "bmw_motorrad", nameAr: "بي إم دبليو دراجات (BMW Motorrad)", nameEn: "BMW Bikes",
    models: [
      { ar: "GS 1200 / GS 1250 / GS 850", en: "GS Series" },
      { ar: "S1000RR", en: "S1000RR" },
      { ar: "سكوتر C400GT", en: "Scooter" }
    ]
  },
  kawasaki: {
    id: "kawasaki", nameAr: "كاواساكي (Kawasaki)", nameEn: "Kawasaki",
    models: [
      { ar: "نينجا (Ninja 250/300/636/1000)", en: "Ninja" },
      { ar: "Z750 / Z900 / Z1000", en: "Z Series" }
    ]
  },
  suzuki_bikes: {
    id: "suzuki_bikes", nameAr: "سوزوكي دراجات (Suzuki Motorbikes)", nameEn: "Suzuki Bikes",
    models: [
      { ar: "هايابوسا (Hayabusa)", en: "Hayabusa" },
      { ar: "GSX-R 600 / 750 / 1000", en: "GSX-R" },
      { ar: "سكوتر برجمان (Burgman)", en: "Burgman" }
    ]
  },
  dugati_ktm: {
    id: "dugati_ktm", nameAr: "دوكاتي / KTM", nameEn: "Ducati & KTM",
    models: [
      { ar: "KTM Duke (200/390)", en: "Duke" },
      { ar: "دوكاتي بانيجالي (Panigale)", en: "Panigale" }
    ]
  },
  part_chinese_bikes: {
    id: "part_chinese_bikes", nameAr: "دراجات بارت وصينية وسيدار (Part / CGL)", nameEn: "Part / CGL",
    models: [
      { ar: "دراجة بارت (Part 150)", en: "Part 150" },
      { ar: "دراجة بطة / سكوتر عادية", en: "Scooter" },
      { ar: "دراجة سدح / CGL 150", en: "CGL" },
      { ar: "طرطيرة / توك توك (3 عجلات)", en: "Tricycle" }
    ]
  }
};