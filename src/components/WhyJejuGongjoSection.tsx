"use client";

import { useState } from "react";
import {
  Award,
  ClipboardCheck,
  Clock,
  ExternalLink,
  FileCheck2,
  MapPin,
  ShieldCheck,
  Users,
  Wind,
  Wrench,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/siteConfig";

const TRUST_METRICS = [
  { icon: ShieldCheck, value: "32년차", label: "LG전자 공식전문점", sub: "1995년 설립 · 건설업 등록 기업" },
  { icon: Award, value: "LG전자 1위", label: "난방전기화 종합평가 1위", sub: "LG전자 공식전문점 (주)제주공조" },
  { icon: Clock, value: "신속 대응", label: "제주 현지 전담 A/S", sub: "설치부터 사후관리까지 직접 책임" },
  { icon: Users, value: "전담 시공", label: "건설업 등록 전문기업", sub: "사전 답사부터 서류 대행까지 원스톱" },
];

const PRINCIPLE_STEPS = [
  {
    id: 0,
    title: "① 바깥 공기열 흡수",
    subtitle: "증발 (Evaporation)",
    desc: "실외기가 제주 바람과 바깥 공기의 열을 끌어들이고, 차가운 냉매가 공기 속 열을 흡수합니다.",
    highlight: "전기 1로 열 최대 4.7배 생산",
  },
  {
    id: 1,
    title: "② 압축 · 고온 승온",
    subtitle: "압축 (Compression)",
    desc: "LG 고효율 인버터 압축기가 냉매를 압축해 영하 15℃ 한파에도 86%의 난방 힘을 유지하며 온도를 높입니다.",
    highlight: "한파 86% 유지 (타사 81%)",
  },
  {
    id: 2,
    title: "③ 물 · 실내 열 전달",
    subtitle: "응축 (Condensation)",
    desc: "뜨거워진 냉매가 일체형 열교환기·축열조의 물(최고 65℃) 또는 하우스 실내기로 열을 전달합니다.",
    highlight: "최고 온수 온도 65℃",
  },
  {
    id: 3,
    title: "④ 바닥난방 · 온수 / 하우스 냉난방",
    subtitle: "사계절 통합 제어",
    desc: "주택은 바닥난방과 온수를 한 번에, 가온하우스는 겨울 가온과 9~10월 야간 냉방·장마 제습까지 ThinQ 앱으로 관리합니다.",
    highlight: "ThinQ 스마트폰 원격 제어",
  },
];

const OFFICIAL_STEPS = [
  {
    step: "STEP 01",
    icon: ClipboardCheck,
    title: "전문점 사전 상담 접수",
    desc: "064-745-9977 또는 아래 상담 폼 접수 시 면적·기존 보일러·지원 대상을 즉시 확인해 드립니다.",
  },
  {
    step: "STEP 02",
    icon: Wind,
    title: "무료 현장 확인 · 견적",
    desc: "전문팀이 방문해 실외기·축열조 자리, 배관, 전기 용량(일반용/농업용 저압)을 점검하고 맞춤 견적을 드립니다.",
  },
  {
    step: "STEP 03",
    icon: FileCheck2,
    title: "서류 준비 · 공고 접수",
    desc: "주택용은 (주)제주공조로 서류 제출(선착순), 가온하우스는 공단 점수순(2월 초 서류 준비 · 2주 접수)으로 서류를 지원합니다.",
  },
  {
    step: "STEP 04",
    icon: Wrench,
    title: "정품 시공 · 보조금 정산",
    desc: "선정 후 안전하게 시공·시운전 검사를 완료하고, 보조금 정산과 3년 무상 시공 보증을 이어갑니다.",
  },
];

const HVAC_REFERENCES = [
  "제주문화방송(주) MBC방송국",
  "재난관리자원 통합관리센터",
  "엘리시안CC 직원식당",
  "한라초등학교 · 노형중학교",
  "한림중학교 복싱체육관",
  "함덕리·상창리 신축주택 외 다수",
];

export function WhyJejuGongjoSection() {
  const [activeStep, setActiveStep] = useState(0);
  const currentStep = PRINCIPLE_STEPS[activeStep];

  return (
    <section id="process">
      {/* 1. Full-Bleed Dark Forest Band: Trust Metrics & Before/After Proof */}
      <div className="bg-[hsl(170,40%,11%)] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-extrabold tracking-widest text-amber-300">
              02 · WHY {SITE_CONFIG.company.name} × LG전자
            </p>
            <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              설치보다 중요한 것은 그 다음입니다
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
              32년차 건설업 등록 기업 <strong className="text-white">(주)제주공조</strong>와
              제주 현지 전담팀이 시공부터 사후관리까지 끝까지 책임집니다.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_METRICS.map((m) => {
              const Icon = m.icon;
              return (
                <article
                  key={m.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#135243] text-[#ffd166]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-2xl font-black tracking-tight text-[#ffd166]">
                      {m.value}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-extrabold text-white">
                    {m.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                    {m.sub}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Crisp Before/After Cost Comparison Cards */}
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl border border-white/12 bg-white/6 p-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-bold text-amber-300">주택용 · 등유 1드럼 기준</p>
                <p className="mt-1.5 text-sm text-white/75">
                  기존 등유 <span className="line-through">월 32.3만 원</span> →{" "}
                  <strong className="text-lg text-white">히트펌프 약 9만 원</strong>
                </p>
              </div>
              <p className="mt-3 text-3xl font-extrabold tracking-tight text-amber-300 sm:mt-0">
                72% ↓
              </p>
            </div>
            <div className="flex flex-col justify-between rounded-2xl border border-white/12 bg-white/6 p-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-bold text-amber-300">가온하우스 · 연 평당 가온비</p>
                <p className="mt-1.5 text-sm text-white/75">
                  기존 열풍기 <span className="line-through">35,000원</span> →{" "}
                  <strong className="text-lg text-white">멀티V 11,000원</strong>
                </p>
              </div>
              <p className="mt-3 text-3xl font-extrabold tracking-tight text-amber-300 sm:mt-0">
                70% ↓
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Interactive Heat Pump Principle Diagram & 4-Step Process */}
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
          <div className="border-b border-border/60 bg-muted/40 px-6 py-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-extrabold text-accent">
                클릭해서 확인하는 히트펌프 원리
              </span>
              <h3 className="mt-0.5 text-lg font-extrabold text-foreground sm:text-xl">
                전기는 1만 쓰고, 열은 최대 4.7배를 만드는 공기열 순환 구조
              </h3>
            </div>
            <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold text-white">
              {currentStep.highlight}
            </span>
          </div>
        </div>

        <div className="grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-12">
          {/* Interactive Step Diagram */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-border bg-[hsl(40,30%,97%)] p-5">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {PRINCIPLE_STEPS.map((s, idx) => {
                  const isActive = activeStep === idx;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      className={`rounded-xl border p-3 text-left transition-all ${
                        isActive
                          ? "border-primary bg-primary text-white shadow-sm"
                          : "border-border bg-white text-foreground hover:border-primary/40"
                      }`}
                    >
                      <p
                        className={`text-[10px] font-bold ${
                          isActive ? "text-amber-300" : "text-muted-foreground"
                        }`}
                      >
                        STEP 0{idx + 1}
                      </p>
                      <p className="mt-1 text-xs font-extrabold leading-snug">
                        {s.title.replace(/^① |^② |^③ |^④ /, "")}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Visual SVG Schematic */}
              <div className="mt-4 rounded-xl border border-border bg-white p-4">
                <svg
                  viewBox="0 0 560 150"
                  className="h-auto w-full"
                  role="img"
                  aria-label="히트펌프 공기열 순환 도식"
                >
                  {/* Outdoor Unit */}
                  <rect
                    x="15"
                    y="25"
                    width="110"
                    height="95"
                    rx="12"
                    fill={activeStep === 0 ? "#1B5E53" : "#222222"}
                    className="transition-colors duration-300"
                  />
                  <circle
                    cx="70"
                    cy="72"
                    r="30"
                    fill="none"
                    stroke={activeStep === 0 ? "#FBBF24" : "#666666"}
                    strokeWidth="4"
                  />
                  <text x="70" y="138" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#333">
                    실외기(공기열)
                  </text>

                  {/* Arrow 1 */}
                  <line
                    x1="130"
                    y1="72"
                    x2="175"
                    y2="72"
                    stroke={activeStep === 1 ? "#E86F1F" : "#CBD5E1"}
                    strokeWidth="4"
                    strokeDasharray="6 4"
                  />

                  {/* Compressor */}
                  <rect
                    x="180"
                    y="35"
                    width="95"
                    height="75"
                    rx="12"
                    fill={activeStep === 1 ? "#E86F1F" : "#F4F1EA"}
                    stroke="#D6D3CD"
                    className="transition-colors duration-300"
                  />
                  <text
                    x="227"
                    y="77"
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="bold"
                    fill={activeStep === 1 ? "#FFFFFF" : "#222222"}
                  >
                    압축 · 승온
                  </text>
                  <text x="227" y="138" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#333">
                    최대 4.7배 효율
                  </text>

                  {/* Arrow 2 */}
                  <line
                    x1="280"
                    y1="72"
                    x2="325"
                    y2="72"
                    stroke={activeStep === 2 ? "#E86F1F" : "#CBD5E1"}
                    strokeWidth="4"
                    strokeDasharray="6 4"
                  />

                  {/* Heat Exchanger / Tank */}
                  <rect
                    x="330"
                    y="25"
                    width="95"
                    height="95"
                    rx="12"
                    fill={activeStep === 2 ? "#1B5E53" : "#F4F1EA"}
                    stroke="#D6D3CD"
                    className="transition-colors duration-300"
                  />
                  <text
                    x="377"
                    y="72"
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="bold"
                    fill={activeStep === 2 ? "#FFFFFF" : "#222222"}
                  >
                    열교환·축열
                  </text>
                  <text x="377" y="138" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#333">
                    최고 65℃ 온수
                  </text>

                  {/* Arrow 3 */}
                  <line
                    x1="430"
                    y1="72"
                    x2="468"
                    y2="72"
                    stroke={activeStep === 3 ? "#1B5E53" : "#CBD5E1"}
                    strokeWidth="4"
                    strokeDasharray="6 4"
                  />

                  {/* Home / Greenhouse */}
                  <rect
                    x="472"
                    y="30"
                    width="75"
                    height="85"
                    rx="12"
                    fill={activeStep === 3 ? "#E86F1F" : "#222222"}
                    className="transition-colors duration-300"
                  />
                  <text x="509" y="68" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FFF">
                    난방·온수
                  </text>
                  <text x="509" y="86" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#FDE68A">
                    하우스
                  </text>
                  <text x="509" y="138" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#333">
                    ThinQ 제어
                  </text>
                </svg>
              </div>
            </div>
          </div>

          {/* Selected Step Explanation */}
          <div className="space-y-4 lg:col-span-6">
            <span className="inline-block rounded-lg bg-accent/12 px-3 py-1 text-xs font-extrabold text-accent">
              {currentStep.subtitle}
            </span>
            <h4 className="text-xl font-extrabold text-foreground sm:text-2xl">
              {currentStep.title}
            </h4>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {currentStep.desc}
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
              <div className="rounded-xl bg-muted/55 p-4">
                <p className="font-extrabold text-primary">주택용 (일체형)</p>
                <p className="mt-1 leading-relaxed text-muted-foreground">
                  순환펌프·팽창탱크·열교환기 내장으로 설치 간편 &amp; 창구 일원화
                </p>
              </div>
              <div className="rounded-xl bg-muted/55 p-4">
                <p className="font-extrabold text-accent">가온하우스 (멀티V)</p>
                <p className="mt-1 leading-relaxed text-muted-foreground">
                  염수분무 1만 시간 통과 · 분할제상으로 제상 중에도 난방 유지
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Process Steps */}
      <div className="mt-14 rounded-3xl bg-white p-6 shadow-sm sm:p-10">
        <div className="flex flex-col justify-between gap-2 border-b border-border/60 pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-extrabold text-accent">복잡한 서류와 정산은 (주)제주공조가 돕습니다</p>
            <h3 className="mt-1 text-xl font-extrabold text-foreground sm:text-2xl">
              사전 상담부터 설치·보조금 정산까지 4단계
            </h3>
          </div>
          <span className="text-xs font-semibold text-muted-foreground">
            ※ 주택용(선착순) · 가온하우스(점수순, 접수 2주)
          </span>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {OFFICIAL_STEPS.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.step} className="rounded-2xl bg-muted/45 p-5">
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-primary px-2 py-0.5 text-[11px] font-extrabold text-white">
                    {s.step}
                  </span>
                  <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                </div>
                <h4 className="mt-3 text-sm font-extrabold text-foreground">{s.title}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
            );
          })}
        </div>

        {/* References & Naver Place */}
        <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl bg-[hsl(170,40%,11%)] px-6 py-5 text-white lg:flex-row lg:items-center">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-extrabold text-amber-300">
              <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>32년 (주)제주공조 주요 공공·기업 시공 실적</span>
            </div>
            <p className="text-xs leading-relaxed text-white/85">
              {HVAC_REFERENCES.join(" · ")}
            </p>
          </div>
          <a
            href={SITE_CONFIG.contact.naverPlaceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-premium inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#03C75A]/45 bg-[#03C75A]/18 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#03C75A]/30"
          >
            <MapPin className="h-4 w-4 text-[#03C75A]" aria-hidden="true" />
            <span>네이버 플레이스 · 오시는 길</span>
            <ExternalLink className="h-3.5 w-3.5 text-white/75" aria-hidden="true" />
          </a>
        </div>
        </div>
      </div>
    </section>
  );
}
