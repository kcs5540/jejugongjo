import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/config/siteConfig";

function getLocalFallbackReply(message: string): string {
  const q = message.toLowerCase();

  // 1. 히트펌프 개념 · 원리 · 설명 질문
  if (
    q.includes("뭐야") ||
    q.includes("뭔가") ||
    q.includes("무엇") ||
    q.includes("원리") ||
    q.includes("작동") ||
    q.includes("설명") ||
    q.includes("장점")
  ) {
    return (
      "**공기열 히트펌프**는 바깥 공기 속 열을 모아 냉매로 압축해 온도를 높인 뒤, 그 열로 바닥난방·온수(또는 하우스 난방)를 만드는 고효율 장치입니다.\n\n" +
      "• **압도적 효율**: 전기 1을 쓰면 열을 **최대 4.7배** 만들어 등유·LPG 대비 난방비가 약 70% 줄어듭니다.\n" +
      "• **한파·온수**: 영하 15℃에도 평소 힘의 86%를 유지하며, 최고 **65℃** 온수를 공급합니다.\n" +
      "• **LG 일체형 / 멀티V**: 순환펌프·팽창탱크·열교환기 내장 일체형(주택용)과 염수분무 1만 시간 통과 멀티V(가온하우스용) 모두 ThinQ 앱으로 원격 관리됩니다."
    );
  }

  // 2. 가온하우스 · 농업용 · 감귤 · 구독
  if (
    q.includes("하우스") ||
    q.includes("농업") ||
    q.includes("감귤") ||
    q.includes("가온") ||
    q.includes("구독")
  ) {
    return (
      "제주 감귤·시설하우스 **가온하우스 지원사업**(한국에너지공단 소상공인 에너지효율향상 기준)은 면세사업자 농가도 사업자등록+소상공인확인서로 상담 가능합니다.\n\n" +
      `• **지원 한도**: 설비·시공비 70% 이내 (공기열 포함 시 **${SITE_CONFIG.greenhouse2027.maxLimitWithAirWater}**, 멀티V 단독 시 ${SITE_CONFIG.greenhouse2027.maxLimitMultiVOnly})\n` +
      `• **절감 효과**: 평당 연 35,000원 → 11,000원 (1,000평 기준 ${SITE_CONFIG.greenhouse2027.saving1000PyeongYear} 절감)\n` +
      `• **10년 구독**: 계약금 0원, 월 ${SITE_CONFIG.greenhouse2027.sub10YrMonthly} (아끼는 기름값 약 200만 원 − 구독료 51만 원 = **매달 약 149만 원 남음**)\n` +
      `• **일정 주의**: 점수순 선정(접수 단 2주)이므로 늦어도 2월 초 견적·서류 준비가 필수입니다. (${SITE_CONFIG.contact.phoneDisplay})`
    );
  }

  // 3. 비용 · 가격 · 자부담 · 지원금 · 할부 · 절약
  if (
    q.includes("얼마") ||
    q.includes("가격") ||
    q.includes("비용") ||
    q.includes("자부담") ||
    q.includes("지원금") ||
    q.includes("980") ||
    q.includes("420") ||
    q.includes("무이자") ||
    q.includes("할부")
  ) {
    return (
      "**주택용 난방전기화 사업 비용 구조** (사업비 한도 1,400만 원 기준):\n\n" +
      `• **정부 지원 (최대 70%)**: 최대 980만 원 지원\n` +
      `• **우리 집 자부담 (30%)**: 최대 420만 원 (**12개월 무이자 시 월 35만 원**)\n` +
      `• **월 난방비 절약**: 등유 1드럼(32.3만 원) 기준 → 히트펌프 일반용 약 9만 원 (**매달 약 23만 원 · 72% 절약**)\n` +
      `• 가온하우스는 1,000평 4세트 기준 실부담 3,467만 원(또는 계약금 0원 10년 구독 월 약 51만 원)입니다.`
    );
  }

  // 4. 보증 · A/S · 고장 · 한파 · 용량
  if (
    q.includes("보증") ||
    q.includes("a/s") ||
    q.includes("as") ||
    q.includes("수리") ||
    q.includes("고장") ||
    q.includes("한파") ||
    q.includes("추운") ||
    q.includes("평형") ||
    q.includes("용량")
  ) {
    return (
      "**(주)제주공조 × LG전자 보증 및 제주 현지 A/S 기준**입니다:\n\n" +
      `• **무상 보증**: 시공 품질 **3년**(협약 1년의 3배) / 압축기 등 핵심 부품 **4년**(제품 전체 2년)\n` +
      `• **신속 조치**: **48시간 내 조치 완료** (24시간 접수·출동, 최근 3년 평균 1.4일) / **제주 A/S 엔지니어 65명** 상주\n` +
      `• **주택용 용량**: 12kW(~30평형대) · 14kW(~35평형대) · 16kW(~40평형대) 중 현장 실사 후 맞춤 선정`
    );
  }

  // 5. 태양광 · 자격 · 단독주택 · 연립
  if (q.includes("태양광") || q.includes("자격") || q.includes("연립") || q.includes("주택") || q.includes("조건")) {
    return (
      "주택용 난방전기화 사업은 **태양광이 없어도** 등유·LPG·심야전기·화목보일러를 쓰는 제주 단독주택 소유주·세대주라면 상담 가능합니다.\n\n" +
      "• **필수 조건**: 건축물대장상 단독주택(연립 불가) · 소유주/세대주 · 데이터 연동 동의\n" +
      "• **지원 한도**: 1대당 최대 980만 원(70%) 지원, 주택당 최대 2대 선착순\n" +
      `• 본사 무료 상담: ${SITE_CONFIG.contact.phoneDisplay}`
    );
  }

  // 6. 전기요금 · 누진제 · 계량기 · 등유
  if (q.includes("전기") || q.includes("누진") || q.includes("요금") || q.includes("계량기") || q.includes("등유") || q.includes("기름")) {
    return (
      "히트펌프는 **일반용 전기요금(누진제 없음)**을 선택할 수 있어 한겨울에 많이 써도 단가가 오르지 않습니다.\n\n" +
      "• **등유 1드럼(223L) 집 기준**: 등유 32.3만 원 · LPG 41만 원 → **히트펌프 일반용 약 9만 원** (월 23.3만 원 절약)\n" +
      "• **여름철 온수만 사용 시**: 월 약 3.8만 원 (등유 5.9만 · LPG 7.5만)\n" +
      `정확한 계약 전력과 설치 위치는 무료 현장 확인 시 본사 팀이 점검해 드립니다. (${SITE_CONFIG.contact.phoneDisplay})`
    );
  }

  // 7. 서류 · 절차 · 언제 · 일정
  if (q.includes("서류") || q.includes("절차") || q.includes("방법") || q.includes("언제") || q.includes("일정") || q.includes("선착순") || q.includes("점수")) {
    return (
      "**진행 절차 및 일정 안내**:\n\n" +
      "1. **주택용 (선착순)**: 사전 상담 및 서류 준비 → 지자체 방문 접수(주민) → 선정 후 90일 이내 설치 → 보조금 정산(위임장 작성 시 LG/본사 진행)\n" +
      "2. **가온하우스 (점수순)**: 접수 기간이 **단 2주**이므로 늦어도 **2월 초까지** 견적 의뢰 + 사업자등록·소상공인확인서(☏1357) 준비 필수\n" +
      `• 본사 무료 상담 접수: ${SITE_CONFIG.contact.phoneDisplay}`
    );
  }

  // 8. 소상공인 · 숙박업소
  if (q.includes("소상공인") || q.includes("호텔") || q.includes("모텔") || q.includes("펜션") || q.includes("숙박") || q.includes("상가")) {
    return (
      "한국에너지공단 소상공인 에너지효율향상 지원사업은 **업종 제한이 없어** 호텔·모텔·펜션 등 숙박업소도 공기열 포함 시 최대 1.5억 원(70%) 지원 검토가 가능합니다.\n\n" +
      `아래 무료 상담 접수 폼이나 본사 대표전화(${SITE_CONFIG.contact.phoneDisplay})로 객실 수와 보일러 용량을 알려주세요!`
    );
  }

  // 9. 사회복지시설
  if (q.includes("복지") || q.includes("경로당") || q.includes("요양") || q.includes("시설")) {
    return (
      "사회복지시설(경로당·요양원·복지관 등)은 시설 규모와 인가 유형에 맞춘 별도 복지시설 난방전기화 트랙으로 안내해 드립니다.\n\n" +
      `32년차 LG전자 공식시스템전문점 ${SITE_CONFIG.company.name} 본사(${SITE_CONFIG.contact.phoneDisplay})로 연락주시면 맞춤 설계를 도와드립니다.`
    );
  }

  return (
    `문의 감사합니다! **${SITE_CONFIG.company.name}(LG전자 공식전문점)** 24시 AI 상담입니다.\n\n` +
    "아래 주제 중 궁금한 키워드를 말씀해 주시면 바로 자세히 안내해 드립니다:\n" +
    "• **원리·장점**: \"히트펌프가 뭐야?\"\n" +
    "• **주택용**: \"자부담 얼마야?\", \"태양광 없어도 돼?\", \"전기요금 누진제\"\n" +
    "• **가온하우스**: \"감귤하우스 1,000평 구독·절감액\", \"신청 일정\"\n" +
    `• **직통 상담**: ${SITE_CONFIG.contact.phoneDisplay}`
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
