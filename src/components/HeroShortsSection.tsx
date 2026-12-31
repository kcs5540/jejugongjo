"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  ChevronRight,
  Pause,
  Play,
  PhoneCall,
  Sparkles,
  Trophy,
  Home,
  Sprout,
  Building2,
  HeartHandshake,
  X,
} from "lucide-react";
import { SITE_CONFIG, type SectorKey } from "@/config/siteConfig";

const HERO_METRICS = [
  { value: "최대 70%", label: "주택 980만 · 하우스 1.5억 한도" },
  { value: "월 35만 원", label: "주택 자부담 420만 12개월 무이자" },
  { value: "약 70% ↓", label: "등유 대비 난방·가온비 절감" },
  { value: "책임 시공", label: "제주 전담팀 · 신속 A/S" },
];

const QUICK_SECTORS: {
  key: SectorKey;
  label: string;
  sub: string;
  icon: typeof Home;
}[] = [
  { key: "residential", label: "주택용", sub: "최대 980만 원", icon: Home },
  { key: "greenhouse", label: "가온하우스", sub: "최대 1.5억 원", icon: Sprout },
  { key: "commercial", label: "소상공인·숙박", sub: "업종 제한 없음", icon: Building2 },
  { key: "welfare", label: "사회복지시설", sub: "맞춤 트랙", icon: HeartHandshake },
];

interface HeroShortsSectionProps {
  onSelectSectorAndScroll: (sector: SectorKey) => void;
}

