"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const FAQS = [
  {
    q: "주택용 난방전기화 사업은 태양광이 꼭 있어야 하나요?",
    a: "아닙니다. 지침 개정으로 태양광 설치 여부와 관계없이 건축물대장상 단독주택 소유주·세대주라면 상담 및 진행이 가능합니다. (연립주택·도시가스 공급 가구 제외, 2027년 공고 확정 시 세부 요건 재안내)",
  },
  {
    q: "주택용 설치 자부담은 얼마이고, 할부도 되나요?",
    a: "사업비 한도 1,400만 원 기준 정부 지원 최대 70%(980만 원) 적용 시 자부담은 최대 420만 원입니다. 12개월 무이자 적용 시 월 35만 원 수준으로 나눠 낼 수 있으며, 일반용 전기요금(누진제 없음) 선택 시 등유 1드럼 기준 매달 약 23만 원 난방비가 절감됩니다.",
  },
  {
    q: "가온하우스(농업용)는 면세사업자 농가도 지원받을 수 있나요?",
    a: "네, 가능합니다. 한국에너지공단 소상공인 에너지효율향상 지원사업은 업종 제한이 없으며, 면세사업자 농가도 사업자등록 후 중소기업확인서(소상공인 ☏1357)를 발급받으시면 설비·시공비 70% 이내(공기열 포함 시 최대 1.5억 원) 지원을 검토할 수 있습니다. 단, 부가세 10%는 별도입니다.",
  },
  {
    q: "가온하우스는 선착순인가요? 언제 준비해야 하나요?",
    a: "주택용은 선착순이지만, 가온하우스(공단 소상공인 사업)는 접수 기간(단 2주) 내 제출 서류를 100점 만점 기준(70점 이상) 점수순으로 선정합니다. 접수가 짧기 때문에 늦어도 2월 초까지 견적 의뢰와 사업자등록·소상공인확인서를 미리 준비하시는 것이 좋습니다.",
  },
  {
    q: "1,000평 하우스에 구독(월 납부)으로도 설치할 수 있나요?",
    a: "네. 공기열 1대 + 멀티V 3대 조합(실부담 3,467만 원 기준)을 10년 구독으로 진행하면 계약금 0원, 월 약 51만 원에 시작할 수 있습니다. 등유 대비 매달 아끼는 기름값(약 200만 원)에서 구독료를 빼도 첫 달부터 매달 약 149만 원이 남는 구조입니다.",
  },
  {
    q: "소상공인 숙박업소(펜션·모텔)나 사회복지시설도 상담 가능한가요?",
    a: "네, 모두 가능합니다. 숙박업소·상가는 업종 제한 없는 소상공인 에너지효율향상 지원사업(최대 70%·1.5억 한도)으로, 사회복지시설은 복지시설 전용 보조금 트랙으로 (주)제주공조 본사가 맞춤 설계와 서류를 안내해 드립니다.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-16">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary">
          <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
          자주 묻는 질문
        </span>
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          주택용 · 가온하우스 · 숙박업소 궁금한 점 모음
        </h2>
      </div>

      <div className="mt-8 space-y-3">
        {FAQS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.q}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-xs"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-extrabold text-foreground hover:bg-muted/40 sm:px-6"
              >
                <span className="text-sm sm:text-base">{item.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-primary transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="border-t border-border/70 bg-muted/25 px-5 py-4 text-xs leading-relaxed text-muted-foreground sm:px-6 sm:text-sm">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
