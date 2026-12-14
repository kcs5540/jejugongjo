"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { SITE_CONFIG } from "@/config/siteConfig";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "태양광 발전시설이 없는 단독주택도 26년 히트펌프 보조금을 신청할 수 있나요?",
    answer:
      "네, 가능합니다! 2026년 10월 29일 제주특별자치도 지침 개정에 따라 태양광이 없어도 등유·LPG·가스 보일러를 사용하는 제주 도내 단독주택 소유자 또는 세대주라면 신청하실 수 있습니다. (단, 2026년 하반기부터 연립주택·도시가스 공급 가구·2027.12.31 이전 만료 임대차는 제외됩니다.)",
  },
  {
    question: "정부 지원금과 자부담금은 정확히 얼마이며, 무이자 할부가 가능한가요?",
    answer:
      "설치비 기준 1대당 최대 1,400만 원 범위에서 국비+도비 70%(최대 980만 원)가 지원되며, 고객 자부담 30%(최대 420만 원)는 신한카드 12개월 무이자 할부(계좌이체/카드결제 가능)로 부담을 나누실 수 있습니다. 난방 면적이 넓거나 세대 분리 시 주택당 최대 2대까지 선착순 지원됩니다.",
  },
  {
    question: "히트펌프를 쓰면 집 전기요금 누진세 폭탄을 맞지 않나요?",
    answer:
      "아닙니다. 히트펌프 전용 5kW 계량기를 별도 신설하므로 집 전기와 합산되지 않아 주택용 누진 구간이 오르지 않습니다. 한전 요금표(2026.6.1 시행) 기준 기본요금 월 30,800원(5kW) + 겨울철 전력량 요금 119.0원/kWh가 적용됩니다.",
  },
  {
    question: "대상자로 선정되면 어떤 서류와 절차를 진행하나요?",
    answer:
      "선착순 접수 후 도청 선정 문자를 받으시면 ① 자부담금 결제(계좌이체/카드), ② 신분증 사진(일반전기 5kW 신청용), ③ 3년 의무사용 동의서(전자서명 링크)를 진행하며, 제주도 설치 승인 후 시공이 시작됩니다. 승인일로부터 90일 이내 설치확인서를 제출하면 완료됩니다.",
  },
  {
    question: "설치 후 무상 보증과 A/S는 어디에서 책임지나요?",
    answer: `LG 일체형 시스템보일러 기준 기본 2년 · 압축기 4년 무상 보증이 적용되며, 1995년 설립된 LG전자 공식시스템전문점 ${SITE_CONFIG.company.name} 본사(제주시 연삼로 92, 대표전화 ${SITE_CONFIG.contact.phoneDisplay})가 제주 현지에서 직접 사후관리를 책임집니다.`,
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-16">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/8 px-3.5 py-1 text-xs font-bold text-primary">
          <HelpCircle className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          자주 묻는 질문 (2026.11 공식 지침 기준)
        </span>
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">
          신청 전 가장 많이 궁금해하시는 내용
        </h2>
      </div>

      <div className="mt-8 space-y-3">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.question}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-colors"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
              >
                <span className="text-sm font-bold text-primary sm:text-base">
                  <span className="mr-2 font-extrabold text-accent">Q.</span>
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300 ${
                    isOpen ? "rotate-180 text-accent" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="border-t border-border/70 bg-muted/35 px-5 py-4 text-xs leading-relaxed text-muted-foreground sm:px-6 sm:text-sm">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
