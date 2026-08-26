"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  User, 
  Trash2, 
  Loader2, 
  Sparkles, 
  Database, 
  Plus, 
  CheckCircle2, 
  AlertTriangle,
  ArrowRight,
  LogOut,
  MapPin,
  Calendar,
  Layers,
  ExternalLink,
  ShieldCheck,
  Tag
} from "lucide-react";
import { createClient } from "@/lib/supabase";
import { generate200Listings, deleteAllDummyListings } from "@/lib/seedData";
import AuthModal from "@/components/AuthModal";

export default function ProfilePage() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [userListings, setUserListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [deleteListingId, setDeleteListingId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);
  const [totalDatabaseCount, setTotalDatabaseCount] = useState<number>(0);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const fetchProfileData = async () => {
    try {
      setLoading(true);
      const supabase = createClient();
      if (!supabase) return;

      const { data: sessionData } = await supabase.auth.getSession();
      const user = sessionData?.session?.user || null;
      setCurrentUser(user);

      // جلب عدد الإعلانات الإجمالي في قاعدة البيانات
      const { count } = await supabase.from("listings").select("*", { count: "exact", head: true });
      setTotalDatabaseCount(count || 0);

      // جلب إعلانات المستخدم الخاصة إذا كان مسجلاً
      if (user) {
        const { data: myListings, error } = await supabase
          .from("listings")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });

        if (!error && myListings) {
          setUserListings(myListings);
        }
      } else {
        // إذا كان زائراً نجلب أحدث 10 إعلانات كمعاينة
        const { data: recentListings } = await supabase
          .from("listings")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(6);

        if (recentListings) {
          setUserListings(recentListings);
        }
      }
    } catch (err) {
      console.error("Error fetching profile data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfileData();
  }, []);

  const handleLogout = async () => {
    try {
      const supabase = createClient();
      if (!supabase) return;
      await supabase.auth.signOut();
      setCurrentUser(null);
      fetchProfileData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteListing = async (listingId: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا الإعلان نهائياً؟")) return;
    try {
      setDeleteListingId(listingId);
      const supabase = createClient();
      if (!supabase) return;

      const { error } = await supabase.from("listings").delete().eq("id", listingId);
      if (error) throw error;

      setUserListings((prev) => prev.filter((item) => item.id !== listingId));
      setTotalDatabaseCount((prev) => Math.max(0, prev - 1));
      setStatusMessage({ text: "تم حذف الإعلان بنجاح.", type: "success" });
    } catch (err: any) {
      setStatusMessage({ text: "فشل حذف الإعلان: " + (err.message || "حدث خطأ"), type: "error" });
    } finally {
      setDeleteListingId(null);
    }
  };

  const handleGenerate = async () => {
    try {
      setActionLoading(true);
      setStatusMessage(null);
      await generate200Listings(currentUser?.id);
      setStatusMessage({ text: "تمت إضافة 200 إعلان تجريبي بنجاح مع كافة الصور والخصائص!", type: "success" });
      await fetchProfileData();
    } catch (err: any) {
      console.error(err);
      setStatusMessage({ text: "فشل التوليد: " + (err.message || "تأكد من إعدادات Supabase"), type: "error" });
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteAll = async () => {
    if (!confirm("تحذير: هل أنت متأكد من رغبتك في مسح كافة الإعلانات وتفريغ قاعدة البيانات؟")) return;
    try {
      setActionLoading(true);
      setStatusMessage(null);
      await deleteAllDummyListings();
      setStatusMessage({ text: "تم مسح جميع الإعلانات بنجاح وتفريغ قاعدة البيانات بالكامل.", type: "success" });
      await fetchProfileData();
    } catch (err: any) {
      console.error(err);
      setStatusMessage({ text: "فشل المسح: " + (err.message || "حدث خطأ"), type: "error" });
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div dir="rtl" className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-9 h-9 text-[#00aaff] animate-spin" />
        <span className="text-xs font-bold text-slate-400">جاري تحميل بيانات الملف الشخصي...</span>
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans pb-28 antialiased selection:bg-[#00aaff] selection:text-white">
      
      {/* 1. هيدر الصفحة */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-2xs">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition">
              <ArrowRight className="w-4 h-4" />
            </Link>
            <h1 className="text-base font-black text-slate-950">الملف الشخصي وإدارة الإعلانات</h1>
          </div>
          <Link href="/" className="text-xs font-black text-[#00aaff] hover:underline flex items-center gap-1">
            <span>العودة للرئيسية</span>
          </Link>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        
        {/* 2. بطاقة معلومات الحساب */}
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-2xs flex items-center justify-between flex-wrap gap-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#00aaff] to-blue-600 text-white flex items-center justify-center font-black text-2xl shadow-md shadow-blue-500/20">
              {currentUser ? (currentUser.user_metadata?.full_name?.[0] || currentUser.email?.[0]?.toUpperCase()) : <User className="w-8 h-8" />}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-black text-slate-950">
                  {currentUser ? (currentUser.user_metadata?.full_name || "مستخدم مسجل") : "حساب زائر"}
                </h2>
                {currentUser && (
                  <span className="flex items-center gap-0.5 text-emerald-600 text-[10px] font-black bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
                    <ShieldCheck className="w-3 h-3" />
                    <span>موثق</span>
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400 font-bold">
                {currentUser ? currentUser.email : "سجل الدخول لإدارة إعلاناتك وربطها بحسابك"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-blue-50 border border-blue-100 px-4 py-2.5 rounded-2xl text-center">
              <span className="text-[10px] font-bold text-slate-400 block">إجمالي قاعدة البيانات</span>
              <span className="text-base font-black text-[#00aaff]">{totalDatabaseCount} إعلان</span>
            </div>

            {currentUser ? (
              <button
                type="button"
                onClick={handleLogout}
                className="px-4 py-2.5 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 text-xs font-black flex items-center gap-1.5 transition cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>خروج</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setIsAuthModalOpen(true)}
                className="px-5 py-2.5 rounded-2xl bg-[#00aaff] hover:bg-blue-600 text-white text-xs font-black shadow-md transition cursor-pointer"
              >
                تسجيل الدخول
              </button>
            )}
          </div>
        </div>

        {/* 3. رسائل التنبيه والنجاح */}
        {statusMessage && (
          <div className={`p-4 rounded-2xl border text-xs font-black flex items-center gap-2 animate-in fade-in ${
            statusMessage.type === "success" 
              ? "bg-emerald-50 text-emerald-800 border-emerald-200" 
              : "bg-rose-50 text-rose-800 border-rose-200"
          }`}>
            {statusMessage.type === "success" ? <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> : <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />}
            <span>{statusMessage.text}</span>
          </div>
        )}

        {/* 4. صندوق أدوات المطور (فحص السرعة والبيانات التجريبية) */}
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-2xs space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
            <Database className="w-5 h-5 text-[#00aaff]" />
            <div>
              <h3 className="text-sm font-black text-slate-950">أدوات الاختبار وفحص السرعة</h3>
              <p className="text-[11px] text-slate-400 font-bold">
                توليد 200 إعلان حقيقي من كافة الفئات (سيارات، عقارات، إلكترونيات، أثاث) بصور واقعية
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              disabled={actionLoading}
              onClick={handleGenerate}
              className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-[#00aaff] to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-black text-xs flex items-center justify-center gap-2 shadow-md transition active:scale-95 disabled:opacity-50 cursor-pointer"
            >
              {actionLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>توليد 200 إعلان تجريبي فوري</span>
            </button>

            <button
              type="button"
              disabled={actionLoading}
              onClick={handleDeleteAll}
              className="w-full py-3.5 px-4 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 font-black text-xs flex items-center justify-center gap-2 transition active:scale-95 disabled:opacity-50 cursor-pointer"
            >
              {actionLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
              <span>مسح جميع الإعلانات من القاعدة</span>
            </button>
          </div>
        </div>

        {/* 5. قسم إدارة إعلاناتي */}
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-slate-900" />
              <h3 className="text-sm font-black text-slate-950">
                {currentUser ? "إعلاناتي المنشورة" : "أحدث الإعلانات في الموقع"}
              </h3>
              <span className="text-[10px] font-black text-[#00aaff] bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
                {userListings.length}
              </span>
            </div>

            <Link
              href="/add-listing"
              className="flex items-center gap-1 text-xs font-black text-[#00aaff] hover:underline"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>إضافة إعلان جديد</span>
            </Link>
          </div>

          {userListings.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <Tag className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-xs text-slate-500 font-bold">لا توجد إعلانات منشورة بعد</p>
              <Link
                href="/add-listing"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#00aaff] text-white rounded-xl text-xs font-black shadow-xs"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>أضف أول إعلان الآن</span>
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {userListings.map((item) => (
                <div key={item.id} className="py-3.5 flex items-center justify-between gap-4 flex-wrap sm:flex-nowrap">
                  
                  {/* معلومات الإعلان المصغرة */}
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                      <img
                        src={item.images?.[0] || "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&auto=format&fit=crop&q=60"}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <h4 className="text-xs font-black text-slate-900 truncate max-w-sm sm:max-w-md">
                        {item.title}
                      </h4>
                      <div className="flex items-center gap-3 text-[11px] font-bold text-slate-400">
                        <span className="text-emerald-600 font-black">
                          {Number(item.price || 0).toLocaleString()} {item.specs?.currency || "USD"}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-slate-300" />
                          <span>{item.city}</span>
                        </span>
                        <span>•</span>
                        <span className="text-[#00aaff]">{item.category}</span>
                      </div>
                    </div>
                  </div>

                  {/* أزرار المعاينة والحذف */}
                  <div className="flex items-center gap-2 mr-auto sm:mr-0 shrink-0">
                    <Link
                      href={`/listing/${item.id}`}
                      className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200 transition cursor-pointer"
                      title="معاينة الإعلان"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Link>

                    <button
                      type="button"
                      disabled={deleteListingId === item.id}
                      onClick={() => handleDeleteListing(item.id)}
                      className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 transition cursor-pointer disabled:opacity-50"
                      title="حذف الإعلان"
                    >
                      {deleteListingId === item.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                    </button>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>

      </main>

      {/* نافذة تسجيل الدخول */}
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />

    </div>
  );
}