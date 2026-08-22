export interface CarModelItem {
  ar: string;
  en: string;
  engines?: string[];
}

export interface CarBrandItem {
  id: string;
  nameAr: string;
  nameEn: string;
  models: CarModelItem[];
}

export const privateCarsDatabase: Record<string, CarBrandItem> = {
  // ياباني
  toyota: {
    id: "toyota", nameAr: "تويوتا (Toyota)", nameEn: "Toyota",
    models: [
      { ar: "كورولا (Corolla)", en: "Corolla" },
      { ar: "كامري (Camry)", en: "Camry" },
      { ar: "ياريس (Yaris)", en: "Yaris" },
      { ar: "لاند كروزر (Land Cruiser)", en: "Land Cruiser" },
      { ar: "برادو (Prado)", en: "Prado" },
      { ar: "راڤ4 (RAV4)", en: "RAV4" },
      { ar: "هيلوكس (Hilux)", en: "Hilux" },
      { ar: "كرسيدا (Cressida)", en: "Cressida" },
      { ar: "سوبرا (Supra)", en: "Supra" },
      { ar: "موديل آخر", en: "Other" }
    ]
  },
  nissan: {
    id: "nissan", nameAr: "نيسان (Nissan)", nameEn: "Nissan",
    models: [
      { ar: "صني (Sunny)", en: "Sunny" },
      { ar: "باترول (Patrol)", en: "Patrol" },
      { ar: "ألتيما (Altima)", en: "Altima" },
      { ar: "ماكسيما (Maxima)", en: "Maxima" },
      { ar: "قشقاي (Qashqai)", en: "Qashqai" },
      { ar: "تيدا (Tiida)", en: "Tiida" },
      { ar: "موديل آخر", en: "Other" }
    ]
  },
  honda: {
    id: "honda", nameAr: "هوندا (Honda)", nameEn: "Honda",
    models: [
      { ar: "سيفيك (Civic)", en: "Civic" },
      { ar: "أكورد (Accord)", en: "Accord" },
      { ar: "CR-V", en: "CR-V" },
      { ar: "موديل آخر", en: "Other" }
    ]
  },
  mazda: {
    id: "mazda", nameAr: "مازدا (Mazda)", nameEn: "Mazda",
    models: [
      { ar: "مازدا 3 (Mazda 3)", en: "Mazda 3" },
      { ar: "مازدا 6 (Mazda 6)", en: "Mazda 6" },
      { ar: "CX-5 / CX-9", en: "CX Series" },
      { ar: "مازدا 323 / 929 (قديم)", en: "Classic Mazda" },
      { ar: "موديل آخر", en: "Other" }
    ]
  },
  mitsubishi: {
    id: "mitsubishi", nameAr: "ميتسوبيشي (Mitsubishi)", nameEn: "Mitsubishi",
    models: [
      { ar: "لانسر (Lancer)", en: "Lancer" },
      { ar: "باجيرو (Pajero)", en: "Pajero" },
      { ar: "أوتلاندر (Outlander)", en: "Outlander" },
      { ar: "موديل آخر", en: "Other" }
    ]
  },
  suzuki: {
    id: "suzuki", nameAr: "سوزوكي (Suzuki)", nameEn: "Suzuki",
    models: [
      { ar: "سويفت (Swift)", en: "Swift" },
      { ar: "جيمني (Jimny)", en: "Jimny" },
      { ar: "جاند فيتارا (Grand Vitara)", en: "Vitara" },
      { ar: "موديل آخر", en: "Other" }
    ]
  },

  // كوري
  hyundai: {
    id: "hyundai", nameAr: "هيونداي (Hyundai)", nameEn: "Hyundai",
    models: [
      { ar: "أكسنت (Accent)", en: "Accent" },
      { ar: "أكسنت إيرا (Accent Era)", en: "Accent Era" },
      { ar: "إلانترا (Elantra)", en: "Elantra" },
      { ar: "سوناتا (Sonata)", en: "Sonata" },
      { ar: "توسان (Tucson)", en: "Tucson" },
      { ar: "سانتافيه (Santa Fe)", en: "Santa Fe" },
      { ar: "ستاركس / H-1", en: "H-1" },
      { ar: "موديل آخر", en: "Other" }
    ]
  },
  kia: {
    id: "kia", nameAr: "كيا (Kia)", nameEn: "Kia",
    models: [
      { ar: "سيراتو / فورتي (Cerato)", en: "Cerato" },
      { ar: "ريو (Rio)", en: "Rio" },
      { ar: "أوبتيما / K5", en: "K5" },
      { ar: "سبورتاج (Sportage)", en: "Sportage" },
      { ar: "سورينتو (Sorento)", en: "Sorento" },
      { ar: "بيكانتو (Picanto)", en: "Picanto" },
      { ar: "موديل آخر", en: "Other" }
    ]
  },
  daewoo: {
    id: "daewoo", nameAr: "دايو (Daewoo)", nameEn: "Daewoo",
    models: [
      { ar: "لانوس (Lanos)", en: "Lanos" },
      { ar: "نوبيرا (Nubira)", en: "Nubira" },
      { ar: "سيلو / ماتيز (Cielo/Matiz)", en: "Cielo" },
      { ar: "موديل آخر", en: "Other" }
    ]
  },

  // ألماني وأوروبي
  mercedes: {
    id: "mercedes", nameAr: "مرسيدس بنز (Mercedes-Benz)", nameEn: "Mercedes",
    models: [
      { ar: "الفئة C (C-Class)", en: "C-Class" },
      { ar: "الفئة E (E-Class)", en: "E-Class" },
      { ar: "الفئة S (S-Class)", en: "S-Class" },
      { ar: "مرسيدس لف / شبح (W123/W124/W140)", en: "Classic" },
      { ar: "G-Class / SUV", en: "SUV" },
      { ar: "فيتو / سبرينتر", en: "Vito" },
      { ar: "موديل آخر", en: "Other" }
    ]
  },
  bmw: {
    id: "bmw", nameAr: "بي إم دبليو (BMW)", nameEn: "BMW",
    models: [
      { ar: "الفئة الثالثة (3 Series / E30 / E36 / E46 / F30)", en: "3 Series" },
      { ar: "الفئة الخامسة (5 Series / E34 / E39 / E60)", en: "5 Series" },
      { ar: "الفئة السابعة (7 Series)", en: "7 Series" },
      { ar: "سلسلة X (X1, X3, X5, X6)", en: "X Series" },
      { ar: "موديل آخر", en: "Other" }
    ]
  },
  volkswagen: {
    id: "volkswagen", nameAr: "فولكس فاجن (Volkswagen)", nameEn: "Volkswagen",
    models: [
      { ar: "جولف (Golf)", en: "Golf" },
      { ar: "باسات (Passat)", en: "Passat" },
      { ar: "جيتا (Jetta)", en: "Jetta" },
      { ar: "بولو (Polo)", en: "Polo" },
      { ar: "كادي (Caddy)", en: "Caddy" },
      { ar: "موديل آخر", en: "Other" }
    ]
  },
  audi: {
    id: "audi", nameAr: "أودي (Audi)", nameEn: "Audi",
    models: [
      { ar: "A3 / A4 / A6 / A8", en: "A Series" },
      { ar: "Q3 / Q5 / Q7 / Q8", en: "Q Series" },
      { ar: "موديل آخر", en: "Other" }
    ]
  },
  renault: {
    id: "renault", nameAr: "رينو (Renault)", nameEn: "Renault",
    models: [
      { ar: "كليو (Clio)", en: "Clio" },
      { ar: "ميجان (Megane)", en: "Megane" },
      { ar: "سيمبول / لوجان", en: "Symbol" },
      { ar: "داستر (Duster)", en: "Duster" },
      { ar: "موديل آخر", en: "Other" }
    ]
  },
  peugeot: {
    id: "peugeot", nameAr: "بيجو (Peugeot)", nameEn: "Peugeot",
    models: [
      { ar: "206 / 207 / 208", en: "200 Series" },
      { ar: "301 / 307 / 308", en: "300 Series" },
      { ar: "504 / 505 (كلاسيك)", en: "Classic" },
      { ar: "3008 / 5008", en: "SUV" },
      { ar: "موديل آخر", en: "Other" }
    ]
  },
  fiat: {
    id: "fiat", nameAr: "فيات / توفاش (Fiat / Tofaş)", nameEn: "Fiat",
    models: [
      { ar: "توفاش شاهين / دوغان (Tofaş Şahin/Doğan)", en: "Sahin" },
      { ar: "ألبيانو / البيا (Albea)", en: "Albea" },
      { ar: "دوبلو (Doblo)", en: "Doblo" },
      { ar: "إيجيا / تيبو (Egea/Tipo)", en: "Egea" },
      { ar: "فيورينو (Fiorino)", en: "Fiorino" },
      { ar: "موديل آخر", en: "Other" }
    ]
  },
  skoda: {
    id: "skoda", nameAr: "سكودا (Skoda)", nameEn: "Skoda",
    models: [
      { ar: "أوكتافيا (Octavia)", en: "Octavia" },
      { ar: "سوبيرب (Superb)", en: "Superb" },
      { ar: "فابيا (Fabia)", en: "Fabia" },
      { ar: "موديل آخر", en: "Other" }
    ]
  },

  // أمريكي
  chevrolet: {
    id: "chevrolet", nameAr: "شيفروليه (Chevrolet)", nameEn: "Chevrolet",
    models: [
      { ar: "أفيو (Aveo)", en: "Aveo" },
      { ar: "أوبترا (Optra)", en: "Optra" },
      { ar: "كابرس / ماليبو", en: "Caprice/Malibu" },
      { ar: "تاهو / سبوربان", en: "Tahoe" },
      { ar: "كامارو / كورفيت", en: "Camaro" },
      { ar: "موديل آخر", en: "Other" }
    ]
  },
  ford: {
    id: "ford", nameAr: "فورد (Ford)", nameEn: "Ford",
    models: [
      { ar: "ترانزيت كونيكت (Transit Connect)", en: "Connect" },
      { ar: "فوكس (Focus)", en: "Focus" },
      { ar: "فيستا (Fiesta)", en: "Fiesta" },
      { ar: "كراون فيكتوريا / موستانج", en: "Mustang" },
      { ar: "F-150 / إكسبلورر", en: "F-150" },
      { ar: "موديل آخر", en: "Other" }
    ]
  },
  dodge: {
    id: "dodge", nameAr: "دودج / جيب (Dodge / Jeep)", nameEn: "Dodge",
    models: [
      { ar: "تشارجر / تشالنجر", en: "Charger" },
      { ar: "جيب جراند شيروكي / رانجلر", en: "Jeep" },
      { ar: "موديل آخر", en: "Other" }
    ]
  },

  // صيني
  chery: {
    id: "chery", nameAr: "شيري (Chery)", nameEn: "Chery",
    models: [
      { ar: "تيجو (Tiggo)", en: "Tiggo" },
      { ar: "أريزو (Arrizo)", en: "Arrizo" },
      { ar: "شيري كيو كيو (QQ)", en: "QQ" },
      { ar: "موديل آخر", en: "Other" }
    ]
  },
  geely: {
    id: "geely", nameAr: "جيلي (Geely)", nameEn: "Geely",
    models: [
      { ar: "إمجراند (Emgrand)", en: "Emgrand" },
      { ar: "كولراي / توجيلا", en: "Coolray" },
      { ar: "موديل آخر", en: "Other" }
    ]
  },
  byd: {
    id: "byd", nameAr: "بي واي دي (BYD)", nameEn: "BYD",
    models: [
      { ar: "BYD F3", en: "F3" },
      { ar: "BYD Tang / Han / Song (كهرباء)", en: "EV Series" },
      { ar: "موديل آخر", en: "Other" }
    ]
  },
  mg: {
    id: "mg", nameAr: "إم جي (MG)", nameEn: "MG",
    models: [
      { ar: "MG 5 / MG 6", en: "Sedan" },
      { ar: "MG ZS / HS / RX5", en: "SUV" },
      { ar: "موديل آخر", en: "Other" }
    ]
  },
  changan: {
    id: "changan", nameAr: "شانجان (Changan)", nameEn: "Changan",
    models: [
      { ar: "إيدو (Eado)", en: "Eado" },
      { ar: "السلسلة CS (CS35, CS75, CS95)", en: "CS Series" },
      { ar: "موديل آخر", en: "Other" }
    ]
  },

  // تركية وماركات محلية
  togg: {
    id: "togg", nameAr: "توغ (TOGG - كهربائية تركية)", nameEn: "TOGG",
    models: [
      { ar: "T10X", en: "T10X" },
      { ar: "T10F", en: "T10F" }
    ]
  },
  syrian_sham: {
    id: "syrian_sham", nameAr: "سيارة شام / إمكو (Sham / Khodro)", nameEn: "Sham",
    models: [
      { ar: "شام (Sham)", en: "Sham" },
      { ar: "سامند (Samand)", en: "Samand" },
      { ar: "شام جديدة / أوتوماتيك", en: "New Sham" }
    ]
  },
  other_global_cars: {
    id: "other_global_cars", nameAr: "ماركات أخرى (سوبارو، لاند روفر، بيستورن...)", nameEn: "Other Global",
    models: [
      { ar: "ماركة أخرى غير مدرجة", en: "Other" }
    ]
  }
};