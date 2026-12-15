import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/config/siteConfig";

function getLocalFallbackReply(message: string): string {
  const q = message.toLowerCase();

  if (
    q.includes("하우스") ||
    q.includes("농업") ||
    q.includes("감귤") ||
    q.includes("가온") ||
    q.includes("구독")
  ) {
    return (
      "제주 감귤·시설하우스 가온 지원사업(한국에너지공단 소상공인 에너지효율향상 기준)은 면세사업자 농가도 사업자등록+소상공인확인서로 상담 가능합니다.\n\n" +
      `• 지원 한도: 설비·시공비 70% 이내 (공기열 포함 시 **${SITE_CONFIG.greenhouse2027.maxLimitWithAirWater}**, 멀티V 단독 시 ${SITE_CONFIG.greenhouse2027.maxLimitMultiVOnly})\n` +
      `• 절감 효과: 평당 연 35,000원 → 11,000원 (1,000평 기준 ${SITE_CONFIG.greenhouse2027.saving1000PyeongYear} 절감)\n` +
      `• 10년 구독: 계약금 0원, 월 ${SITE_CONFIG.greenhouse2027.sub10YrMonthly} (매달 아끼는 기름값 약 200만 원 기준 첫 달부터 약 149만 원 남음)\n` +
      `• 본사 무료 상담 접수: ${SITE_CONFIG.contact.phoneDisplay}`
    );
  }

  if (q.includes("태양광") || q.includes("자격") || q.includes("연립") || q.includes("주택")) {
    return (
      "주택용 난방전기화 사업은 **태양광이 없어도** 등유·LPG·심야전기·화목보일러를 쓰는 제주 단독주택 소유주·세대주라면 상담 가능합니다. (연립주택 제외)\n\n" +
      `• 지원금: 사업비 한도 ${SITE_CONFIG.residential2027.totalCap} 기준 **${SITE_CONFIG.residential2027.govSupport}(70%) + 자부담 ${SITE_CONFIG.residential2027.selfPay}(${SITE_CONFIG.residential2027.installment})**\n` +
      `• 난방비: 등유 1드럼(220L) 기준 월 32.3만 원 → 히트펌프 일반용 약 9만 원 (72%↓)\n` +
      `• 본사 상담: ${SITE_CONFIG.contact.phoneDisplay}`
    );
  }

  if (q.includes("전기") || q.includes("누진") || q.includes("요금") || q.includes("계량기")) {
    return (
      "히트펌프는 일반용 전기요금(누진제 없음)을 선택할 수 있어 많이 써도 단가가 오르지 않습니다.\n\n" +
      `• 주택용 월 난방비(등유 1드럼 기준): 약 9만 원 (등유 대비 월 약 23만 원 절약)\n` +
      `• 여름철 온수만 사용 시: 월 약 3.8만 원\n` +
      "정확한 계약 전력과 설치 위치는 무료 현장 확인 시 본사 팀이 점검해 드립니다."
    );
  }

  if (q.includes("소상공인") || q.includes("호텔") || q.includes("모텔") || q.includes("펜션") || q.includes("숙박")) {
    return (
      "한국에너지공단 소상공인 에너지효율향상 지원사업은 **업종 제한이 없어** 호텔·모텔·펜션 등 숙박업소도 공기열 포함 시 최대 1.5억 원(70%) 지원 검토가 가능합니다.\n\n" +
      `아래 무료 상담 접수 폼이나 본사 대표전화(${SITE_CONFIG.contact.phoneDisplay})로 객실 수와 보일러 용량을 알려주세요!`
    );
  }

  if (q.includes("복지") || q.includes("경로당") || q.includes("요양") || q.includes("시설")) {
    return (
      "사회복지시설(경로당·요양원·복지관 등)은 시설 규모와 인가 유형에 맞춘 별도 복지시설 난방전기화 트랙으로 안내해 드립니다.\n\n" +
      `32년차 LG전자 공식시스템전문점 ${SITE_CONFIG.company.name} 본사(${SITE_CONFIG.contact.phoneDisplay})로 연락주시면 맞춤 설계를 도와드립니다.`
    );
  }

  return (
    `안녕하세요! 2026 제주 난방전기화 종합 1위 · 32년차 LG전자 공식시스템전문점 ${SITE_CONFIG.company.name} 본사입니다.\n\n` +
    "• 주택용: 최대 980만 원(70%) 지원 · 자부담 월 35만 원(12개월 무이자)\n" +
    "• 가온하우스(농업용)·소상공인: 최대 70%(공기열 포함 시 1.5억 한도) · 1,000평 연 2,400만 절감\n" +
    `• 본사 무료 상담 접수: ${SITE_CONFIG.contact.phoneDisplay}`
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
      `너는 2026 제주 난방전기화 종합 1위이자 1995년 설립 32년차 LG전자 공식시스템전문점 '${SITE_CONFIG.company.name}' 본사(대표전화 ${SITE_CONFIG.contact.phoneDisplay}, 제주시 연삼로 92)의 24시 AI 상담 도우미다. ` +
      "반드시 아래 2026년 사업 기준(2027년 공고 확정 시 변동 가능)에 맞춰 정확하고 간결하게 안내하고, '신청' 대신 '상담 신청' 또는 '상담 접수' 표현을 사용하라: " +
      "1) 주택용: 단독주택(연립 불가), 태양광 무관, 최대 1,400만 원 기준 정부지원 980만 원(70%), 자부담 420만 원(12개월 무이자 월 35만 원), 12·14·16kW LG 일체형 시스템보일러, 시공 3년·핵심부품 4년 무상, 제주 엔지니어 65명·48시간 조치. 등유 1드럼(32.3만) 대비 히트펌프 일반용 약 9만 원(72%↓). " +
      "2) 가온하우스(농업용): 한국에너지공단 소상공인 에너지효율향상 지원사업(면세농가도 사업자등록+소상공인확인서로 가능, 업종 제한 없음), 설치비 70% 이내(공기열 포함 최대 1.5억, 멀티V만 3,000만), 평당 연 35,000원→11,000원(1,000평 연 2,400만 절감), 10년 구독 월 약 51만 원(매달 약 149만 남음), 점수순(접수 2주, 2월 초 준비). " +
      "3) 소상공인·숙박업소(업종 제한 없음, 70% 최대 1.5억) 및 사회복지시설(전용 트랙)도 맞춤 상담 가능. 무료 상담 접수 폼 또는 064-745-9977 전화를 안내하라.";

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
            maxOutputTokens: 450,
          },
        }),
      }
    );

    if (!geminiRes.ok) {
      return NextResponse.json({
        reply: getLocalFallbackReply(message),
        source: "fallback-on-api-error",
      });
    }

    const data = (await geminiRes.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };

    const reply =
      data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
      getLocalFallbackReply(message);

    return NextResponse.json({ reply, source: "gemini" });
  } catch {
    return NextResponse.json({
      reply:
        `잠시 연결이 원활하지 않습니다. 본사 대표전화(${SITE_CONFIG.contact.phoneDisplay})로 연락 주시면 바로 안내해 드리겠습니다.`,
      source: "error-fallback",
    });
  }
}
