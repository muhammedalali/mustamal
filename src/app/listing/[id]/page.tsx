"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowRight,
  MapPin,
  Phone,
  MessageCircle,
  Share2,
  Heart,
  ShieldCheck,
  Calendar,
  User,
  Plus,
  ChevronLeft,
  ChevronRight,
  Flame,
  Star,
  Sparkles,
  SearchX,
  Maximize2,
  X,
  AlertCircle,
  Tag,
  Clock
} from "lucide-react";
import { createClient } from "@/lib/supabase";

export default function ListingDetailPage() {
  const params = useParams();
  const listingId = Array.isArray(params.id) ? params.id[0] : params.id;

  const [listing, setListing] = useState<any>(null);
  const [seller, setSeller] = useState<any>(null);
  const [similarListings, setSimilarListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    async function fetchListingAndSimilar() {
      if (!listingId) return;

      try {
        setLoading(true);
        const supabase = createClient();
        if (!supabase) return;

        // 1. جلب الإعلان
        const { data: itemData, error: itemError } = await supabase
          .from("listings")
          .select("*")
          .eq("id", listingId)
          .single();

        if (itemData && !itemError) {
          setListing(itemData);

          // 2. جلب بيانات البائع
          if (itemData.user_id) {
            const { data: userData } = await supabase
              .from("profiles")
              .select("*")
              .eq("id", itemData.user_id)
              .single();
            if (userData) setSeller(userData);
          }

          // 3. جلب إعلانات مشابهة
          const { data: similarData } = await supabase
            .from("listings")
            .select("*")
            .eq("category", itemData.category)
            .neq("id", listingId)
            .limit(4);

          if (similarData) {
            setSimilarListings(similarData);
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchListingAndSimilar();

    // التحقق من المفضلة
    const savedFavs = localStorage.getItem("favorites");
    if (savedFavs && listingId) {
      try {
        const parsed = JSON.parse(savedFavs);
        setIsFavorite(parsed.includes(listingId));
      } catch (e) {}
    }
  }, [listingId]);

  const toggleFavorite = () => {
    if (!listingId) return;
    const savedFavs = localStorage.getItem("favorites");
    let favList: string[] = savedFavs ? JSON.parse(savedFavs) : [];
    if (favList.includes(listingId)) {
      favList = favList.filter((id) => id !== listingId);
      setIsFavorite(false);
    } else {
      favList.push(listingId);
      setIsFavorite(true);
    }
    localStorage.setItem("favorites", JSON.stringify(favList));
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: listing?.title || "سوق المستعمل",
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const images =
    listing?.images && listing.images.length > 0
      ? listing.images
      : ["https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&auto=format&fit=crop&q=60"];

  const badge = listing?.badge || "none";

  return (
    <div dir="rtl" className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans pb-24 antialiased selection:bg-[#00aaff] selection:text-white">
      
      {/* 1. الهيدر العلوي */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
              title="العودة للرئيسية"
            >
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link href="/" className="flex items-center">
              <img
                src="/logo.png"
                alt="سوق المستعمل"
                className="h-10 sm:h-11 w-auto object-contain"
              />
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/profile"
              className="w-10 h-10 rounded-2xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 transition"
              title="الملف الشخصي"
            >
              <User className="w-5 h-5" />
            </Link>

            <Link
              href="/add-listing"
              className="h-10 px-4 rounded-xl bg-[#00aaff] hover:bg-[#0090d8] text-white text-xs font-black flex items-center gap-1.5 shadow-md shadow-[#00aaff]/20 transition"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">أضف إعلانك</span>
            </Link>
          </div>
        </div>
      </header>

      {/* 2. المحتوى الرئيسي */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 gap-3">
            <div className="relative flex items-center justify-center">
              <div className="w-20 h-20 rounded-full border-2 border-slate-100 border-t-[#00aaff] animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <img
                  src="/logo.png"
                  alt="تحميل"
                  className="w-10 h-10 object-contain opacity-80 animate-pulse pointer-events-none"
                />
              </div>
            </div>
            <span className="text-xs font-bold text-slate-400 animate-pulse">
              جاري تحميل تفاصيل الإعلان...
            </span>
          </div>
        ) : !listing ? (
          <div className="bg-white rounded-3xl p-16 text-center space-y-4 border border-slate-200 max-w-lg mx-auto mt-10">
            <SearchX className="w-12 h-12 text-slate-300 mx-auto" />
            <h2 className="text-base font-black text-slate-800">الإعلان غير موجود أو تمت إزالته</h2>
            <Link
              href="/"
              className="inline-block px-5 py-2.5 rounded-xl bg-[#00aaff] text-white text-xs font-black shadow-md shadow-[#00aaff]/20"
            >
              العودة للرئيسية
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* قسم الصور والوصف */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* شاشة العرض الرئيسية */}
                <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] bg-slate-950 rounded-3xl overflow-hidden shadow-sm group">
                  <img
                    src={images[activeImageIndex]}
                    alt={listing.title}
                    className="w-full h-full object-contain transition-all duration-300"
                  />

                  {/* شارة التمييز */}
                  {badge !== "none" && (
                    <div className="absolute top-4 right-4 z-10 flex items-center gap-1 text-xs font-black px-3 py-1 rounded-lg text-white shadow-md">
                      {badge === "urgent" && (
                        <span className="bg-rose-600 flex items-center gap-1 px-2.5 py-1 rounded-md">
                          <Flame className="w-4 h-4" />
                          <span>عاجل جداً</span>
                        </span>
                      )}
                      {badge === "featured" && (
                        <span className="bg-amber-500 flex items-center gap-1 px-2.5 py-1 rounded-md">
                          <Star className="w-4 h-4 fill-white" />
                          <span>إعلان مميز</span>
                        </span>
                      )}
                      {badge === "special_price" && (
                        <span className="bg-emerald-600 flex items-center gap-1 px-2.5 py-1 rounded-md">
                          <Sparkles className="w-4 h-4" />
                          <span>سعر لقطة</span>
                        </span>
                      )}
                    </div>
                  )}

                  {/* زر التكبير */}
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="absolute top-4 left-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition shadow-md"
                    title="تكبير الصورة"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>

                  {/* أسهم التنقل */}
                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => setActiveImageIndex((p) => (p === 0 ? images.length - 1 : p - 1))}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-slate-900 flex items-center justify-center shadow-lg transition"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveImageIndex((p) => (p === images.length - 1 ? 0 : p + 1))}
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-slate-900 flex items-center justify-center shadow-lg transition"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                    </>
                  )}

                  <div className="absolute bottom-3 left-3 bg-black/60 text-white text-xs font-black px-2.5 py-1 rounded-lg backdrop-blur-sm">
                    {activeImageIndex + 1} / {images.length}
                  </div>
                </div>

                {/* شريط المصغرات */}
                {images.length > 1 && (
                  <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
                    {images.map((img: string, idx: number) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveImageIndex(idx)}
                        className={`relative w-20 h-16 sm:w-24 sm:h-20 rounded-2xl overflow-hidden border-2 transition shrink-0 ${
                          activeImageIndex === idx ? "border-[#00aaff] scale-105 shadow-sm" : "border-transparent opacity-60 hover:opacity-100"
                        }`}
                      >
                        <img src={img} alt="thumb" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}

                {/* تفاصيل ووصف الإعلان */}
                <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-4">
                  <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
                    <Tag className="w-4 h-4 text-[#00aaff]" />
                    <span>وصف الإعلان والتفاصيل</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line font-medium">
                    {listing.description || "لا يوجد وصف إضافي لهذا الإعلان."}
                  </p>
                </div>

                {/* جدول المواصفات الفنية */}
                {listing.specs && Object.keys(listing.specs).length > 0 && (
                  <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-4">
                    <h3 className="text-sm font-black text-slate-900">المواصفات والبيانات الإضافية</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {Object.entries(listing.specs).map(([k, v]: [string, any]) => (
                        <div key={k} className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                          <span className="text-[10px] font-bold text-slate-400 block">{k}</span>
                          <span className="text-xs font-black text-slate-800 block mt-0.5">{String(v)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* إرشادات الأمان */}
                <div className="bg-amber-50/60 rounded-3xl p-5 border border-amber-200/60 space-y-2">
                  <div className="flex items-center gap-2 text-amber-800 text-xs font-black">
                    <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>إرشادات للتعامل الآمن</span>
                  </div>
                  <ul className="text-[11px] text-amber-700/90 font-medium space-y-1 pr-6 list-disc">
                    <li>تأكد من معاينة وفحص السلعة على أرض الواقع قبل إتمام الدفع.</li>
                    <li>لا تقم بتحويل أي مبالغ مالية أو عربون مسبقاً.</li>
                    <li>يُفضل دائماً الالتقاء في أماكن عامة وموثوقة لإتمام الصفقة.</li>
                  </ul>
                </div>

              </div>

              {/* اللوحة الجانبية: السعر والتواصل */}
              <div className="lg:col-span-4 space-y-5">
                
                {/* كرت السعر */}
                <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-4 shadow-2xs">
                  <div>
                    <span className="text-2xl sm:text-3xl font-black text-emerald-600 block">
                      {Number(listing.price || 0).toLocaleString()} {listing.specs?.currency || "USD"}
                    </span>
                    <h1 className="text-base sm:text-lg font-black text-slate-900 mt-2 leading-snug">
                      {listing.title}
                    </h1>
                  </div>

                  <div className="space-y-2 border-t border-slate-100 pt-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                      <MapPin className="w-4 h-4 text-[#00aaff]" />
                      <span>{listing.city} {listing.district ? `- ${listing.district}` : ""}</span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-400">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{new Date(listing.created_at).toLocaleDateString("ar-EG")}</span>
                      </span>
                      <span>القسم: {listing.category}</span>
                    </div>
                  </div>

                  {/* أزرار المفضلة والمشاركة */}
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={toggleFavorite}
                      className={`h-11 rounded-2xl border text-xs font-black flex items-center justify-center gap-1.5 transition ${
                        isFavorite
                          ? "bg-rose-50 border-rose-200 text-rose-600"
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isFavorite ? "fill-rose-600" : ""}`} />
                      <span>{isFavorite ? "في المفضلة" : "إضافة للمفضلة"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleShare}
                      className="h-11 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-black flex items-center justify-center gap-1.5 transition"
                    >
                      <Share2 className="w-4 h-4" />
                      <span>{copied ? "تم النسخ ✓" : "مشاركة"}</span>
                    </button>
                  </div>
                </div>

                {/* كرت البائع */}
                <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-4 shadow-2xs">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#00aaff] to-cyan-400 text-white flex items-center justify-center font-black text-lg shadow-md shadow-[#00aaff]/20 shrink-0">
                      {seller?.full_name?.charAt(0) || "U"}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-black text-sm text-slate-900">{seller?.full_name || "صاحب الإعلان"}</span>
                        {seller?.is_verified && (
                          <ShieldCheck className="w-4 h-4 text-blue-500" title="حساب موثق" />
                        )}
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 block">عضو موثوق في سوق المستعمل</span>
                    </div>
                  </div>

                  {listing.phone ? (
                    <div className="space-y-2.5 pt-2 border-t border-slate-100">
                      <a
                        href={`tel:${listing.phone}`}
                        className="w-full h-11 rounded-2xl bg-[#00aaff] hover:bg-[#0090d8] text-white text-xs font-black flex items-center justify-center gap-2 shadow-md shadow-[#00aaff]/20 transition"
                      >
                        <Phone className="w-4 h-4" />
                        <span>اتصال: {listing.phone}</span>
                      </a>

                      <a
                        href={`https://wa.me/${listing.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                          `مرحباً، أنا مهتم بإعلانك على سوق المستعمل: ${listing.title}`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full h-11 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-black flex items-center justify-center gap-2 shadow-md shadow-emerald-500/20 transition"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>مراسلة عبر واتساب</span>
                      </a>
                    </div>
                  ) : (
                    <div className="p-3 bg-slate-50 rounded-2xl text-center text-xs font-bold text-slate-400">
                      لم يتم إدراج رقم هاتف للتواصل
                    </div>
                  )}
                </div>

              </div>

            </div>

            {/* 3. إعلانات مشابهة */}
            {similarListings.length > 0 && (
              <div className="pt-8 border-t border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm sm:text-base font-black text-slate-900">إعلانات مشابهة قد تهمك</h3>
                  <Link href="/category/all" className="text-xs font-bold text-[#00aaff] hover:underline">
                    عرض المزيد
                  </Link>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {similarListings.map((sim) => (
                    <Link
                      key={sim.id}
                      href={`/listing/${sim.id}`}
                      className="bg-white rounded-2xl border border-slate-200 hover:border-[#00aaff] hover:shadow-md transition p-2 flex flex-col justify-between group"
                    >
                      <div className="w-full aspect-[4/3] bg-slate-100 rounded-xl overflow-hidden">
                        <img
                          src={sim.images?.[0] || "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=400"}
                          alt={sim.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="pt-2 space-y-1 text-center">
                        <span className="text-xs font-black text-emerald-600 block">
                          {Number(sim.price || 0).toLocaleString()} {sim.specs?.currency || "USD"}
                        </span>
                        <h4 className="text-xs font-bold text-slate-800 line-clamp-1 group-hover:text-[#00aaff]">
                          {sim.title}
                        </h4>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

          </div>
        )}
      </main>

      {/* 4. تكبير الصورة بملء الشاشة */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4">
          <button
            type="button"
            onClick={() => setIsModalOpen(false)}
            className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="relative max-w-5xl max-h-[80vh] flex items-center justify-center">
            <img
              src={images[activeImageIndex]}
              alt={listing.title}
              className="max-w-full max-h-[80vh] object-contain rounded-xl"
            />

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setActiveImageIndex((p) => (p === 0 ? images.length - 1 : p - 1))}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center transition"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveImageIndex((p) => (p === images.length - 1 ? 0 : p + 1))}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center transition"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          <div className="text-white text-xs font-black mt-4">
            {activeImageIndex + 1} / {images.length}
          </div>
        </div>
      )}

    </div>
  );
}