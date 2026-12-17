import { NextResponse } from "next/server";
import { isSupabaseConfigured, supabaseRest } from "@/lib/supabaseAdmin";

const SECTOR_LABEL: Record<string, string> = {
  residential: "주택용",
  greenhouse: "가온하우스",
  commercial: "소상공인·숙박",
  welfare: "사회복지시설",
};

const STATUS_LABEL: Record<string, string> = {
  new: "신규접수",
  contacted: "통화완료",
  site_visit: "현장확인",
  scheduled: "실사예약",
  contracted: "계약완료",
  closed: "종료",
};

interface ConsultRow {
  created_at: string;
  status: string;
  sector: string;
  name: string;
  phone: string;
  region_city: string;
  region_detail: string | null;
  current_heating: string | null;
  area_pyeong: number | null;
  crop_type: string | null;
  calculator_summary: string | null;
  note: string | null;
  utm_source: string | null;
  admin_memo: string | null;
  assigned_to?: string | null;
  estimated_amount?: string | null;
  follow_up_date?: string | null;
}

function escapeCell(v: unknown) {
  const s = String(v ?? "").replace(/"/g, '""');
  return `"${s}"`;
}

// 시안 작업 중 비밀번호 없이 바로 접근 (정식 오픈 시 true로 복구)
const REQUIRE_ADMIN_AUTH = false;

async function handleExport(password: string, sector: string) {
  if (REQUIRE_ADMIN_AUTH) {
    const expected = process.env.ADMIN_PASSWORD || "jeju1995";
    if (password !== expected) {
      return NextResponse.json({ error: "관리자 비밀번호가 올바르지 않습니다." }, { status: 401 });
    }
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "DB 미연결 상태입니다." }, { status: 400 });
  }

  const sectorFilter =
    sector && sector !== "all" ? `&sector=eq.${encodeURIComponent(sector)}` : "";
  const res = await supabaseRest(
    `?select=*&order=created_at.desc&limit=500${sectorFilter}`,
    { method: "GET" }
  );

  if (!res.ok) {
    const errText = await res.text();
    return NextResponse.json({ error: errText }, { status: 500 });
  }

  const items = (await res.json()) as ConsultRow[];
  const headers = [
    "접수일시",
    "상태",
    "분야",
    "성함/상호",
    "연락처",
    "시",
    "읍면동",
    "기존난방",
    "면적(평)",
    "재배작물",
    "시뮬레이터요약",
    "고객메모",
    "유입채널(UTM)",
    "담당자",
    "안내견적",
    "실사/재연락일",
    "관리자메모",
  ];

  const rows = items.map((r) => [
    new Date(r.created_at).toLocaleString("ko-KR", { timeZone: "Asia/Seoul" }),
    STATUS_LABEL[r.status] || r.status,
    SECTOR_LABEL[r.sector] || r.sector,
    r.name,
    r.phone,
    r.region_city,
    r.region_detail || "",
    r.current_heating || "",
    r.area_pyeong ?? "",
    r.crop_type || "",
    r.calculator_summary || "",
    r.note || "",
    r.utm_source || "",
    r.assigned_to || "미배정",
    r.estimated_amount || "",
    r.follow_up_date || "",
    r.admin_memo || "",
  ]);

  const csv =
    "\uFEFF" +
    [headers.map(escapeCell).join(","), ...rows.map((r) => r.map(escapeCell).join(","))].join(
      "\r\n"
    );

  const dateStr = new Date().toISOString().slice(0, 10);
  const utf8Name = encodeURIComponent(`제주공조_상담접수_${dateStr}.csv`);

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="jejugongjo_consults_${dateStr}.csv"; filename*=UTF-8''${utf8Name}`,
      "Cache-Control": "no-store",
    },
  });
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const password = searchParams.get("password") || "";
  const sector = searchParams.get("sector") || "all";
  return handleExport(password, sector);
}

export async function POST(req: Request) {
  const formData = await req.formData();
  const password = String(formData.get("password") ?? "");
  const sector = String(formData.get("sector") ?? "all");
  return handleExport(password, sector);
}
