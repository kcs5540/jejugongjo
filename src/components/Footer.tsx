import Link from "next/link";
import { Lock, MapPin, MessageSquare, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/config/siteConfig";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-[hsl(0,0%,13%)] text-white/80">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-lg font-extrabold text-white">
                {SITE_CONFIG.company.name}
              </span>
              <span className="rounded-md bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-amber-300">
                {SITE_CONFIG.company.foundedYear}년 설립 {SITE_CONFIG.company.yearsInBusiness}년차 ·{" "}
                {SITE_CONFIG.company.certification}
              </span>
            </div>

            <dl className="mt-4 space-y-1.5 text-xs leading-relaxed text-white/70 sm:text-sm">
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                <div>
                  <dt className="inline font-semibold text-white/90">상호: </dt>
                  <dd className="inline">{SITE_CONFIG.company.name}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-white/90">대표이사: </dt>
                  <dd className="inline">{SITE_CONFIG.company.ceoName}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-white/90">운영총괄·개인정보관리: </dt>
                  <dd className="inline">{SITE_CONFIG.company.operationsLead}</dd>
                </div>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                <div>
                  <dt className="inline font-semibold text-white/90">사업자등록번호: </dt>
                  <dd className="inline">{SITE_CONFIG.company.businessNumber}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-white/90">통신판매업신고: </dt>
                  <dd className="inline">{SITE_CONFIG.company.ecommerceNumber}</dd>
                </div>
              </div>
              <div>
                <dt className="inline font-semibold text-white/90">사업장 주소: </dt>
                <dd className="inline">{SITE_CONFIG.company.address}</dd>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                <div>
                  <dt className="inline font-semibold text-white/90">대표전화: </dt>
                  <dd className="inline font-bold text-white">
                    {SITE_CONFIG.contact.phoneDisplay}
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-white/90">팩스: </dt>
                  <dd className="inline">{SITE_CONFIG.company.fax}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-white/90">이메일: </dt>
                  <dd className="inline">{SITE_CONFIG.company.email}</dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="space-y-3 md:max-w-xs">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-xs leading-relaxed text-white/75">
              <p className="font-bold text-white">(주)제주공조 공식 상담 &amp; 취급 품목 안내</p>
              <p className="mt-1">
                히트펌프·가온하우스 외에도{" "}
                <strong className="text-white">
                  {SITE_CONFIG.futureExpansion.otherProducts.slice(0, 3).join(" · ")}
                </strong>{" "}
                등 LG 전 품목을 (주)제주공조에서 직접 설계·시공합니다.
              </p>
              <div className="mt-3.5 grid grid-cols-2 gap-2">
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-accent px-2.5 py-2 text-[11px] font-bold text-white hover:opacity-95"
                >
                  <Phone className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
                <a
                  href={SITE_CONFIG.contact.naverPlaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[#03C75A]/45 bg-[#03C75A]/15 px-2.5 py-2 text-[11px] font-bold text-white hover:bg-[#03C75A]/30"
                >
                  <MapPin className="h-3 w-3 shrink-0 text-[#03C75A]" aria-hidden="true" />
                  <span>네이버 플레이스</span>
                </a>
                <a
                  href={SITE_CONFIG.contact.officialBlogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-white/20 bg-white/10 px-2.5 py-2 text-[11px] font-bold text-white hover:bg-white/20"
                >
                  <MessageSquare className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>공식 블로그</span>
                </a>
                <Link
                  href="/admin"
                  className="inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-white/5 px-2.5 py-2 text-[11px] font-medium text-white/70 hover:text-white"
                >
                  <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>관리자</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-5 text-center text-xs text-white/50 sm:text-left">
          © {SITE_CONFIG.company.foundedYear}–2027 {SITE_CONFIG.company.name}. All rights
          reserved. · 본 사이트의 지원 비율·금액·일정은 2026년 사업 기준이며, 2027년 공고 확정 시 내용이 달라질 수 있습니다.
        </div>
      </div>
    </footer>
  );
}
