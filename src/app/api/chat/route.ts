import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/config/siteConfig";

function getLocalFallbackReply(message: string): string {
  const q = message.toLowerCase();

  if (q.includes("태양광") || q.includes("자격") || q.includes("연립") || q.includes("주택")) {
    return (
      "2026년 10월 29일 제주도 지침 개정에 따라 **태양광이 없어도** 등유·LPG·가스 보일러를 쓰는 제주 도내 단독주택 소유자/세대주라면 신청 가능합니다. (연립주택·도시가스 가구는 제외)\n\n" +
      `• 지원금: 1대당 1,400만 원 기준 **정부지원 980만 원(70%) + 자부담 420만 원(신한카드 12개월 무이자)**, 주택당 최대 2대 선착순\n` +
      `• 본사 상담: ${SITE_CONFIG.contact.phoneDisplay}`
    );
  }

  if (q.includes("전기") || q.includes("누진") || q.includes("요금") || q.includes("계량기")) {
    return (
      "히트펌프는 전용 5kW 계량기를 신설해 집 전기와 분리 계산되므로 **주택용 누진세가 적용되지 않습니다.**\n\n" +
      `• 기본요금: ${SITE_CONFIG.policy2026.meterBaseFee}\n` +
      `• 전력량 요금: ${SITE_CONFIG.policy2026.meterUsageFee}\n` +
      "정확한 계약 전력과 설치 위치는 무료 실사 시 본사 팀이 점검해 드립니다."
    );
  }

  if (q.includes("서류") || q.includes("절차") || q.includes("선정") || q.includes("qr")) {
    return (
      "신청은 ① 상담 → ② LG 온라인 사전답사('제주공조' 선택) → ③ 읍·면·동 신청서 접수 → ④ 선착순 선정 → ⑤ 자부담 결제(420만 원)·신분증(일반전기 5kW)·3년 의무사용 동의서 → ⑥ 시공 순으로 진행됩니다.\n\n" +
      `• 본사 대표전화: ${SITE_CONFIG.contact.phoneDisplay}`
    );
  }

  if (q.includes("복지") || q.includes("경로당") || q.includes("요양") || q.includes("시설")) {
    return (
      "사회복지시설(경로당·요양원·복지관 등)은 시설 규모와 인가 유형에 맞춘 별도 지원 트랙으로 안내해 드립니다.\n\n" +
      `1995년 설립 LG전자 공식시스템전문점 ${SITE_CONFIG.company.name} 본사(${SITE_CONFIG.contact.phoneDisplay})로 연락주시면 맞춤 설계를 도와드립니다.`
    );
  }

  if (
    q.includes("소상공인") ||
    q.includes("호텔") ||
    q.includes("모텔") ||
    q.includes("펜션") ||
    q.includes("숙박") ||
    q.includes("상가")
  ) {
    return (
      "호텔·모텔·펜션 등 숙박업소와 소상공인 사업장은 온수 사용량이 많아 다중 히트펌프·축열조 조합 설계 시 유지비 절감 효과가 매우 큽니다.\n\n" +
      `아래 무료 실사 폼이나 본사 대표전화(${SITE_CONFIG.contact.phoneDisplay})로 객실 수와 보일러 용량을 알려주세요!`
    );
  }

  return (
    `안녕하세요! 1995년 설립 32년차 LG전자 공식시스템전문점 ${SITE_CONFIG.company.name} 본사입니다.\n\n` +
    "• 단독주택: 최대 980만 원(70%) 지원 · 자부담 420만 원(12개월 무이자) · 태양광 무관\n" +
    "• 전용 5kW 계량기: 월 30,800원 + 겨울철 119원/kWh (누진제 미적용)\n" +
    `• 본사 대표전화: ${SITE_CONFIG.contact.phoneDisplay}`
  );
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { message?: string };
    const message = (body.message ?? "").trim();

    if (!message) {
      return NextResponse.json(
        { reply: "궁금하신 내용을 입력해 주세요." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({
        reply: getLocalFallbackReply(message),
        source: "local-fallback",
      });
    }

    const systemPrompt =
      `너는 1995년 설립 32년차 LG전자 공식시스템전문점 '${SITE_CONFIG.company.name}' 본사(대표전화 ${SITE_CONFIG.contact.phoneDisplay}, 제주시 연삼로 92)의 24시 AI 안내 도우미다. ` +
      "제주 2026년 10월 29일 개정 지침 기준으로 정확히 안내하라: " +
      "1) 단독주택 등유·LPG·가스 보일러 교체 대상, 태양광 없어도 신청 가능, 연립주택·도시가스 가구 제외, 주택당 최대 2대 선착순. " +
      "2) 1대당 최대 1,400만 원 범위 내 정부지원 980만 원(70%), 자부담 420만 원(30%, 신한카드 12개월 무이자). " +
      "3) 제품: LG 일체형 시스템보일러(12·14·16kW) + 축열조(300~500L), 기본 2년/압축기 4년 무상. " +
      "4) 전용 5kW 계량기 신설 시 기본요금 월 30,800원 + 겨울철 119.0원/kWh, 주택용 누진제 미적용. " +
      "5) 사회복지시설·소상공인(숙박업소)도 맞춤 상담 가능. 친절하고 간결하게 답변하고 무료 실사 신청이나 064-745-9977 전화를 안내하라.";

    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [{ text: `${systemPrompt}\n\n고객 질문: ${message}` }],
            },
          ],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 380,
          },
        }),
      }
    );

    if (!geminiRes.ok) {
      return NextResponse.json({
        reply: getLocalFallbackReply(message),
        source: "local-fallback",
      });
    }

    const data = (await geminiRes.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };

    const replyText =
      data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
      getLocalFallbackReply(message);

    return NextResponse.json({ reply: replyText, source: "gemini" });
  } catch {
    return NextResponse.json({
      reply: getLocalFallbackReply(""),
      source: "local-fallback",
    });
  }
}
