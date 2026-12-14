"use client";

import Image from "next/image";
import {
  Building2,
  Check,
  ChevronRight,
  ExternalLink,
  HeartHandshake,
  Home,
} from "lucide-react";
import { SITE_CONFIG, type SectorKey } from "@/config/siteConfig";

interface SectorDetail {
  key: SectorKey;
  label: string;
  shortLabel: string;
  badge: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  checkPoint: string;
}

const SECTORS: Record<SectorKey, SectorDetail> = {
  residential: {
    key: "residential",
    label: "① 주택용 (주력 보급사업)",
    shortLabel: "주택용",
    badge: "제주 단독주택 · 태양광 없어도 신청 가능",
    headline: "1대당 최대 980만 원(70%) 지원, 자부담 420만 원 12개월 무이자",
    description:
      "제주 도내 등유·LPG·가스 보일러를 사용하는 단독주택(소유자 또는 세대주)이 대상입니다. 2026.10.29 개정 지침에 따라 태양광이 없어도 신청 가능하며, 주택당 최대 2대까지 선착순 지원됩니다.",
    image: "/images/hq_therma_v_official.jpg",
    imageAlt: "LG전자 제주공조 제주 난방전기화 지원사업 상반기 1위 LG Therma V 히트펌프 보일러",
    highlights: [
      "제품 사양: LG 일체형 시스템보일러(12·14·16kW) + 축열조(300~500L) · 기본 2년/압축기 4년 무상",
      "전용 5kW 계량기 신설: 월 기본료 30,800원 + 겨울철 119.0원/kWh (주택용 누진제 미적용)",
      "선정 후 3종 진행: ① 자부담 420만 원(신한 12개월 무이자) ② 신분증(일반전기 5kW) ③ 3년 의무사용 동의서",
    ],
    checkPoint: "2026년 하반기부터 연립주택·도시가스 가구·2027.12.31 이전 만료 임대차는 제외됩니다.",
  },
  welfare: {
    key: "welfare",
    label: "② 사회복지시설",
    shortLabel: "사회복지시설",
    badge: "경로당 · 요양원 · 복지관 · 돌봄시설",
    headline: "어르신과 이용자가 365일 따뜻한 복지시설 맞춤 시공",
    description:
      "사회복지시설은 시설 유형과 공고 기준에 따라 별도의 보조금 지원 트랙이 적용됩니다. (주)제주공조의 32년 공공·교육·복지시설 시공 경험을 바탕으로 서류 안내부터 안전한 설비 구축까지 지원합니다.",
    image: "/images/hq_welfare_facility.jpg",
    imageAlt: "제주 돌담과 무장애 경사로가 있는 사회복지시설·경로당 히트펌프 설비",
    highlights: [
      "사회복지시설 전용 보조금 기준 및 구비 절차 맞춤 상담",
      "24시간 끊김 없는 안정적 난방·급탕과 저소음 운전 환경",
      "LG전자 공식시스템전문점의 정기 점검 및 신속한 제주 현지 A/S",
    ],
    checkPoint: "시설 규모·인가 유형에 따른 맞춤 설계 및 견적서를 본사에서 직접 제공합니다.",
  },
  commercial: {
    key: "commercial",
    label: "③ 소상공인·숙박업소",
    shortLabel: "소상공인·숙박업소",
    badge: "호텔 · 모텔 · 펜션 · 게스트하우스 · 상가",
    headline: "객실 온수·난방 고정비를 줄여 수익성을 높이는 상업용 솔루션",
    description:
      "온수 사용량이 많은 제주 호텔·모텔·펜션 등 숙박업소와 소상공인 사업장을 위해 다중 히트펌프 조합 및 축열조 연동 설계를 제공합니다. 소상공인 지원사업 등 초기 투자 부담을 낮추는 방안을 함께 검토해 드립니다.",
    image: "/images/hq_shorts_3.jpg",
    imageAlt: "제주 해안가 호텔·펜션 숙박업소 상업용 다중 히트펌프 시스템",
    highlights: [
      "성수기 동시 온수 사용에도 흔들림 없는 대용량 급탕 설계",
      "객실 수·보일러실 공간에 맞춘 모듈형 고효율 LG 시스템 제안",
      "영업 중단 최소화 시공 스케줄 및 소상공인 지원 조건 검토",
    ],
    checkPoint: "객실 수와 기존 보일러 용량 확인 시 가장 정확한 절감안을 받으실 수 있습니다.",
  },
};

