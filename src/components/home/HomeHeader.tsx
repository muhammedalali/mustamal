"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { 
  Search, 
  MapPin, 
  Plus, 
  User, 
  LogOut, 
  ChevronDown, 
  Menu, 
  X, 
  ShieldCheck, 
  Layers, 
  Tag, 
  SlidersHorizontal 
} from "lucide-react";

interface HomeHeaderProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  selectedCity: string;
  setSelectedCity: (val: string) => void;
  syrianCities: string[];
  currentUser: any;
  onLogout: () => void;
  onOpenAuth: () => void;
  onOpenFilterModal: () => void;
  onOpenCategoriesModal?: () => void;
}

export default function HomeHeader({
  searchQuery,
  setSearchQuery,
  selectedCity,
  setSelectedCity,
  syrianCities,
  currentUser,
  onLogout,
  onOpenAuth,
  onOpenFilterModal,
  onOpenCategoriesModal,
}: HomeHeaderProps) {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(e.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200/90 shadow-2xs w-full">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-18 sm:h-20 flex items-center justify-between gap-2.5 sm:gap-6">
          
          {/* الجانب الأيمن: زر القائمة للهاتف + الشعار */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 transition cursor-pointer active:scale-95"
              aria-label="القائمة الرئيسية"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link href="/" className="flex items-center shrink-0 transition hover:opacity-90">
              <img
                src="/logo.png"
                alt="سوق المستعمل"
                className="w-32 sm:w-44 h-auto object-contain select-none block"
              />
            </Link>
          </div>

          {/* حقل البحث لشاشات الكمبيوتر فقط */}
          <div className="flex-1 max-w-xl hidden md:flex items-center relative">
            <div className="relative w-full flex items-center bg-slate-50 hover:bg-slate-100/80 rounded-2xl border border-slate-200/90 focus-within:border-[#00aaff] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#00aaff]/10 transition-all shadow-2xs">
              <Search className="w-4.5 h-4.5 text-slate-400 absolute right-3.5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث عن سيارة، شقة، لابتوب، وظيفة..."
                className="w-full h-11 pr-10 pl-32 text-xs font-bold text-slate-900 bg-transparent outline-none placeholder:text-slate-400"
              />
              <div className="absolute left-1.5 top-1/2 -translate-y-1/2 flex items-center border-r border-slate-200 pr-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-600 ml-1 shrink-0" />
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="text-[11px] font-black text-slate-700 bg-transparent outline-none cursor-pointer"
                >
                  {syrianCities.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* أزرار الحساب وإضافة إعلان */}
          <div className="flex items-center gap-2 shrink-0">
            
            {/* زر الحساب للكمبيوتر */}
            <div className="relative hidden md:block" ref={profileMenuRef}>
              <button
                type="button"
                onClick={() => setIsProfileMenuOpen((prev) => !prev)}
                className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl text-xs font-black text-slate-700 bg-slate-50 hover:bg-blue-50 border border-slate-200 transition-all active:scale-95 cursor-pointer"
              >
                <User className="w-4 h-4 text-slate-500" />
                <span>
                  {currentUser ? (currentUser.user_metadata?.full_name || "حسابي") : "حسابي"}
                </span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${isProfileMenuOpen ? "rotate-180" : ""}`} />
              </button>

              {isProfileMenuOpen && (
                <div className="absolute left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50 animate-in fade-in duration-150">
                  <div className="px-3 py-2 border-b border-slate-100 mb-1">
                    <p className="text-xs font-black text-slate-900">
                      {currentUser ? (currentUser.user_metadata?.full_name || "مستخدم مسجل") : "الملف الشخصي"}
                    </p>
                    <p className="text-[10px] text-slate-400 font-bold truncate">
                      {currentUser ? currentUser.email : "سجل الدخول لإدارة إعلاناتك"}
                    </p>
                  </div>

                  {currentUser ? (
                    <div className="space-y-1 pt-1">
                      <Link
                        href="/profile"
                        onClick={() => setIsProfileMenuOpen(false)}
                        className="w-full flex items-center gap-2 p-2.5 rounded-xl text-xs font-bold text-slate-700 hover:bg-blue-50 hover:text-[#00aaff] transition"
                      >
                        <User className="w-4 h-4 text-slate-400" />
                        <span>إعلاناتي وملفي الشخصي</span>
                      </Link>
                      <button
                        type="button"
                        onClick={onLogout}
                        className="w-full flex items-center gap-2 p-2.5 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                      >
                        <LogOut className="w-4 h-4 text-rose-400" />
                        <span>تسجيل الخروج</span>
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setIsProfileMenuOpen(false);
                        onOpenAuth();
                      }}
                      className="w-full flex items-center justify-center gap-2 p-2.5 rounded-xl text-xs font-black bg-[#00aaff] text-white hover:bg-blue-600 transition cursor-pointer"
                    >
                      <span>تسجيل الدخول</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* زر إضافة إعلان للكمبيوتر */}
            <Link
              href="/add-listing"
              className="hidden md:flex items-center gap-2 bg-gradient-to-r from-[#00aaff] to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-5 py-2.5 rounded-2xl font-black text-xs shadow-md transition active:scale-95"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>أضف إعلانك</span>
            </Link>

            {/* زر إضافة إعلان للهواتف: أيقونة (+) الدائرية */}
            <Link
              href="/add-listing"
              className="md:hidden w-10 h-10 rounded-2xl bg-[#00aaff] active:bg-blue-600 text-white flex items-center justify-center shadow-md active:scale-90 transition cursor-pointer"
              title="أضف إعلانك"
              aria-label="أضف إعلانك"
            >
              <Plus className="w-6 h-6 stroke-[3]" />
            </Link>
          </div>
        </div>

        {/* حقل البحث السريع للهواتف */}
        <div className="md:hidden px-3.5 pb-2.5 pt-0.5 flex items-center gap-2">
          <div className="relative flex-1 bg-slate-50 rounded-xl border border-slate-200 flex items-center">
            <Search className="w-4 h-4 text-slate-400 absolute right-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن سيارة، شقة، لابتوب..."
              className="w-full h-9 pr-9 pl-3 text-xs font-bold text-slate-900 bg-transparent outline-none placeholder:text-slate-400"
            />
          </div>
          <button
            type="button"
            onClick={onOpenFilterModal}
            className="h-9 px-3 rounded-xl bg-slate-900 text-white font-black text-xs flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#00aaff]" />
            <span>فلترة</span>
          </button>
        </div>
      </header>

      {/* درج القائمة الجانبية للهواتف (Mobile Side Drawer) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex justify-start bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-4/5 max-w-xs h-full bg-white shadow-2xl p-5 flex flex-col justify-between animate-in slide-in-from-right duration-300">
            
            <div className="space-y-5">
              
              {/* هيدر الدرج */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-[#00aaff] text-white flex items-center justify-center font-black text-base">
                    {currentUser ? (currentUser.user_metadata?.full_name?.[0] || "U") : <User className="w-5 h-5" />}
                  </div>
                  <div>
                    <h3 className="text-xs font-black text-slate-900">
                      {currentUser ? (currentUser.user_metadata?.full_name || "مستخدم مسجل") : "أهلاً بك في سوق المستعمل"}
                    </h3>
                    <p className="text-[10px] text-slate-400 font-bold truncate max-w-[150px]">
                      {currentUser ? currentUser.email : "سجل دخولك لتجربة أفضل"}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* الروابط الأساسية داخل القائمة */}
              <div className="space-y-1.5">
                {currentUser ? (
                  <Link
                    href="/profile"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full flex items-center gap-3 p-3 rounded-2xl bg-blue-50/60 text-[#00aaff] text-xs font-black transition"
                  >
                    <User className="w-4 h-4" />
                    <span>الملف الشخصي وإعلاناتي</span>
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onOpenAuth();
                    }}
                    className="w-full py-3 rounded-2xl bg-[#00aaff] text-white font-black text-xs flex items-center justify-center gap-2 shadow-md cursor-pointer"
                  >
                    <User className="w-4 h-4" />
                    <span>تسجيل الدخول / إنشاء حساب</span>
                  </button>
                )}

                <Link
                  href="/add-listing"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full flex items-center gap-3 p-3 rounded-2xl bg-slate-50 text-slate-700 hover:bg-slate-100 text-xs font-bold transition"
                >
                  <Plus className="w-4 h-4 text-emerald-600" />
                  <span>إضافة إعلان جديد للبيع</span>
                </Link>

                <div className="pt-2 border-t border-slate-100 space-y-1">
                  <div className="px-3 py-1.5 text-[10px] font-black text-slate-400">المحافظة الحالية:</div>
                  <div className="px-3 py-2 bg-slate-50 rounded-xl flex items-center justify-between text-xs font-bold text-slate-800">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{selectedCity}</span>
                    </span>
                  </div>
                </div>
              </div>

            </div>

            {/* الفوتر وزر الخروج */}
            {currentUser && (
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onLogout();
                }}
                className="w-full py-3 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-black flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>تسجيل الخروج</span>
              </button>
            )}

          </div>

          <div className="flex-1" onClick={() => setIsMobileMenuOpen(false)} />
        </div>
      )}
    </>
  );
}