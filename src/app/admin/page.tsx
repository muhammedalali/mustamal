"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Users,
  Layers,
  Sparkles,
  Flame,
  Star,
  Ban,
  Trash2,
  Lock,
  Moon,
  Sun,
  Eye,
  Search,
  CheckCircle,
  XCircle,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Activity,
  LogOut,
  RefreshCw,
  ExternalLink
} from "lucide-react";
import { createClient } from "@/lib/supabase";

// بيانات الدخول الإدارية الآمنة (يمكنك تعديلها هنا)
const ADMIN_USER = "admin";
const ADMIN_PASS = "admin2026";

export default function AdminDashboardPage() {
  // حالة المصادقة
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [usernameInput, setUsernameInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [loginError, setLoginError] = useState("");

  // الوضع الليلي
  const [isDark, setIsDark] = useState(false);

  // التبويب الحالي
  const [activeTab, setActiveTab] = useState<"overview" | "listings" | "users">("overview");

  // البيانات
  const [listings, setListings] = useState<any[]>([]);
  const [profiles, setProfiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchFilter, setSearchFilter] = useState("");

  // فحص حالة الدخول المحفوظة
  useEffect(() => {
    const savedAuth = sessionStorage.getItem("admin_session");
    if (savedAuth === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  // جلب البيانات عند تسجيل الدخول
  const fetchData = async () => {
    setLoading(true);
    try {
      const supabase = createClient();
      if (!supabase) return;

      const [listingsRes, profilesRes] = await Promise.all([
        supabase.from("listings").select("*").order("created_at", { ascending: false }),
        supabase.from("profiles").select("*").order("created_at", { ascending: false })
      ]);

      if (listingsRes.data) setListings(listingsRes.data);
      if (profilesRes.data) setProfiles(profilesRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchData();
    }
  }, [isAuthenticated]);

  // تسجيل الدخول
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (usernameInput === ADMIN_USER && passwordInput === ADMIN_PASS) {
      setIsAuthenticated(true);
      sessionStorage.setItem("admin_session", "true");
      setLoginError("");
    } else {
      setLoginError("اسم المستخدم أو كلمة المرور غير صحيحة");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem("admin_session");
  };

  // وظائف إدارة الإعلانات
  const handleUpdateBadge = async (listingId: string, badge: string) => {
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase.from("listings").update({ badge }).eq("id", listingId);
    if (!error) {
      setListings((prev) => prev.map((l) => (l.id === listingId ? { ...l, badge } : l)));
    }
  };

  const handleDeleteListing = async (listingId: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا الإعلان نهائياً؟")) return;
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase.from("listings").delete().eq("id", listingId);
    if (!error) {
      setListings((prev) => prev.filter((l) => l.id !== listingId));
    }
  };

  // وظائف إدارة المستخدمين
  const handleToggleVerify = async (userId: string, currentStatus: boolean) => {
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase.from("profiles").update({ is_verified: !currentStatus }).eq("id", userId);
    if (!error) {
      setProfiles((prev) => prev.map((u) => (u.id === userId ? { ...u, is_verified: !currentStatus } : u)));
    }
  };

  const handleToggleBan = async (userId: string, currentStatus: boolean) => {
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase.from("profiles").update({ is_banned: !currentStatus }).eq("id", userId);
    if (!error) {
      setProfiles((prev) => prev.map((u) => (u.id === userId ? { ...u, is_banned: !currentStatus } : u)));
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (!confirm("تحذير: سيتم مسح حساب المستخدم وجميع بياناته. هل تريد المتابعة؟")) return;
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase.from("profiles").delete().eq("id", userId);
    if (!error) {
      setProfiles((prev) => prev.filter((u) => u.id !== userId));
    }
  };

  // إحصائيات عامة
  const stats = useMemo(() => {
    return {
      totalListings: listings.length,
      featuredListings: listings.filter((l) => l.badge && l.badge !== "none").length,
      totalUsers: profiles.length,
      verifiedUsers: profiles.filter((p) => p.is_verified).length,
      bannedUsers: profiles.filter((p) => p.is_banned).length
    };
  }, [listings, profiles]);

  // تصفية الإعلانات والمستخدمين بالبحث
  const filteredListings = useMemo(() => {
    const q = searchFilter.toLowerCase();
    return listings.filter(
      (l) => l.title?.toLowerCase().includes(q) || l.city?.toLowerCase().includes(q) || l.category?.toLowerCase().includes(q)
    );
  }, [listings, searchFilter]);

  const filteredProfiles = useMemo(() => {
    const q = searchFilter.toLowerCase();
    return profiles.filter(
      (p) => p.full_name?.toLowerCase().includes(q) || p.phone?.includes(q) || p.email?.toLowerCase().includes(q)
    );
  }, [profiles, searchFilter]);

  // 1. واجهة تسجيل الدخول إذا لم يكن مسجلاً
  if (!isAuthenticated) {
    return (
      <div dir="rtl" className="min-h-screen bg-slate-900 text-slate-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-slate-800 border border-slate-700 rounded-3xl p-8 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#00aaff] to-cyan-400 flex items-center justify-center text-white mx-auto shadow-lg shadow-[#00aaff]/20">
              <Lock className="w-7 h-7" />
            </div>
            <h1 className="text-xl font-black">بوابة إدارة النظام</h1>
            <p className="text-xs text-slate-400 font-bold">يرجى إدخال بيانات حساب المسؤول للمتابعة</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {loginError && (
              <div className="p-3 bg-rose-500/10 border border-rose-500/30 text-rose-400 rounded-xl text-xs font-bold text-center">
                {loginError}
              </div>
            )}

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-300">اسم المستخدم</label>
              <input
                type="text"
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                placeholder="admin"
                className="w-full h-11 px-3.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white font-bold outline-none focus:border-[#00aaff]"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-300">كلمة المرور</label>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="••••••••"
                className="w-full h-11 px-3.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white font-bold outline-none focus:border-[#00aaff]"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full h-11 rounded-xl bg-[#00aaff] hover:bg-[#0090d8] text-white font-black text-xs shadow-md transition"
            >
              دخول لوحة التحكم
            </button>
          </form>
        </div>
      </div>
    );
  }

  // 2. واجهة لوحة التحكم الكاملة
  return (
    <div
      dir="rtl"
      className={`min-h-screen font-sans transition-colors duration-200 ${
        isDark ? "bg-[#0b1120] text-slate-100" : "bg-[#f8fafc] text-slate-900"
      }`}
    >
      {/* الشريط العلوي للوحة الأدمن */}
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-md px-6 h-16 flex items-center justify-between ${
          isDark ? "bg-[#0f172a]/90 border-slate-800" : "bg-white/90 border-slate-200"
        }`}
      >
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2">
            <img src="/logo.png" alt="Logo" className="h-8 w-auto object-contain" />
          </Link>
          <span className="text-xs font-black px-2 py-0.5 rounded-md bg-[#00aaff]/10 text-[#00aaff] border border-[#00aaff]/20">
            لوحة الإدارة
          </span>
        </div>

        {/* أزرار الإجراءات السريعة في الهيدر */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsDark(!isDark)}
            className={`p-2 rounded-xl border transition ${
              isDark ? "bg-slate-800 border-slate-700 text-amber-400" : "bg-slate-100 border-slate-200 text-slate-600"
            }`}
            title="تبديل الوضع الليلي / النهاري"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={fetchData}
            className={`p-2 rounded-xl border transition ${
              isDark ? "bg-slate-800 border-slate-700 text-slate-300" : "bg-slate-100 border-slate-200 text-slate-600"
            }`}
            title="تحديث البيانات"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>

          <button
            onClick={handleLogout}
            className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 border border-rose-500/20 transition"
            title="تسجيل الخروج"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* التخطيط الرئيسي */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        
        {/* شريط التبويبات الرئيسي */}
        <div className="flex items-center gap-2 border-b border-slate-200/40 pb-3">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-4 py-2 rounded-xl text-xs font-black transition flex items-center gap-1.5 ${
              activeTab === "overview"
                ? "bg-[#00aaff] text-white shadow-xs"
                : isDark ? "bg-slate-800/60 text-slate-400 hover:text-white" : "bg-white text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>نظرة عامة وإحصائيات</span>
          </button>

          <button
            onClick={() => setActiveTab("listings")}
            className={`px-4 py-2 rounded-xl text-xs font-black transition flex items-center gap-1.5 ${
              activeTab === "listings"
                ? "bg-[#00aaff] text-white shadow-xs"
                : isDark ? "bg-slate-800/60 text-slate-400 hover:text-white" : "bg-white text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>إدارة الإعلانات ({listings.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("users")}
            className={`px-4 py-2 rounded-xl text-xs font-black transition flex items-center gap-1.5 ${
              activeTab === "users"
                ? "bg-[#00aaff] text-white shadow-xs"
                : isDark ? "bg-slate-800/60 text-slate-400 hover:text-white" : "bg-white text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Users className="w-4 h-4" />
            <span>إدارة المستخدمين ({profiles.length})</span>
          </button>
        </div>

        {/* 1. قسم الإحصائيات (Overview) */}
        {activeTab === "overview" && (
          <div className="space-y-6 animate-in fade-in-50 duration-200">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className={`p-5 rounded-2xl border ${isDark ? "bg-[#131d31] border-slate-800" : "bg-white border-slate-200"}`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400">إجمالي الإعلانات</span>
                  <Layers className="w-5 h-5 text-[#00aaff]" />
                </div>
                <div className="text-2xl font-black mt-2">{stats.totalListings}</div>
              </div>

              <div className={`p-5 rounded-2xl border ${isDark ? "bg-[#131d31] border-slate-800" : "bg-white border-slate-200"}`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400">الإعلانات المميزة</span>
                  <Sparkles className="w-5 h-5 text-amber-500" />
                </div>
                <div className="text-2xl font-black mt-2 text-amber-500">{stats.featuredListings}</div>
              </div>

              <div className={`p-5 rounded-2xl border ${isDark ? "bg-[#131d31] border-slate-800" : "bg-white border-slate-200"}`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400">المستخدمين المسجلين</span>
                  <Users className="w-5 h-5 text-emerald-500" />
                </div>
                <div className="text-2xl font-black mt-2">{stats.totalUsers}</div>
              </div>

              <div className={`p-5 rounded-2xl border ${isDark ? "bg-[#131d31] border-slate-800" : "bg-white border-slate-200"}`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400">الحسابات الموثقة</span>
                  <ShieldCheck className="w-5 h-5 text-blue-500" />
                </div>
                <div className="text-2xl font-black mt-2 text-blue-500">{stats.verifiedUsers}</div>
              </div>
            </div>
          </div>
        )}

        {/* 2. قسم إدارة الإعلانات (Listings Management) */}
        {activeTab === "listings" && (
          <div className="space-y-4 animate-in fade-in-50 duration-200">
            {/* شريط البحث المدمج */}
            <div className="relative max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                placeholder="بحث في الإعلانات حسب العنوان أو المدينة..."
                className={`w-full h-10 pr-9 pl-4 text-xs font-bold rounded-xl border outline-none ${
                  isDark ? "bg-slate-800 border-slate-700 text-white" : "bg-white border-slate-200 text-slate-900"
                }`}
              />
            </div>

            {/* جدول الإعلانات */}
            <div className={`rounded-2xl border overflow-hidden ${isDark ? "bg-[#131d31] border-slate-800" : "bg-white border-slate-200"}`}>
              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead className={`border-b ${isDark ? "bg-slate-800/50 border-slate-800 text-slate-400" : "bg-slate-50 border-slate-200 text-slate-500"}`}>
                    <tr>
                      <th className="p-3.5">الإعلان</th>
                      <th className="p-3.5">القسم</th>
                      <th className="p-3.5">السعر</th>
                      <th className="p-3.5">المدينة</th>
                      <th className="p-3.5">الميزة والشارة</th>
                      <th className="p-3.5 text-center">إجراءات الإدارة</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/20">
                    {filteredListings.map((l) => (
                      <tr key={l.id} className={isDark ? "hover:bg-slate-800/40" : "hover:bg-slate-50"}>
                        <td className="p-3.5 flex items-center gap-3">
                          <img
                            src={l.images?.[0] || "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=200"}
                            alt={l.title}
                            className="w-12 h-10 object-cover rounded-lg shrink-0 border border-slate-200/20"
                          />
                          <div>
                            <span className="font-black text-xs block truncate max-w-[200px]">{l.title}</span>
                            <span className="text-[10px] text-slate-400">{new Date(l.created_at).toLocaleDateString("ar-EG")}</span>
                          </div>
                        </td>
                        <td className="p-3.5 font-bold">{l.category}</td>
                        <td className="p-3.5 font-black text-emerald-500">{Number(l.price || 0).toLocaleString()} {l.specs?.currency || "USD"}</td>
                        <td className="p-3.5 font-bold text-slate-400">{l.city}</td>
                        <td className="p-3.5">
                          {/* اختيار الشارة والميزة */}
                          <select
                            value={l.badge || "none"}
                            onChange={(e) => handleUpdateBadge(l.id, e.target.value)}
                            className={`h-8 px-2 rounded-lg border text-xs font-black outline-none cursor-pointer ${
                              l.badge === "urgent"
                                ? "bg-rose-500 text-white border-rose-600"
                                : l.badge === "featured"
                                ? "bg-amber-500 text-white border-amber-600"
                                : l.badge === "special_price"
                                ? "bg-emerald-600 text-white border-emerald-700"
                                : isDark ? "bg-slate-800 border-slate-700 text-slate-300" : "bg-slate-100 border-slate-200 text-slate-700"
                            }`}
                          >
                            <option value="none">عادي (بدون شارة)</option>
                            <option value="urgent">🔥 عاجل جداً</option>
                            <option value="featured">⭐ إعلان مميز (Vitrin)</option>
                            <option value="special_price">💎 لقطة / سعر مغري</option>
                          </select>
                        </td>
                        <td className="p-3.5 text-center">
                          <div className="flex items-center justify-center gap-1.5">
                            <Link
                              href={`/listing/${l.id}`}
                              target="_blank"
                              className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-[#00aaff]"
                              title="معاينة الإعلان"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </Link>
                            <button
                              onClick={() => handleDeleteListing(l.id)}
                              className="p-1.5 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500/20"
                              title="حذف الإعلان"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 3. قسم إدارة المستخدمين (Users Management) */}
        {activeTab === "users" && (
          <div className="space-y-4 animate-in fade-in-50 duration-200">
            <div className="relative max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                placeholder="بحث عن مستخدم بالاسم أو رقم الهاتف..."
                className={`w-full h-10 pr-9 pl-4 text-xs font-bold rounded-xl border outline-none ${
                  isDark ? "bg-slate-800 border-slate-700 text-white" : "bg-white border-slate-200 text-slate-900"
                }`}
              />
            </div>

            <div className={`rounded-2xl border overflow-hidden ${isDark ? "bg-[#131d31] border-slate-800" : "bg-white border-slate-200"}`}>
              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead className={`border-b ${isDark ? "bg-slate-800/50 border-slate-800 text-slate-400" : "bg-slate-50 border-slate-200 text-slate-500"}`}>
                    <tr>
                      <th className="p-3.5">المستخدم</th>
                      <th className="p-3.5">رقم الهاتف</th>
                      <th className="p-3.5">المدينة</th>
                      <th className="p-3.5">حالة التوثيق</th>
                      <th className="p-3.5">حالة النشر</th>
                      <th className="p-3.5 text-center">إجراءات الإدارة</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/20">
                    {filteredProfiles.map((p) => (
                      <tr key={p.id} className={isDark ? "hover:bg-slate-800/40" : "hover:bg-slate-50"}>
                        <td className="p-3.5 font-black flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-[#00aaff]/20 text-[#00aaff] flex items-center justify-center text-xs font-black">
                            {p.full_name?.charAt(0) || "U"}
                          </div>
                          <span>{p.full_name || "مستخدم مجهول"}</span>
                          {p.is_verified && <ShieldCheck className="w-4 h-4 text-blue-500" />}
                        </td>
                        <td className="p-3.5 font-bold text-slate-400" dir="ltr">{p.phone || "بدون رقم"}</td>
                        <td className="p-3.5 font-bold">{p.city || "غير محدد"}</td>
                        <td className="p-3.5">
                          <button
                            onClick={() => handleToggleVerify(p.id, p.is_verified)}
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-black transition ${
                              p.is_verified
                                ? "bg-blue-500/10 text-blue-500 border border-blue-500/30"
                                : "bg-slate-500/10 text-slate-400 border border-slate-500/20"
                            }`}
                          >
                            {p.is_verified ? "موثق ✓" : "غير موثق"}
                          </button>
                        </td>
                        <td className="p-3.5">
                          <button
                            onClick={() => handleToggleBan(p.id, p.is_banned)}
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-black transition ${
                              p.is_banned
                                ? "bg-rose-500/10 text-rose-500 border border-rose-500/30"
                                : "bg-emerald-500/10 text-emerald-500 border border-emerald-500/30"
                            }`}
                          >
                            {p.is_banned ? "محظور من النشر ✕" : "نشط ومتاح ✓"}
                          </button>
                        </td>
                        <td className="p-3.5 text-center">
                          <button
                            onClick={() => handleDeleteUser(p.id)}
                            className="p-1.5 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500/20"
                            title="حذف الحساب بالكامل"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}