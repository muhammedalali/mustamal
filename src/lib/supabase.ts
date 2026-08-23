import { createClient as createSupabaseClient } from "@supabase/supabase-js";

export function createClient() {
  const isBrowser = typeof window !== "undefined";

  // يرسل المتصفح الطلب إلى alepposyapp.com/supabase-api ويتولى Vercel التمرير لتجاوز أي حجب محلي
  const supabaseUrl = isBrowser
    ? `${window.location.origin}/supabase-api`
    : (process.env.NEXT_PUBLIC_SUPABASE_URL || "https://ylvpcpqzzrnwjyvsrqcz.supabase.co");

  const supabaseAnonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    "sb_publishable_qqlHrFrWb3hBWguTE-Zvig_ViYdYv2s";

  return createSupabaseClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  });
}