export function HeroShortsSection({
  onSelectSectorAndScroll,
}: HeroShortsSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeScene, setActiveScene] = useState<SectorKey>("residential");
  const [showShortsModal, setShowShortsModal] = useState(false);

  const SCENE_INFO: Record<
    SectorKey,
    { badge: string; title: string; sub: string }
  > = {
    residential: {
      badge: "① 주택용 · 일체형 시스템보일러",
      title: "등유 1드럼 32.3만 원 → 히트펌프 9만 원 (72%↓)",
      sub: "영하 15℃에도 86% 난방 성능 유지 · 최고 온수 65℃",
    },
    greenhouse: {
      badge: "② 가온하우스 · 멀티V 농업용",
      title: "하우스 가온비 평당 35,000원 → 11,000원 (70%↓)",
      sub: "염수분무 1만 시간 통과 · 1,000평 기준 연 2,400만 원 절감",
    },
    commercial: {
      badge: "③ 소상공인·숙박업소 · 70% 지원",
      title: "업종 제한 없이 최대 1.5억 한도 · 객실 급탕·난방",
      sub: "호텔·모텔·펜션 대용량 축열조 & 다중 히트펌프 설계",
    },
    welfare: {
      badge: "④ 사회복지시설 · 전용 지원 트랙",
      title: "경로당·요양원·복지관 365일 따뜻한 무공해 난방",
      sub: "32년차 건설업 등록 기업 (주)제주공조 책임 시공·사후관리",
    },
  };

  const currentScene = SCENE_INFO[activeScene];

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[hsl(170,40%,11%)] text-white"
    >
      <Image
        src="/images/jeju_sea_hero_bg.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none object-cover object-center opacity-85"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[hsl(170,42%,8%)]/78 via-[hsl(170,40%,10%)]/48 to-[hsl(170,40%,12%)]/18"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-2.5 py-12 sm:px-6 md:grid-cols-12 md:gap-12 md:py-20">
        {/* Left: LG 2027 Official Proposal Headline & Trust Metrics */}
        <div className="md:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-amber-200 backdrop-blur-sm">
            <Trophy className="h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />
            <span>
              {SITE_CONFIG.company.awardBadge} · LG전자 {SITE_CONFIG.company.yearsInBusiness}년차
              공식시스템전문점
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold leading-[1.18] tracking-tight drop-shadow-md sm:text-5xl">
            바람 많은 제주,
            <br />
            <span className="text-amber-300">이제 그 공기로 데웁니다</span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
            등유·LPG·심야전기·화목보일러를{" "}
            <strong className="text-white">LG 히트펌프</strong>로 교체하세요.
            설치비 최대 <strong className="text-amber-300">70%</strong> 지원부터
            서류 준비·사후관리까지{" "}
            <strong className="text-white">(주)제주공조</strong>가 직접 책임집니다.
          </p>

          {/* 4 Key Metrics — clean minimal glass grid */}
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {HERO_METRICS.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl bg-white/10 px-3.5 py-3.5 backdrop-blur-md"
              >
                <p className="text-lg font-extrabold tracking-tight text-amber-300 sm:text-xl">
                  {m.value}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-white/80">
                  {m.label}
                </p>
              </div>
            ))}
          </div>

          {/* Primary CTAs */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#consult-form"
              className="btn-premium inline-flex items-center justify-center gap-2 rounded-2xl bg-accent px-6 py-4 text-base font-extrabold text-white shadow-lg shadow-black/25 hover:opacity-95"
            >
              <span>무료 현장 실사 · 상담 접수하기</span>
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="btn-premium inline-flex items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-5 py-4 text-sm font-bold text-white backdrop-blur-sm hover:bg-white/18 sm:text-base"
            >
              <PhoneCall className="h-4 w-4 text-amber-300" aria-hidden="true" />
              <span>직통 상담 {SITE_CONFIG.contact.phoneDisplay}</span>
            </a>
          </div>

          <p className="mt-3 text-[11px] text-white/60">
            ※ 2026년 사업 공고 기준 안내이며, 2027년 공고 확정 시 지원 내용이 달라질 수 있습니다.
          </p>
        </div>

        {/* Right: Real Inline Video Showcase + Quick 4-Sector Switcher */}
        <div className="md:col-span-5">
          <div className="overflow-hidden rounded-3xl border border-white/18 bg-black/40 shadow-2xl">
            <div className="relative aspect-video w-full overflow-hidden bg-black">
              <video
                ref={videoRef}
                src="/videos/jejugongjo_promo.mp4"
                poster="/images/jeju_house_hp.jpg"
                autoPlay
                muted
                loop
                playsInline
                onTimeUpdate={(e) => {
                  const t = e.currentTarget.currentTime;
                  if (t < 4.0) setActiveScene("residential");
                  else if (t < 8.0) setActiveScene("greenhouse");
                  else if (t < 12.0) setActiveScene("commercial");
                  else setActiveScene("welfare");
                }}
                className="h-full w-full object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/30"
                aria-hidden="true"
              />

              {/* Top Overlay */}
              <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-bold text-amber-300 backdrop-blur-sm">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  {currentScene.badge}
                </span>
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "영상 일시정지" : "영상 재생"}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm hover:bg-black/80"
                >
                  {isPlaying ? (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* Bottom Caption */}
              <div className="absolute right-4 bottom-3 left-4">
                <p className="text-sm font-extrabold text-white sm:text-base">
                  {currentScene.title}
                </p>
                <p className="mt-0.5 text-[11px] text-white/80">
                  {currentScene.sub}
                </p>
              </div>
            </div>

            {/* Quick 4-Sector Selector Bar */}
            <div className="border-t border-white/10 bg-[hsl(0,0%,12%)] px-2.5 py-4 sm:p-5">
              <p className="mb-3 px-0.5 text-xs font-bold tracking-tight text-white/85 sm:px-0 sm:text-[13px]">
                해당 분야를 선택하면 맞춤 지원금·절감액을 바로 확인합니다
              </p>
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                {QUICK_SECTORS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => onSelectSectorAndScroll(item.key)}
                      className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/8 px-2.5 py-2.5 text-left transition hover:border-amber-300/60 hover:bg-white/14 sm:gap-3 sm:px-4 sm:py-3"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-amber-300 sm:h-5 sm:w-5" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="whitespace-nowrap text-[13.5px] font-extrabold leading-tight tracking-tight text-white sm:text-[15px]">
                          {item.label}
                        </p>
                        <p className="mt-0.5 whitespace-nowrap text-xs font-medium tracking-tight text-white/80 sm:text-[13px]">
                          {item.sub}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setShowShortsModal(true)}
                className="mt-3 flex w-full items-center justify-between gap-2 rounded-xl border border-amber-300/40 bg-amber-400/15 px-3.5 py-2.5 text-left text-xs font-bold text-amber-200 transition hover:bg-amber-400/25"
              >
                <span className="truncate">
                  🎬 [신규 쇼츠] 2027 선착순 980만 원 · 사전답사 2가지 바로 보기
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Inline Shorts Video Modal */}
      {showShortsModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setShowShortsModal(false)}
        >
          <div
            className="relative w-full max-w-[360px] overflow-hidden rounded-3xl border border-white/20 bg-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <span className="text-xs font-bold text-amber-300">
                2027 선착순 980만 원 · 사전답사 안내 쇼츠
              </span>
              <button
                type="button"
                onClick={() => setShowShortsModal(false)}
                aria-label="영상 닫기"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="aspect-[9/16] w-full bg-black">
              <iframe
                src="https://www.youtube.com/embed/YR77iUcJ7No?autoplay=1&rel=0"
                title="제주 히트펌프 980만 원 지원, 심사 없이 선착순입니다"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
