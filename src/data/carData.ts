export interface CarModelItem {
  ar: string;
  en: string;
  engines?: string[];
}

export interface CarBrandItem {
  id: string;
  nameAr: string;
  nameEn: string;
  logo?: string;
  models: CarModelItem[];
}

export const defaultEngineSizes = [
  "1.6L وأقل (اقتصادي)",
  "2.0L (قياسي)",
  "2.5L (متوسط)",
  "3.0L (قوي)",
  "3.5L فأكثر (V6/V8)",
  "محرك كهربائي بالكامل EV",
];

export const carDatabase: Record<string, CarBrandItem> = {
  hyundai: {
    id: "hyundai",
    nameAr: "هيونداي",
    nameEn: "Hyundai",
    models: [
      { ar: "أفانتي / النترا", en: "Elantra / Avante" },
      { ar: "سوناتا", en: "Sonata" },
      { ar: "توسان", en: "Tucson" },
      { ar: "سنتافي", en: "Santa Fe" },
      { ar: "أكسنت", en: "Accent" },
      { ar: "جينيسيس", en: "Genesis" },
      { ar: "كريتا", en: "Creta" },
      { ar: "جراند سنتافي", en: "Grand Santa Fe" },
      { ar: "H1 فان / باص", en: "H1" },
    ],
  },
  kia: {
    id: "kia",
    nameAr: "كيا",
    nameEn: "Kia",
    models: [
      { ar: "سيراتو / فوريتي", en: "Cerato / Forte" },
      { ar: "سبورتاج", en: "Sportage" },
      { ar: "سورينتو", en: "Sorento" },
      { ar: "ريو", en: "Rio" },
      { ar: "أوبتيما / K5", en: "Optima / K5" },
      { ar: "كادينزا / K7", en: "Cadenza / K7" },
      { ar: "بيكانتو / مورنينغ", en: "Picanto / Morning" },
      { ar: "كارنيفال", en: "Carnival" },
    ],
  },
  toyota: {
    id: "toyota",
    nameAr: "تويوتا",
    nameEn: "Toyota",
    models: [
      { ar: "كورولا", en: "Corolla" },
      { ar: "كامري", en: "Camry" },
      { ar: "راف 4 (RAV4)", en: "RAV4" },
      { ar: "لاند كروزر", en: "Land Cruiser" },
      { ar: "برادو", en: "Prado" },
      { ar: "ياريس", en: "Yaris" },
      { ar: "هايلوكس", en: "Hilux" },
      { ar: "فورتشنر", en: "Fortuner" },
      { ar: "أفالون", en: "Avalon" },
      { ar: "بريوس (هايبرد)", en: "Prius" },
    ],
  },
  nissan: {
    id: "nissan",
    nameAr: "نيسان",
    nameEn: "Nissan",
    models: [
      { ar: "صني", en: "Sunny" },
      { ar: "التيما", en: "Altima" },
      { ar: "قشقاي", en: "Qashqai" },
      { ar: "باترول", en: "Patrol" },
      { ar: "إكس تريل (X-Trail)", en: "X-Trail" },
      { ar: "ميكرا / مارش", en: "Micra" },
      { ar: "ماكسيما", en: "Maxima" },
      { ar: "باثفايندر", en: "Pathfinder" },
      { ar: "تيدا", en: "Tiida" },
    ],
  },
  mercedes: {
    id: "mercedes",
    nameAr: "مرسيدس بنز",
    nameEn: "Mercedes-Benz",
    models: [
      { ar: "C-Class (C200/C300)", en: "C-Class" },
      { ar: "E-Class (E200/E300)", en: "E-Class" },
      { ar: "S-Class", en: "S-Class" },
      { ar: "G-Class / جيب مرسيدس", en: "G-Class" },
      { ar: "GLC", en: "GLC" },
      { ar: "GLE", en: "GLE" },
      { ar: "A-Class", en: "A-Class" },
      { ar: "CLA", en: "CLA" },
      { ar: "لف / بطة / شبح (كلاسيك)", en: "Classic W123/W124/W140" },
    ],
  },
  bmw: {
    id: "bmw",
    nameAr: "بي إم دبليو",
    nameEn: "BMW",
    models: [
      { ar: "الفئة الثالثة (3 Series)", en: "3 Series" },
      { ar: "الفئة الخامسة (5 Series)", en: "5 Series" },
      { ar: "الفئة السابعة (7 Series)", en: "7 Series" },
      { ar: "X5", en: "X5" },
      { ar: "X6", en: "X6" },
      { ar: "X3", en: "X3" },
      { ar: "الفئة الرابعة (4 Series)", en: "4 Series" },
    ],
  },
  volkswagen: {
    id: "volkswagen",
    nameAr: "فولكس فاجن",
    nameEn: "Volkswagen",
    models: [
      { ar: "غولف (Golf)", en: "Golf" },
      { ar: "باسات (Passat)", en: "Passat" },
      { ar: "تيجوان (Tiguan)", en: "Tiguan" },
      { ar: "جيتا (Jetta)", en: "Jetta" },
      { ar: "بولو (Polo)", en: "Polo" },
      { ar: "طوارق (Touareg)", en: "Touareg" },
      { ar: "ID.4 / ID.6 (كهرباء)", en: "ID.4 / ID.6" },
    ],
  },
  audi: {
    id: "audi",
    nameAr: "أودي",
    nameEn: "Audi",
    models: [
      { ar: "A4", en: "A4" },
      { ar: "A6", en: "A6" },
      { ar: "Q7", en: "Q7" },
      { ar: "Q5", en: "Q5" },
      { ar: "A3", en: "A3" },
      { ar: "A8", en: "A8" },
      { ar: "Q8 / e-tron", en: "Q8" },
    ],
  },
  mazda: {
    id: "mazda",
    nameAr: "مازدا",
    nameEn: "Mazda",
    models: [
      { ar: "مازدا 3", en: "Mazda 3" },
      { ar: "مازدا 6", en: "Mazda 6" },
      { ar: "CX-5", en: "CX-5" },
      { ar: "CX-9", en: "CX-9" },
      { ar: "CX-30", en: "CX-30" },
    ],
  },
  mitsubishi: {
    id: "mitsubishi",
    nameAr: "ميتسوبيشي",
    nameEn: "Mitsubishi",
    models: [
      { ar: "لانسر (بطة / قرش)", en: "Lancer" },
      { ar: "باجيرو", en: "Pajero" },
      { ar: "أوتلاندر", en: "Outlander" },
      { ar: "L200 بيك أب", en: "L200" },
      { ar: "إكليبس كروس", en: "Eclipse Cross" },
      { ar: "أتراج", en: "Attrage" },
    ],
  },
  peugeot: {
    id: "peugeot",
    nameAr: "بيجو",
    nameEn: "Peugeot",
    models: [
      { ar: "206 / 207 / 208", en: "206 / 207 / 208" },
      { ar: "307 / 308", en: "307 / 308" },
      { ar: "3008", en: "3008" },
      { ar: "5008", en: "5008" },
      { ar: "508", en: "508" },
      { ar: "405 / 406 (كلاسيك)", en: "405 / 406" },
    ],
  },
  renault: {
    id: "renault",
    nameAr: "رينو",
    nameEn: "Renault",
    models: [
      { ar: "ميجان", en: "Megane" },
      { ar: "كليو", en: "Clio" },
      { ar: "داستر", en: "Duster" },
      { ar: "سيمبول / لوجان", en: "Symbol / Logan" },
      { ar: "كوليوس", en: "Koleos" },
    ],
  },
  chevrolet: {
    id: "chevrolet",
    nameAr: "شيفروليه",
    nameEn: "Chevrolet",
    models: [
      { ar: "أفيو", en: "Aveo" },
      { ar: "أوبترا", en: "Optra" },
      { ar: "كروز", en: "Cruze" },
      { ar: "تاهو / سوبربان", en: "Tahoe" },
      { ar: "كابتيفا", en: "Captiva" },
      { ar: "ماليبو", en: "Malibu" },
      { ar: "سيلفرادو", en: "Silverado" },
    ],
  },
  ford: {
    id: "ford",
    nameAr: "فورد",
    nameEn: "Ford",
    models: [
      { ar: "فوكس", en: "Focus" },
      { ar: "فيوجن", en: "Fusion" },
      { ar: "إكسبلورر", en: "Explorer" },
      { ar: "F-150", en: "F-150" },
      { ar: "موستانج", en: "Mustang" },
      { ar: "إيدج", en: "Edge" },
    ],
  },
  byd: {
    id: "byd",
    nameAr: "بي واي دي (BYD)",
    nameEn: "BYD",
    models: [
      { ar: "سونغ بلس (Song Plus EV/DM-i)", en: "Song Plus" },
      { ar: "هان (Han EV)", en: "Han" },
      { ar: "تانغ (Tang)", en: "Tang" },
      { ar: "كين بلس (Qin Plus)", en: "Qin Plus" },
      { ar: "سيجال (Seagull)", en: "Seagull" },
      { ar: "سيل (Seal)", en: "Seal" },
      { ar: "F3 (بنزين)", en: "F3" },
    ],
  },
  changan: {
    id: "changan",
    nameAr: "شانجان",
    nameEn: "Changan",
    models: [
      { ar: "CS75 Plus", en: "CS75 Plus" },
      { ar: "CS35 Plus", en: "CS35 Plus" },
      { ar: "CS85 / CS95", en: "CS85 / CS95" },
      { ar: "UNI-K / UNI-T / UNI-V", en: "UNI Series" },
      { ar: "إيدو بلس (Eado Plus)", en: "Eado" },
    ],
  },
  geely: {
    id: "geely",
    nameAr: "جيلي",
    nameEn: "Geely",
    models: [
      { ar: "كولراي (Coolray)", en: "Coolray" },
      { ar: "مونجارو (Monjaro)", en: "Monjaro" },
      { ar: "أوكافانجو (Okavango)", en: "Okavango" },
      { ar: "إمجراند (Emgrand)", en: "Emgrand" },
      { ar: "توغيلا (Tugella)", en: "Tugella" },
    ],
  },
  suzuki: {
    id: "suzuki",
    nameAr: "سوزوكي",
    nameEn: "Suzuki",
    models: [
      { ar: "سويفت", en: "Swift" },
      { ar: "فيتارا / جراند فيتارا", en: "Vitara" },
      { ar: "جيمني (Jimny)", en: "Jimny" },
      { ar: "ديزاير", en: "Dzire" },
      { ar: "ماروتي / ألتو", en: "Alto / Maruti" },
      { ar: "سوزوكي شاحنة صغيرة (طنية)", en: "Carry Mini Truck" },
    ],
  },
  chery: {
    id: "chery",
    nameAr: "شيري",
    nameEn: "Chery",
    models: [
      { ar: "تيجو 7 / تيجو 8 برو", en: "Tiggo 7 / 8" },
      { ar: "تيجو 4 برو", en: "Tiggo 4" },
      { ar: "أريزو 6 / أريزو 8", en: "Arrizo 6 / 8" },
      { ar: "QQ / تيجو قديم", en: "QQ" },
    ],
  },
  other_brands: {
    id: "other_brands",
    nameAr: "ماركة أخرى",
    nameEn: "Other Brand",
    models: [
      { ar: "موديل آخر", en: "Other Model" },
    ],
  },
};