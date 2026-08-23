"use client";

export const dynamic = "force-dynamic";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  User, 
  Mail, 
  Calendar, 
  MapPin, 
  Tag, 
  Plus, 
  Trash2, 
  ExternalLink, 
  ChevronLeft, 
  LogOut, 
  AlertCircle,
  Loader2,
  ShieldCheck
} from "lucide-react";
import { createClient } from "@/lib/supabase";
import AuthModal from "@/components/AuthModal";

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [listings, setListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchUserData() {
      try {
        setLoading(true);
        const supabase = createClient();
        if (!supabase) return;

        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          setUser(session.user);

          // جلب إعلانات المستخدم الخاصة
          const { data, error } = await supabase
            .from("listings")
            .select("*")
            .eq("user_id", session.user.id)
            .order("created_at", { ascending: false });

          if (data && !error) {
            setListings(data);
          }
        }
      } catch (err) {
        console.error("Profile load error:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchUserData();
  }, []);

  const handleLogout = async () => {
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      window.location.href = "/";
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteListing = async (id: string) => {
    if (!confirm("هل أنت متأكد من رغبتك في حذف هذا الإعلان؟")) return;
    
    setDeletingId(id);
    try {
      const supabase = createClient();
      const { error } = await supabase.from("listings").delete().eq("id", id);
      if (!error) {
        setListings((prev) => prev.filter((item) => item.id !== id));
      }
    } catch (e) {
      console.error("Delete error:", e);
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div dir="rtl" className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-8 h-8 text-[#00aaff] animate-spin" />
        <span className="text-xs font-bold text-slate-400">جاري تحميل بيانات الحساب...</span>
      </div>
    );
  }

  if (!user) {
    return (
      <div dir="rtl" className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center p-4">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl text-center max-w-md w-full space-y-4">
          <div className="w-16 h-16 bg-blue-50 text-[#00aaff] rounded-full flex items-center justify-center mx-auto">
            <User className="w-8 h-8" />
          </div>
          <h2 className="text-lg font-black text-slate-900">سجل الدخول للمتابعة</h2>
          <p className="text-xs font-bold text-slate-400">
            يجب تسجيل الدخول للوصول إلى لوحة التحكم الخاصة بإعلاناتك وملفك الشخصي.
          </p>
          <button
            type="button"
            onClick={() => setIsAuthOpen(true)}
            className="w-full h-12 bg-[#00aaff] hover:bg-blue-600 text-white font-black text-xs rounded-2xl shadow-md transition cursor-pointer"
          >
            تسجيل الدخول / إنشاء حساب
          </button>
          <Link
            href="/"
            className="inline-block text-xs font-bold text-slate-400 hover:text-slate-600 pt-2"
          >
            العودة للصفحة الرئيسية
          </Link>
        </div>
        <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans pb-20 antialiased">
      
      {/* هيدر الصفحة */}
      <header className="bg-white border-b border-slate-200 py-4 shadow-2xs">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-xs font-black text-slate-600 hover:text-[#00aaff] transition cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 rotate-180" />
            <span>الرئيسية</span>
          </Link>
          <h1 className="text-sm font-black text-slate-900">الملف الشخصي وإعلاناتي</h1>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-xs font-black text-rose-600 hover:text-rose-700 bg-rose-50 px-3 py-1.5 rounded-xl border border-rose-100 transition cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">تسجيل الخروج</span>
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        
        {/* بطاقة معلومات الحساب */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00aaff] to-blue-600 text-white flex items-center justify-center text-xl font-black shadow-md">
              {user.user_metadata?.full_name ? user.user_metadata.full_name[0].toUpperCase() : "U"}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h2 className="text-base font-black text-slate-900">
                  {user.user_metadata?.full_name || "مستخدم مسجل"}
                </h2>
                <span className="inline-flex items-center gap-1 text-[10px] font-black bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-md border border-emerald-200">
                  <ShieldCheck className="w-3 h-3" />
                  <span>موثق</span>
                </span>
              </div>
              <p className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" />
                <span>{user.email}</span>
              </p>
            </div>
          </div>

          <Link
            href="/add-listing"
            className="h-11 px-5 rounded-2xl bg-[#00aaff] hover:bg-blue-600 text-white font-black text-xs flex items-center gap-2 shadow-md transition-all active:scale-95 cursor-pointer w-full sm:w-auto justify-center"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>نشر إعلان جديد</span>
          </Link>
        </div>

        {/* قسم إعلاناتي */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-slate-900">
              إعلاناتي المنشورة ({listings.length})
            </h3>
          </div>

          {listings.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-3 shadow-2xs">
              <Tag className="w-12 h-12 text-slate-300 mx-auto" />
              <h4 className="text-sm font-black text-slate-800">لا توجد لديك إعلانات منشورة بعد</h4>
              <p className="text-xs text-slate-400 font-bold">ابدأ بعرض سيارتك، عقارك، أو سلعك للبيع مجاناً الآن</p>
              <div className="pt-2">
                <Link
                  href="/add-listing"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-900 text-white font-black text-xs hover:bg-slate-800 transition"
                >
                  <Plus className="w-4 h-4" />
                  <span>إضافة أول إعلان</span>
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {listings.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs flex flex-col justify-between group"
                >
                  <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                    <img
                      src={item.images?.[0] || "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&auto=format&fit=crop&q=60"}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <span className="absolute top-2.5 right-2.5 bg-white/90 backdrop-blur-xs text-[#00aaff] px-2 py-0.5 rounded-md text-[10px] font-black">
                      {item.category}
                    </span>
                  </div>

                  <div className="p-3.5 space-y-2 flex-1 flex flex-col justify-between">
                    <div className="space-y-1">
                      <h4 className="font-bold text-xs text-slate-900 line-clamp-1">{item.title}</h4>
                      <p className="text-xs font-black text-emerald-600">
                        {item.price} {item.specs?.currency || "USD"}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                      <Link
                        href={`/listing/${item.id}`}
                        className="flex-1 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-[11px] font-black flex items-center justify-center gap-1 transition"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                        <span>معاينة</span>
                      </Link>

                      <button
                        type="button"
                        disabled={deletingId === item.id}
                        onClick={() => handleDeleteListing(item.id)}
                        className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 transition cursor-pointer disabled:opacity-50"
                        title="حذف الإعلان"
                      >
                        {deletingId === item.id ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Trash2 className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </main>

    </div>
  );
}