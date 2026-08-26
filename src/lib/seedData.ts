import { createClient } from "./supabase";

// مكتبة صور حقيقية ملتقطة بكاميرات الهاتف ومن واقع أسواق وحراجات المستعمل
const AUTHENTIC_USED_GALLERIES = {
  cars: [
    // مجموعة سيارات مستعملة حقيقية بالشارع والمواقف
    "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&auto=format&fit=crop&q=60",
  ],
  realestate: [
    // شقق وغرف وعقارات مسكونة وتصوير واقعي
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1502005229762-ee1b2b8ab98f?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&auto=format&fit=crop&q=60",
  ],
  electronics: [
    // هواتف وحواسيب وأجهزة على طاولات عمل مستعملة
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1563770660941-20978e870e26?w=800&auto=format&fit=crop&q=60",
  ],
  furniture: [
    // أثاث وكنب وغرف حقيقية مستخدمة
    "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=800&auto=format&fit=crop&q=60",
  ],
  other: [
    // أدوات، ساعات، قطع غيار ومستلزمات مستعملة
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=800&auto=format&fit=crop&q=60",
  ]
};

const SYRIAN_CITIES = [
  "دمشق", "ريف دمشق", "حلب", "حمص", "اللاذقية", "حماة", "طرطوس", "إدلب", "دير الزور", "درعا"
];

const CAR_MODELS = [
  { brand: "تويوتا", models: ["كورولا", "كامري", "راف 4", "لاند كروزر", "هايلوكس"] },
  { brand: "هيونداي", models: ["أفانتي / النترا", "سوناتا", "توسان", "سنتافي", "أكسنت"] },
  { brand: "كيا", models: ["سيراتو", "سبورتاج", "سورينتو", "ريو"] },
  { brand: "مرسيدس بنز", models: ["C200", "E240", "S350", "Actros"] },
  { brand: "بي إم دبليو", models: ["الفئة 3", "الفئة 5", "X5"] },
  { brand: "بي واي دي (BYD)", models: ["Song Plus", "Han EV", "Qin Plus"] }
];

const REAL_ESTATE_TYPES = [
  { title: "شقة للبيع", rooms: ["2+1", "3+1", "4+1", "دوبلكس"], areas: [90, 120, 150, 180, 220] },
  { title: "شقة للإيجار", rooms: ["1+1", "2+1", "3+1"], areas: [65, 85, 110, 140] },
  { title: "محل تجاري للبيع", rooms: ["مساحة مفتوحة"], areas: [35, 50, 80, 120] },
  { title: "مزرعة وفيلا مستقلة", rooms: ["4+1", "5+2"], areas: [300, 500, 1200] }
];

const ELECTRONIC_ITEMS = [
  { title: "Apple iPhone", models: ["13 Pro Max", "14 Pro", "15 Pro Max", "11 Pro"] },
  { title: "Samsung Galaxy", models: ["S22 Ultra", "S23 Ultra", "A54 5G"] },
  { title: "لابتوب قيمنق", models: ["ASUS ROG", "Lenovo Legion", "Dell Alienware"] },
  { title: "PlayStation", models: ["PlayStation 5", "PlayStation 4 Pro"] }
];

