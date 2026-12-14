"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Award,
  ChevronRight,
  Pause,
  Play,
  PhoneCall,
  Sparkles,
  Trophy,
} from "lucide-react";
import { SITE_CONFIG, type SectorKey } from "@/config/siteConfig";

interface ShortsSlide {
  id: number;
  sector: SectorKey;
  badge: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}

const SHORTS_SLIDES: ShortsSlide[] = [
  {
    id: 1,
    sector: "residential",
    badge: "단독주택 70% 지원",
    title: "등유·LPG 보일러 대신\n정부지원 980만 원으로 교체",
    subtitle: "자부담 420만 원 · 신한카드 12개월 무이자 · 태양광 없어도 신청 가능",
    image: "/images/hq_shorts_1.jpg",
    alt: "제주 현무암 돌담 주택 외벽에 깔끔하게 설치된 다크차콜 LG 스타일 히트펌프 실외기",
  },
  {
    id: 2,
    sector: "residential",
    badge: "누진제 걱정 ZERO",
    title: "전용 5kW 계량기 신설\n겨울철 119원/kWh 적용",
    subtitle: "집 전기와 분리 계산되어 주택용 전기요금 누진 구간이 오르지 않습니다",
    image: "/images/hq_shorts_2.jpg",
    alt: "히트펌프 바닥난방으로 따뜻하고 쾌적한 제주 주택 실내 거실",
  },
  {
    id: 3,
    sector: "commercial",
    badge: "소상공인 · 숙박업소",
    title: "호텔·모텔·펜션 온수비\n32년 제주공조 대용량 설계",
    subtitle: "1995년 설립 LG전자 공식시스템전문점 본사 직접 상담 064-745-9977",
    image: "/images/hq_shorts_3.jpg",
    alt: "제주 해안가 부티크 펜션 및 소형 호텔에 설치된 상업용 다중 히트펌프",
  },
];

const HERO_METRICS = [
  { value: "980만 원", label: "정부지원 (국비+도비 70%)" },
  { value: "420만 원", label: "자부담 (12개월 무이자)" },
  { value: "최대 2대", label: "단독주택 (태양광 무관)" },
  { value: "선착순", label: "심사 없이 접수 순서대로" },
];

interface HeroShortsSectionProps {
  onSelectSectorAndScroll: (sector: SectorKey) => void;
}

export function HeroShortsSection({
  onSelectSectorAndScroll,
}: HeroShortsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SHORTS_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const currentSlide = SHORTS_SLIDES[activeIndex];

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[hsl(218,68%,13%)] text-white"
    >
      <Image
        src="/images/hq_hero_bg.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none object-cover object-center opacity-50"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[hsl(218,68%,10%)]/90 via-[hsl(218,68%,12%)]/72 to-[hsl(218,68%,12%)]/45"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[hsl(345,78%,43%,0.24)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[hsl(195,85%,45%,0.18)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 md:grid-cols-12 md:py-16">
        {/* Left: HQ Trust & Policy Summary */}
        <div className="md:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-amber-400/15 px-3.5 py-1.5 text-xs font-extrabold text-amber-200 backdrop-blur-sm">
              <Trophy className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
              <span>{SITE_CONFIG.company.awardBadge}</span>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/95 backdrop-blur-sm">
              <Award className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>
                {SITE_CONFIG.company.foundedYear}년 설립 {SITE_CONFIG.company.yearsInBusiness}년차 ·{" "}
                {SITE_CONFIG.company.certification}
              </span>
            </div>
          </div>

          <h1 className="mt-4 text-[1.65rem] font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
            제주 난방전기화 지원사업,
            <br />
            <span className="text-gradient-gold">최대 980만 원(70%) 지원</span>
            <br />
            <span className="text-white/95">본사 직영 {SITE_CONFIG.company.name}</span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
            주택용(등유·LPG 교체)부터 사회복지시설, 호텔·모텔·펜션 소상공인까지 —{" "}
            <strong className="font-bold text-white">
              LG Therma V 일체형 히트펌프
            </strong>
            의 사전답사·서류 접수·정품 시공·제주 현지 A/S를 본사가 직접 책임집니다.
          </p>

          {/* 4 Key Policy Metrics Strip */}
          <dl className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {HERO_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="glass-dark-card rounded-2xl px-3.5 py-3"
              >
                <dt className="text-[11px] font-medium text-white/70">
                  {metric.label}
                </dt>
                <dd className="mt-0.5 text-base font-extrabold text-white sm:text-lg">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Primary CTAs */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#consult-form"
              className="btn-premium inline-flex items-center justify-center gap-2 rounded-2xl bg-accent px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-accent/30 hover:opacity-95"
            >
              <span>10초 무료 현장 실사 신청</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="btn-premium inline-flex items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-bold text-white backdrop-blur-sm hover:bg-white/20 sm:text-base"
            >
              <PhoneCall className="h-4 w-4 text-amber-300" aria-hidden="true" />
              <span>본사 대표전화 {SITE_CONFIG.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* Right: 9:16 Interactive Shorts Player */}
        <div className="mx-auto w-full max-w-[320px] md:col-span-5 md:max-w-[330px]">
          <div className="relative aspect-[9/16] w-full overflow-hidden rounded-3xl border border-white/20 bg-slate-950 shadow-2xl">
            {SHORTS_SLIDES.map((slide, idx) => (
              <Image
                key={slide.id}
                src={slide.image}
                alt={slide.alt}
                fill
                priority={idx === 0}
                sizes="(max-width: 768px) 320px, 330px"
                aria-hidden={idx !== activeIndex}
                className={`object-cover transition-all duration-[1400ms] ease-in-out ${
                  idx === activeIndex
                    ? "scale-[1.03] opacity-100"
                    : "pointer-events-none scale-100 opacity-0"
                }`}
              />
            ))}

            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/65 via-transparent to-black/90"
              aria-hidden="true"
            />

            {/* Shorts Progress Bars */}
            <div className="absolute top-3 right-3 left-3 z-10 flex gap-1.5">
              {SHORTS_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`쇼츠 슬라이드 ${idx + 1}: ${slide.badge}`}
                  className="h-1 flex-1 overflow-hidden rounded-full bg-white/30"
                >
                  <div
                    key={`${idx}-${activeIndex}-${isPlaying}`}
                    className={`h-full rounded-full bg-white ${
                      idx < activeIndex
                        ? "w-full"
                        : idx === activeIndex
                          ? isPlaying
                            ? "animate-shorts-progress"
                            : "w-1/2"
                          : "w-0"
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Shorts Top Controls */}
            <div className="absolute top-7 right-3 left-3 z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                {currentSlide.badge}
              </span>
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? "쇼츠 일시정지" : "쇼츠 재생"}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/45 text-white hover:bg-black/70"
              >
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Bottom Shorts Caption + Direct Action */}
            <div className="absolute right-4 bottom-4 left-4 z-10">
              <div key={currentSlide.id} className="animate-shorts-caption">
                <p className="whitespace-pre-line text-lg font-extrabold leading-snug text-white drop-shadow">
                  {currentSlide.title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-white/85">
                  {currentSlide.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectSectorAndScroll(currentSlide.sector)}
                className="btn-premium mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-white px-3.5 py-2.5 text-xs font-extrabold text-primary shadow-md hover:bg-white/95"
              >
                <span>이 조건으로 무료 실사 받기</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
