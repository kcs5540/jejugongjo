import { Phone } from "lucide-react";
import { SITE_CONFIG } from "@/config/siteConfig";

function LgSymbolMark() {
  return (
    <svg
      viewBox="0 0 40 40"
      className="h-8 w-8 shrink-0 sm:h-10 sm:w-10"
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="19" fill="#A50034" />
      {/* Outer C-arc (G shape) */}
      <path
        d="M20 7.5 A12.5 12.5 0 1 0 32.5 20 H22.5"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Vertical L inside */}
      <path
        d="M19.5 13.5 V24 H24.5"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Eye dot */}
      <circle cx="15.2" cy="15.2" r="1.7" fill="#FFFFFF" />
    </svg>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 glass-header">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 sm:py-3">
        <a
          href="#top"
          className="group flex min-w-0 items-center gap-2 sm:gap-2.5"
          aria-label={`${SITE_CONFIG.company.name} LG전자 공식전문점 홈`}
        >
          <LgSymbolMark />
          <div className="min-w-0 leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="whitespace-nowrap text-sm font-extrabold tracking-tight text-foreground sm:text-base">
                {SITE_CONFIG.company.name}
              </span>
              <span className="hidden whitespace-nowrap rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary sm:inline-block sm:text-[11px]">
                {SITE_CONFIG.company.yearsInBusiness}년차 종합 1위
              </span>
            </div>
            <p className="truncate text-[11px] font-bold text-[#A50034] sm:text-xs">
              LG전자 공식전문점
              <span className="hidden font-medium text-muted-foreground sm:inline">
                {" "}· {SITE_CONFIG.company.foundedYear}년 설립
              </span>
            </p>
          </div>
        </a>

        <nav aria-label="주요 바로가기" className="flex shrink-0 items-center gap-1 sm:gap-2">
          <a
            href="#sectors"
            className="hidden whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold text-foreground/80 transition-colors hover:bg-muted hover:text-primary md:inline-block"
          >
            4대 지원분야
          </a>
          <a
            href="#calculator"
            className="hidden whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold text-foreground/80 transition-colors hover:bg-muted hover:text-primary md:inline-block"
          >
            절감·구독 계산기
          </a>
          <a
            href="#process"
            className="hidden whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold text-foreground/80 transition-colors hover:bg-muted hover:text-primary lg:inline-block"
          >
            작동원리·상담절차
          </a>
          <a
            href={SITE_CONFIG.contact.phoneHref}
            aria-label={`본사 전화 ${SITE_CONFIG.contact.phoneDisplay}`}
            className="btn-premium inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-primary/20 bg-white px-2 py-1.5 text-[11px] font-bold text-primary shadow-xs hover:bg-muted sm:gap-1.5 sm:rounded-xl sm:px-3.5 sm:py-2 sm:text-sm"
          >
            <Phone className="h-3 w-3 shrink-0 text-accent sm:h-3.5 sm:w-3.5" aria-hidden="true" />
            <span className="sm:hidden">전화</span>
            <span className="hidden sm:inline">{SITE_CONFIG.contact.phoneDisplay}</span>
          </a>
          <a
            href="#consult-form"
            className="btn-premium inline-flex items-center whitespace-nowrap rounded-lg bg-accent px-2.5 py-1.5 text-[11px] font-bold text-accent-foreground shadow-sm hover:opacity-95 sm:rounded-xl sm:px-4 sm:py-2 sm:text-sm"
          >
            <span className="sm:hidden">상담접수</span>
            <span className="hidden sm:inline">무료 상담 접수</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
