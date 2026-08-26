import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password, fullName } = body;

    const SUPABASE_URL = "https://ylvpcyqzzrnwjyvsrqcz.supabase.co";
    const SUPABASE_ANON_KEY =
      "sb_publishable_qqlHrFrWb3hBWguTE-Zvig_ViYdYv2s";

    const res = await fetch(`${SUPABASE_URL}/auth/v1/signup`, {
      method: "POST",
      headers: {
        "apikey": SUPABASE_ANON_KEY,
        "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email?.trim(),
        password: password,
        data: {
          full_name: fullName,
        },
      }),
      cache: "no-store",
    });

    const data = await res.json().catch(() => null);

    if (!res.ok) {
      const errorDetail =
        data?.msg ||
        data?.message ||
        data?.error_description ||
        `خطأ من السيرفر (${res.status})`;
      return NextResponse.json({ error: errorDetail }, { status: res.status });
    }

    return NextResponse.json({ success: true, data });
  } catch (err: any) {
    const exactError = err?.cause?.message || err?.message || String(err);
    return NextResponse.json(
      { error: `تفاصيل الخلل: ${exactError}` },
      { status: 500 }
    );
  }
}