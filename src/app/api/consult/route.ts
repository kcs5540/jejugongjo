import { NextResponse } from "next/server";
import { isSupabaseConfigured, supabaseRest } from "@/lib/supabaseAdmin";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body.name ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const regionCity = String(body.regionCity ?? "제주시").trim();
    const regionDetail = String(body.regionDetail ?? "").trim();
    const sector = String(body.sector ?? "residential").trim();
    const currentHeating = String(body.currentHeating ?? "").trim();
    const areaPyeong = body.areaPyeong ? Number(body.areaPyeong) : null;
    const cropType = String(body.cropType ?? "").trim();
    const calculatorSummary = String(body.calculatorSummary ?? "").trim();
    const note = String(body.note ?? "").trim();
    const utmSource = String(body.utmSource ?? "").trim();
    const utmMedium = String(body.utmMedium ?? "").trim();
    const utmCampaign = String(body.utmCampaign ?? "").trim();

    if (!name || phone.replace(/\D/g, "").length < 10) {
      return NextResponse.json(
        { error: "성함과 연락 가능한 휴대폰 번호를 정확히 입력해 주세요." },
        { status: 400 }
      );
    }

    const payload = {
      name,
      phone,
      region_city: regionCity,
      region_detail: regionDetail || null,
      sector,
      inquiry_type:
        sector === "greenhouse"
          ? "가온하우스 지원사업"
          : sector === "commercial"
            ? "소상공인·숙박업소"
            : sector === "welfare"
              ? "사회복지시설"
              : "주택용 난방전기화",
      current_heating: currentHeating || null,
      area_pyeong: Number.isFinite(areaPyeong) ? areaPyeong : null,
      crop_type: cropType || null,
      calculator_summary: calculatorSummary || null,
      note: note || null,
      utm_source: utmSource || null,
      utm_medium: utmMedium || null,
      utm_campaign: utmCampaign || null,
      status: "new",
    };

    let saved = false;
    if (isSupabaseConfigured()) {
      const res = await supabaseRest("", {
        method: "POST",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const errText = await res.text();
        console.error("Supabase insert failed:", errText);
        return NextResponse.json(
          { error: "DB 저장 중 오류가 발생했습니다. 전화(064-745-9977)로 문의해 주세요." },
          { status: 500 }
        );
      }
      saved = true;
    }

    // 선택적 실시간 알림 웹훅 (카카오/슬랙/메일 자동화 연동용)
    const webhookUrl = process.env.CONSULT_WEBHOOK_URL;
    if (webhookUrl) {
      fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event: "new_consultation",
          data: payload,
        }),
      }).catch((err) => console.error("Webhook notify failed:", err));
    }

    return NextResponse.json({
      ok: true,
      savedToDb: saved,
      message: saved
        ? "상담 접수가 정상적으로 저장되었습니다."
        : "상담 접수가 완료되었습니다 (DB 환경변수 연결 시 자동 저장됩니다).",
    });
  } catch (err) {
    console.error("POST /api/consult error:", err);
    return NextResponse.json(
      { error: "요청 처리 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