const SECTOR_ORDER: SectorKey[] = ["residential", "welfare", "commercial"];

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
    if (key === "welfare") return HeartHandshake;
    return Building2;
  };

  return (
    <section id="sectors" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="text-center">
        <span className="inline-block rounded-full bg-primary/8 px-3.5 py-1 text-xs font-bold text-primary">
          지원 기준별 3대 맞춤 트랙
        </span>
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">
          우리 건물 유형에 맞는 혜택을 확인하세요
        </h2>
        <p className="mx-auto mt-2.5 max-w-2xl text-sm text-muted-foreground sm:text-base">
          히트펌프 보급사업은 대상에 따라 지원 기준과 설비 사양이 다릅니다.
          해당하는 분야를 눌러 최신 기준을 확인해 보세요.
        </p>
      </div>

      {/* 3-Sector Tab Buttons */}
      <div
        role="tablist"
        aria-label="히트펌프 3대 사업군 선택"
        className="mt-8 grid grid-cols-3 gap-2 rounded-2xl bg-muted p-1.5 sm:mx-auto sm:max-w-2xl"
      >
        {SECTOR_ORDER.map((key) => {
          const item = SECTORS[key];
          const Icon = getIcon(key);
          const isSelected = selectedSector === key;
          return (
            <button
              key={key}
              role="tab"
              type="button"
              aria-selected={isSelected}
              onClick={() => onSelectSector(key)}
              className={`btn-premium flex flex-col items-center justify-center gap-1 rounded-xl px-1.5 py-2.5 text-[11px] font-bold whitespace-nowrap sm:flex-row sm:gap-1.5 sm:px-4 sm:py-3 sm:text-sm ${
                isSelected
                  ? "bg-primary text-white shadow-md"
                  : "text-muted-foreground hover:bg-white/70 hover:text-primary"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{item.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Active Sector Card */}
      <div
        role="tabpanel"
        className="hover-elevate mt-8 grid overflow-hidden rounded-3xl border border-border bg-card shadow-sm md:grid-cols-12"
      >
        <div
          className={`relative aspect-square w-full overflow-hidden md:col-span-5 md:aspect-auto md:h-[420px] ${
            selectedSector === "residential" ? "bg-[#f8f8f6]" : "bg-muted"
          }`}
        >
          <Image
            src={active.image}
            alt={active.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 480px"
            loading="lazy"
            className={
              selectedSector === "residential" ? "object-contain p-1" : "object-cover"
            }
          />
          {selectedSector !== "residential" && (
            <div className="absolute top-3 left-3 rounded-full bg-primary/90 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
              {active.badge}
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
          <div>
            <p className="text-xs font-bold tracking-wide text-accent uppercase">
              {active.label}
            </p>
            <h3 className="mt-1.5 text-xl font-extrabold leading-snug text-primary sm:text-2xl">
              {active.headline}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {active.description}
            </p>

            <ul className="mt-5 space-y-2.5">
              {active.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-700">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-medium text-foreground/90">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs font-medium text-muted-foreground">
              ※ {active.checkPoint}
            </p>
            <div className="flex shrink-0 flex-wrap gap-2">
              {selectedSector === "residential" && (
                <a
                  href={SITE_CONFIG.contact.lgPreSurveyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-premium inline-flex items-center justify-center gap-1 rounded-xl border border-primary/20 bg-white px-3.5 py-3 text-xs font-bold text-primary hover:bg-muted"
                >
                  <span>LG 온라인 사전답사</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={() => onRequestConsult(active.key)}
                className="btn-premium inline-flex items-center justify-center gap-1.5 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white shadow-sm hover:opacity-95"
              >
                <span>{active.shortLabel} 무료 실사 신청</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
