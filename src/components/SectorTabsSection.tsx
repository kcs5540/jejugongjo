"use client";

import Image from "next/image";
import {
  Building2,
  Check,
  ChevronRight,
  HeartHandshake,
  Home,
  Sprout,
} from "lucide-react";
import { type SectorKey } from "@/config/siteConfig";

interface SupportBreakdown {
  totalLabel: string;
  govPct: number;
  govLabel: string;
  selfPct: number;
  selfLabel: string;
  extraNote: string;
}

interface SectorDetail {
  key: SectorKey;
  label: string;
  shortLabel: string;
  badge: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
  breakdown: SupportBreakdown;
  highlights: string[];
  checkPoint: string;
}

const SECTORS: Record<SectorKey, SectorDetail> = {
  residential: {
    key: "residential",
    label: "① 주택용 (난방전기화)",
    shortLabel: "주택용",
    badge: "단독주택 · 태양광 없어도 상담 가능 · 최대 2대",
    headline: "1대당 최대 980만 원(70%) 지원 · 자부담 월 35만 원(12개월 무이자)",
    description:
      "제주 도내 등유·LPG·심야전기·화목보일러를 쓰는 단독주택(소유주·세대주)이 대상입니다. 12·14·16kW LG 일체형 시스템보일러로 바닥난방과 온수(최고 65℃)를 한 번에 해결하며, 영하 15℃ 한파에도 평소 힘의 86%를 유지합니다.",
    image: "/images/jeju_house_hp.jpg",
    imageAlt: "제주 돌담 단독주택 앞 LG 일체형 시스템보일러 히트펌프 실외기 설치 예시",
    breakdown: {
      totalLabel: "사업비 한도 1,400만 원 기준",
      govPct: 70,
      govLabel: "정부지원 최대 980만 원 (70%)",
      selfPct: 30,
      selfLabel: "자부담 최대 420만 원 (12개월 무이자 월 35만 원)",
      extraNote: "등유 1드럼(220L) 기준 월 32.3만 원 → 히트펌프 일반용 약 9만 원 (월 23만 원 · 72% 절약)",
    },
    highlights: [
      "일체형 구조(순환펌프·팽창탱크·열교환기 내장) & 전용 일반용 요금(누진제 없음)",
      "시공 품질 무상보증 3년(협약 1년의 3배) · 압축기 등 핵심 부품 무상보증 4년",
      "제주 A/S 엔지니어 65명 상주 · 48시간 내 조치 완료 (최근 3년 평균 1.4일)",
    ],
    checkPoint:
      "필수 조건: 건축물대장상 단독주택(연립 불가) · 주택 소유주 또는 세대주 · 데이터 연동 동의 (선착순 마감)",
  },
  greenhouse: {
    key: "greenhouse",
    label: "② 가온하우스 (농업용)",
    shortLabel: "가온하우스 (농업용)",
    badge: "감귤·시설하우스 · 면세농가 가능 · 최대 1.5억 원",
    headline: "평당 연 가온비 35,000원 → 11,000원 (약 70% 절감 · 1,000평 연 2,400만↓)",
    description:
      "한국에너지공단 소상공인 에너지효율향상 지원사업(면세사업자 농가도 사업자등록+소상공인확인서로 가능)을 통해 설비·시공비 70%를 지원받습니다. 공기열 히트펌프 1대 이상 포함 시 지원 한도가 3,000만 원에서 최대 1.5억 원으로 확대됩니다.",
    image: "/images/jeju_greenhouse_hp.jpg",
    imageAlt: "제주 감귤 비닐하우스 옆 LG 멀티V 농업용 히트펌프 실외기 설치 예시",
    breakdown: {
      totalLabel: "1,000평 4세트 최적 조합 (공기열 1대 + 멀티V 3대)",
      govPct: 70,
      govLabel: "보조금 70% 지원 (약 6,067만 원)",
      selfPct: 30,
      selfLabel: "농가 실부담 3,467만 원 (부가세 포함 · 10년 구독 시 계약금 0원, 월 약 51만 원)",
      extraNote: "10년 구독 시 매달 아끼는 기름값(약 200만 원) - 구독료(51만 원) = 첫 달부터 매달 약 149만 원 남음",
    },
    highlights: [
      "남원읍 실제 비교(2,000평): 등유 열풍기 7,320만 원 vs LG 히트펌프 2,235만 원 (연 5,100만 원 차이)",
      "제주 특화 설계: 염수분무 1만 시간 통과 · 9~10월 야간 냉방(18~19℃)·장마 제습 · 분할제상",
      "선착순 아닌 점수순(70점 이상, 선정 가능성 90%+) · 접수 단 2주로 늦어도 2월 초 견적 필수",
    ],
    checkPoint:
      "필수 준비: 사업자등록(면세사업자 가능) + 중소기업확인서(소상공인 ☏1357) · 부가세 10%는 별도",
  },
  commercial: {
    key: "commercial",
    label: "③ 소상공인·숙박업소",
    shortLabel: "소상공인·숙박업소",
    badge: "호텔 · 모텔 · 펜션 · 게스트하우스 · 업종 제한 없음",
    headline: "업종 제한 없는 소상공인 70% 지원(최대 1.5억) · 대용량 급탕·난방",
    description:
      "한국에너지공단 소상공인 에너지효율향상 지원사업은 업종 제한이 없어 사업자등록증과 소상공인확인서 발급이 가능한 숙박업소·목욕업·상가도 동일하게 최대 70%(공기열 포함 시 최대 1.5억 원)까지 지원 검토가 가능합니다.",
    image: "/images/hq_shorts_3.jpg",
    imageAlt: "제주 해안가 호텔·펜션 숙박업소 상업용 다중 히트펌프 시스템",
    breakdown: {
      totalLabel: "공기-물 히트펌프(ISC) 포함 시 사업장당 최대 1.5억 원 한도",
      govPct: 70,
      govLabel: "설치비 70% 이내 지원 (멀티V 단독 시 최대 3,000만 원)",
      selfPct: 30,
      selfLabel: "자부담 30% + 부가세 10% (장기 구독 연계 가능)",
      extraNote: "성수기 동시 온수 사용에도 흔들림 없는 대용량 축열조·모듈형 다중 히트펌프 설계",
    },
    highlights: [
      "호텔·펜션·모텔 등 온수·난방 비중이 높은 업종일수록 2년 내외 빠른 투자금 회수",
      "영업 중단을 최소화하는 단계별 시공 스케줄 및 32년 제주공조 직접 유지보수",
      "ThinQ 원격 제어 및 에너지 사용량 모니터링으로 관리 인력 부담 절감",
    ],
    checkPoint:
      "객실 수·기존 보일러 용량 확인 시 소상공인 지원 한도 최적화 조합을 무료로 설계해 드립니다.",
  },
  welfare: {
    key: "welfare",
    label: "④ 사회복지시설",
    shortLabel: "사회복지시설",
    badge: "경로당 · 요양원 · 복지관 · 돌봄시설",
    headline: "어르신과 이용자가 365일 따뜻한 복지시설 맞춤 시공 & 전용 트랙",
    description:
      "사회복지시설은 일반 주택·소상공인 사업과 별도로 지자체·공공기관의 복지시설 난방전기화(RE100+ 등) 지원 트랙이 운영됩니다. (주)제주공조의 32년 공공·교육·복지시설 시공 경험을 바탕으로 맞춤 설계와 견적을 제공합니다.",
    image: "/images/hq_welfare_facility.jpg",
    imageAlt: "제주 돌담과 무장애 경사로가 있는 사회복지시설·경로당 히트펌프 설비",
    breakdown: {
      totalLabel: "복지시설 유형·공고 기준에 따른 별도 국·도비 지원 트랙 적용",
      govPct: 80,
      govLabel: "공고 기준에 따른 고율 보조금 지원 검토 (사례별 상이)",
      selfPct: 20,
      selfLabel: "시설 자부담 최소화 맞춤 제안",
      extraNote: "제주 관공서·학교·병원·복지시설 다수 납품 실적을 보유한 건설업 등록 전문시공기업",
    },
    highlights: [
      "24시간 끊김 없는 안정적 난방·급탕과 저소음 운전 환경 구축",
      "인화성 연료(등유·가스) 제거로 어르신·돌봄 시설 화재 안전성 대폭 강화",
      "제주 현지 엔지니어 65명 체제로 신속한 정기 점검 및 사후관리",
    ],
    checkPoint:
      "시설 인가 유형 및 면적에 따라 해당 연도 공고 적용 가능 여부를 본사에서 무료로 확인해 드립니다.",
  },
};

