import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { email, password, fullName } = await req.json();

    const supabaseUrl = "https://ylvpcpqzzrnwjyvsrqcz.supabase.co";
    const supabaseAnonKey = "sb_publishable_qqlHrFrWb3hBWguTE-Zvig_ViYdYv2s";

    const response = await fetch(`${supabaseUrl}/auth/v1/signup`, {
      method: "POST",
      headers: {
        "apikey": supabaseAnonKey,
        "Authorization": `Bearer ${supabaseAnonKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
        data: {
          full_name: fullName,
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.msg || data.message || data.error_description || "تعذر إنشاء الحساب" },
        { status: response.status }
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "حدث خطأ غير متوقع في الاتصال" },
      { status: 500 }
    );
  }
}