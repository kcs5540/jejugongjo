import { NextResponse } from "next/server";
import { isSupabaseConfigured, supabaseRest } from "@/lib/supabaseAdmin";

// jeju-ai 무료 플랜 7일 미접속 자동 Pause 방지용 Keep-Alive 핑
export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ ok: true, db: "not_configured" });
  }

  try {
    const res = await supabaseRest("?select=id&limit=1", { method: "GET" });
    return NextResponse.json({
      ok: res.ok,
      db: res.ok ? "alive" : "error",
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json({ ok: false, db: "unreachable" }, { status: 500 });
  }
}
