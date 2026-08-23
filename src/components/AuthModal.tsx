"use client";

import React, { useState } from "react";
import { X, Mail, Lock, User, AlertCircle, Loader2 } from "lucide-react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    // المسار المباشر المطابق لمجلدات src/app/auth الحالية
    const endpoint = isSignUp ? "/auth/signup" : "/auth/signin";
    const bodyData = isSignUp ? { email, password, fullName } : { email, password };

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyData),
      });

      const result = await res.json();

      if (!res.ok || result.error) {
        throw new Error(result.error || "تعذر إتمام العملية");
      }

      if (isSignUp) {
        setIsSignUp(false);
        setErrorMsg("تم إنشاء الحساب بنجاح! يمكنك الآن تسجيل الدخول.");
      } else {
        window.location.reload();
      }
    } catch (err: any) {
      setErrorMsg(err.message || "حدث خطأ أثناء الاتصال.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 sm:p-8 border border-slate-100 relative">
        
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 left-5 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 transition cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center mb-6">
          <h3 className="text-lg font-black text-slate-900">
            {isSignUp ? "إنشاء حساب جديد" : "تسجيل الدخول"}
          </h3>
          <p className="text-xs text-slate-400 font-bold mt-1">
            {isSignUp
              ? "أنشئ حسابك لإضافة إعلاناتك وإدارتها بسهولة"
              : "أهلاً بك مجدداً! أدخل بياناتك للمتابعة"}
          </p>
        </div>

        {errorMsg && (
          <div className={`p-3 rounded-xl text-xs font-bold flex items-center gap-2 mb-4 ${
            errorMsg.includes("بنجاح") 
              ? "bg-emerald-50 text-emerald-700 border border-emerald-200" 
              : "bg-rose-50 text-rose-600 border border-rose-200"
          }`}>
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignUp && (
            <div className="space-y-1">
              <label className="text-xs font-black text-slate-700">الاسم الكامل</label>
              <div className="relative flex items-center">
                <User className="w-4 h-4 text-slate-400 absolute right-3.5 pointer-events-none" />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="محمد أحمد"
                  className="w-full h-11 pr-10 pl-4 bg-slate-50 rounded-xl border border-slate-200 text-xs font-bold outline-none focus:border-[#00aaff] focus:bg-white transition"
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-black text-slate-700">البريد الإلكتروني</label>
            <div className="relative flex items-center">
              <Mail className="w-4 h-4 text-slate-400 absolute right-3.5 pointer-events-none" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@mail.com"
                className="w-full h-11 pr-10 pl-4 bg-slate-50 rounded-xl border border-slate-200 text-xs font-bold outline-none focus:border-[#00aaff] focus:bg-white transition"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-black text-slate-700">كلمة المرور</label>
            <div className="relative flex items-center">
              <Lock className="w-4 h-4 text-slate-400 absolute right-3.5 pointer-events-none" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-11 pr-10 pl-4 bg-slate-50 rounded-xl border border-slate-200 text-xs font-bold outline-none focus:border-[#00aaff] focus:bg-white transition"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 rounded-xl bg-gradient-to-r from-[#00aaff] to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-black text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isSignUp ? (
              "إنشاء الحساب"
            ) : (
              "تسجيل الدخول"
            )}
          </button>
        </form>

        <div className="pt-5 mt-5 border-t border-slate-100 text-center">
          <p className="text-xs text-slate-500 font-bold">
            {isSignUp ? "لديك حساب بالفعل؟" : "ليس لديك حساب بعد؟"}{" "}
            <button
              type="button"
              onClick={() => {
                setIsSignUp(!isSignUp);
                setErrorMsg("");
              }}
              className="text-[#00aaff] hover:underline font-black cursor-pointer"
            >
              {isSignUp ? "تسجيل الدخول" : "أنشئ حساباً الآن"}
            </button>
          </p>
        </div>

      </div>
    </div>
  );
}