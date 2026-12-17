import { NextResponse } from "next/server";
import { isSupabaseConfigured, supabaseRest } from "@/lib/supabaseAdmin";

// 시안 작업 중 비밀번호 없이 바로 접근 (정식 오픈 시 true로 복구)
const REQUIRE_ADMIN_AUTH = false;

function isAuthorized(req: Request) {
  if (!REQUIRE_ADMIN_AUTH) return true;
  const expected = process.env.ADMIN_PASSWORD || "jeju1995";
  const provided = req.headers.get("x-admin-password") || "";
  return provided === expected;
}

export async function GET(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "관리자 비밀번호가 올바르지 않습니다." }, { status: 401 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({
      configured: false,
      items: [],
      message: "Supabase 환경변수(NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)가 아직 설정되지 않았습니다.",
    });
  }

  try {
    const res = await supabaseRest("?select=*&order=created_at.desc&limit=300", {
      method: "GET",
    });
    if (!res.ok) {
      const errText = await res.text();
      return NextResponse.json({ error: errText }, { status: 500 });
    }
    const items = await res.json();
    return NextResponse.json({ configured: true, items });
  } catch (err) {
    console.error("GET /api/admin/consults error:", err);
    return NextResponse.json({ error: "조회 실패" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "관리자 비밀번호가 올바르지 않습니다." }, { status: 401 });
  }
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "DB 미연결 상태입니다." }, { status: 400 });
  }

  try {
    const body = await req.json();
    const id = String(body.id ?? "").trim();
    if (!id) {
      return NextResponse.json({ error: "id가 필요합니다." }, { status: 400 });
    }

    const updatePayload: Record<string, unknown> = {
      updated_at: new Date().toISOString(),
    };
    if (body.status) updatePayload.status = String(body.status);
    if (typeof body.admin_memo === "string") updatePayload.admin_memo = body.admin_memo;
    if (body.assigned_to !== undefined) {
      updatePayload.assigned_to = body.assigned_to ? String(body.assigned_to) : null;
    }
    if (body.estimated_amount !== undefined) {
      updatePayload.estimated_amount = body.estimated_amount ? String(body.estimated_amount) : null;
    }
    if (body.follow_up_date !== undefined) {
      updatePayload.follow_up_date = body.follow_up_date ? String(body.follow_up_date) : null;
    }
    if (Array.isArray(body.consultation_logs)) {
      updatePayload.consultation_logs = body.consultation_logs;
    }

    const res = await supabaseRest(`?id=eq.${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify(updatePayload),
    });

    if (!res.ok) {
      const errText = await res.text();
      return NextResponse.json({ error: errText }, { status: 500 });
    }
    const updated = await res.json();
    return NextResponse.json({ ok: true, item: updated[0] ?? null });
  } catch (err) {
    console.error("PATCH /api/admin/consults error:", err);
    return NextResponse.json({ error: "업데이트 실패" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "관리자 비밀번호가 올바르지 않습니다." }, { status: 401 });
  }
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "DB 미연결 상태입니다." }, { status: 400 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = String(searchParams.get("id") ?? "").trim();
    if (!id) {
      return NextResponse.json({ error: "id가 필요합니다." }, { status: 400 });
    }

    const res = await supabaseRest(`?id=eq.${encodeURIComponent(id)}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      const errText = await res.text();
      return NextResponse.json({ error: errText }, { status: 500 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/admin/consults error:", err);
    return NextResponse.json({ error: "삭제 실패" }, { status: 500 });
  }
}