// دالة ذكية لاختيار من 4 إلى 6 صور عشوائية غير مكررة
function getRandomImageGallery(sourceArray: string[]): string[] {
  const count = Math.floor(Math.random() * 3) + 4; // يولد عشوائياً 4 أو 5 أو 6
  const shuffled = [...sourceArray].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

export async function generate200Listings(userId?: string) {
  const supabase = createClient();
  if (!supabase) throw new Error("Supabase client not initialized");

  const listings = [];

  for (let i = 1; i <= 200; i++) {
    const typePicker = i % 4;
    const city = SYRIAN_CITIES[Math.floor(Math.random() * SYRIAN_CITIES.length)];
    const priceCurrency = i % 3 === 0 ? "USD" : i % 3 === 1 ? "TL" : "SYP";

    if (typePicker === 0) {
      // 1. سيارات ومركبات (4 إلى 6 صور لكل إعلان)
      const car = CAR_MODELS[Math.floor(Math.random() * CAR_MODELS.length)];
      const model = car.models[Math.floor(Math.random() * car.models.length)];
      const year = String(2000 + Math.floor(Math.random() * 24));
      const km = (Math.floor(Math.random() * 25) + 3) * 10000;
      const price = priceCurrency === "USD" ? (Math.floor(Math.random() * 18) + 4) * 1000 : (Math.floor(Math.random() * 400) + 150) * 1000;
      const gallery = getRandomImageGallery(AUTHENTIC_USED_GALLERIES.cars);

      listings.push({
        user_id: userId || null,
        title: `${car.brand} ${model} موديل ${year} خالية العلام وممتازة`,
        description: `سيارة ${car.brand} ${model} سنة ${year}، محرك وجير بحالة الوكالة، عداد ${km.toLocaleString()} كم، فحص كامل خالية من الحوادث وبخ نظافة خفيف جداً، دولايب جديدة ومكيف شغال بارد وساخن. تواجد ${city}.`,
        price: price,
        category: "سيارات ومركبات",
        city: city,
        images: gallery,
        specs: {
          currency: priceCurrency,
          brand: car.brand,
          model: model,
          year: year,
          mileage: km,
          transmission: i % 2 === 0 ? "أوتوماتيك" : "عادي",
          fuelType: i % 4 === 0 ? "ديزل" : "بنزين",
          itemCondition: "مستعمل بحالة الوكالة",
          isNegotiable: true,
          isExchange: i % 3 === 0,
          contactName: "أبو أحمد السوري",
          phone: "0991234567"
        },
        created_at: new Date(Date.now() - Math.floor(Math.random() * 1000000000)).toISOString()
      });
    } else if (typePicker === 1) {
      // 2. عقارات وأملاك (4 إلى 6 صور لكل إعلان)
      const re = REAL_ESTATE_TYPES[Math.floor(Math.random() * REAL_ESTATE_TYPES.length)];
      const room = re.rooms[Math.floor(Math.random() * re.rooms.length)];
      const area = re.areas[Math.floor(Math.random() * re.areas.length)];
      const price = priceCurrency === "USD" ? (Math.floor(Math.random() * 50) + 15) * 1000 : (Math.floor(Math.random() * 800) + 200) * 1000;
      const gallery = getRandomImageGallery(AUTHENTIC_USED_GALLERIES.realestate);

      listings.push({
        user_id: userId || null,
        title: `${re.title} ${room} مساحة ${area} م² إكساء ديلوكس في ${city}`,
        description: `${re.title} بموقع متميز قريب من الخدمات والشارع العام، طابق ثاني، إكساء سوبر ديلوكس، بناء مجهز بمصعد وطاقة شمسية راكبة بالكامل، جاهزة للسكن والتسليم الفوري.`,
        price: price,
        category: "عقارات وأملاك",
        city: city,
        images: gallery,
        specs: {
          currency: priceCurrency,
          rooms: room,
          areaSize: area,
          furnishing: i % 2 === 0 ? "مفروش بالكامل" : "غير مفروش",
          itemCondition: "جاهز للسكن الفوري",
          isNegotiable: true,
          contactName: "مكتب الأمانة العقاري",
          phone: "0944123890"
        },
        created_at: new Date(Date.now() - Math.floor(Math.random() * 1000000000)).toISOString()
      });
    } else if (typePicker === 2) {
      // 3. إلكترونيات وموبايل (4 إلى 6 صور لكل إعلان)
      const el = ELECTRONIC_ITEMS[Math.floor(Math.random() * ELECTRONIC_ITEMS.length)];
      const model = el.models[Math.floor(Math.random() * el.models.length)];
      const price = priceCurrency === "USD" ? (Math.floor(Math.random() * 90) + 15) * 10 : (Math.floor(Math.random() * 20000) + 5000);
      const gallery = getRandomImageGallery(AUTHENTIC_USED_GALLERIES.electronics);

      listings.push({
        user_id: userId || null,
        title: `${el.title} ${model} مستعمل نظيف جداً مع الكرتونة`,
        description: `جهاز ${el.title} ${model} أصلي مستخدم بعناية فائقة، البطارية ممتازة 89%، خالي من أي صيانة أو خدوش بالشاشة، مع كابل الشحن والكرتونة الأصلية. البيع بداعي التحديث.`,
        price: price,
        category: "إلكترونيات وموبايل",
        city: city,
        images: gallery,
        specs: {
          currency: priceCurrency,
          brand: el.title,
          model: model,
          itemCondition: "مستعمل نظيف جداً",
          isNegotiable: true,
          contactName: "سامر للإلكترونيات",
          phone: "0933567890"
        },
        created_at: new Date(Date.now() - Math.floor(Math.random() * 1000000000)).toISOString()
      });
    } else {
      // 4. أثاث ومفروشات ومنوعات (4 إلى 6 صور لكل إعلان)
      const price = priceCurrency === "USD" ? (Math.floor(Math.random() * 40) + 5) * 10 : (Math.floor(Math.random() * 8000) + 1500);
      const gallery = getRandomImageGallery(AUTHENTIC_USED_GALLERIES.furniture);

      listings.push({
        user_id: userId || null,
        title: `طقم صالون تركي كلاسيك خشب زان قماش شامواه 8 مقاعد`,
        description: `طقم صالون وكنبايات تركي أصلي خشب زان ثقيل مع طاولات الوسط، استخدام خفيف جداً بدون أي هبوط بالإسفنج أو عيوب بالأقمشة، بداعي الانتقال في ${city}.`,
        price: price,
        category: "أثاث ومفروشات",
        city: city,
        images: gallery,
        specs: {
          currency: priceCurrency,
          itemCondition: "مستعمل بحالة ممتازة",
          isNegotiable: true,
          contactName: "أبو محمود",
          phone: "0955678123"
        },
        created_at: new Date(Date.now() - Math.floor(Math.random() * 1000000000)).toISOString()
      });
    }
  }

  // إرسال البيانات بدفعات مجدولة
  const batchSize = 50;
  for (let b = 0; b < listings.length; b += batchSize) {
    const batch = listings.slice(b, b + batchSize);
    const { error } = await supabase.from("listings").insert(batch);
    if (error) throw error;
  }

  return true;
}

export async function deleteAllDummyListings() {
  const supabase = createClient();
  if (!supabase) throw new Error("Supabase client not initialized");

  const { error } = await supabase
    .from("listings")
    .delete()
    .neq("id", "00000000-0000-0000-0000-000000000000");

  if (error) throw error;
  return true;
}