const SECTOR_ORDER: SectorKey[] = ["residential", "greenhouse", "commercial", "welfare"];

interface SectorTabsSectionProps {
  selectedSector: SectorKey;
  onSelectSector: (sector: SectorKey) => void;
  onRequestConsult: (sector: SectorKey) => void;
}

export function SectorTabsSection({
  selectedSector,
  onSelectSector,
  onRequestConsult,
}: SectorTabsSectionProps) {
  const active = SECTORS[selectedSector];

  const getIcon = (key: SectorKey) => {
    if (key === "residential") return Home;
    if (key === "greenhouse") return Sprout;
    if (key === "commercial") return Building2;
    return HeartHandshake;
  };

  return (
    <section id="sectors" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="text-center">
        <span className="inline-block rounded-full bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary">
          4대 맞춤 지원분야
        </span>
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          우리 집·하우스·사업장에 맞는 지원 조건을 확인하세요
        </h2>
        <p className="mx-auto mt-2.5 max-w-2xl text-sm text-muted-foreground sm:text-base">
          주택용부터 제주 감귤 가온하우스, 소상공인 숙박업소, 사회복지시설까지 분야별 지원 한도와
          최적 조합을 한눈에 정리했습니다.
        </p>
      </div>

      {/* 4 Sector Tabs */}
      <div className="mt-8 grid grid-cols-2 gap-2 rounded-2xl border border-border bg-muted/80 p-1.5 sm:grid-cols-4">
        {SECTOR_ORDER.map((key) => {
          const item = SECTORS[key];
          const Icon = getIcon(key);
          const isActive = selectedSector === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => onSelectSector(key)}
              aria-pressed={isActive}
              className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-3 text-xs font-extrabold transition-all sm:text-sm ${
                isActive
                  ? "bg-primary text-white shadow-sm"
                  : "text-foreground/75 hover:bg-white/70 hover:text-primary"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{item.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Active Sector Panel */}
      <div className="mt-6 overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
        <div className="grid md:grid-cols-12">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted md:col-span-5 md:aspect-auto md:min-h-[380px]">
            <Image
              src={active.image}
              alt={active.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 42vw"
              className="object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute right-4 bottom-4 left-4">
              <span className="inline-block rounded-full bg-accent px-3 py-1 text-[11px] font-bold text-white shadow-sm">
                {active.badge}
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
            <div>
              <p className="text-xs font-extrabold text-primary">{active.label}</p>
              <h3 className="mt-1.5 text-xl font-extrabold leading-snug text-foreground sm:text-2xl">
                {active.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {active.description}
              </p>

              {/* Support Ratio Visual Bar */}
              <div className="mt-5 rounded-2xl border border-border bg-muted/45 p-4">
                <div className="flex items-center justify-between text-xs font-bold text-foreground">
                  <span>{active.breakdown.totalLabel}</span>
                  <span className="text-primary">보조 {active.breakdown.govPct}%</span>
                </div>
                <div className="mt-2 flex h-3.5 w-full overflow-hidden rounded-full bg-border">
                  <div
                    className="bg-primary transition-all duration-500"
                    style={{ width: `${active.breakdown.govPct}%` }}
                  />
                  <div
                    className="bg-accent transition-all duration-500"
                    style={{ width: `${active.breakdown.selfPct}%` }}
                  />
                </div>
                <div className="mt-2.5 grid gap-1 text-[11px] sm:grid-cols-2 sm:text-xs">
                  <p className="font-bold text-primary">● {active.breakdown.govLabel}</p>
                  <p className="font-bold text-accent">● {active.breakdown.selfLabel}</p>
                </div>
                <p className="mt-2 border-t border-border/80 pt-2 text-[11px] font-semibold text-foreground/80">
                  {active.breakdown.extraNote}
                </p>
              </div>

              <ul className="mt-4 space-y-2">
                {active.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-xs text-foreground/90 sm:text-sm">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs font-medium text-muted-foreground">{active.checkPoint}</p>
              <button
                type="button"
                onClick={() => onRequestConsult(active.key)}
                className="btn-premium inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-accent px-5 py-3 text-sm font-extrabold text-white shadow-sm hover:opacity-95"
              >
                <span>이 분야 무료 상담 접수</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
