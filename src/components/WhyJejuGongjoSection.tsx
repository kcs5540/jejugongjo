import {
  Award,
  Building,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Flame,
  ShieldCheck,
  Wind,
  Wrench,
  Zap,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/siteConfig";

const STRENGTHS = [
  {
    icon: Award,
    title: "제주 히트펌프 보급사업 상반기 1위",
    desc: "LG전자(상반기 450가구 수주) 공식 컨소시엄 협력사로, 제주도청 참여 평가 1위 LG Therma V를 본사가 직접 시공합니다.",
  },
  {
    icon: Building,
    title: "32년 업력 · 연매출 70억 건설업 등록",
    desc: "1995년 설립 이래 임직원 15명 규모로 운영되는 탄탄한 제주 향토 법인(건설업 등록 · LG전자 공식시스템전문점)입니다.",
  },
  {
    icon: Flame,
    title: "난방·온수 동시 공급 & 전용 계량기",
    desc: "기존 바닥 난방 배관과 호환되며, 히트펌프 전용 5kW 계량기 신설로 주택용 누진세 걱정 없이 119원/kWh로 이용합니다.",
  },
  {
    icon: ShieldCheck,
    title: "기본 2년·압축기 4년 무상 & 현지 A/S",
    desc: "시공 후 연락이 끊기는 외지 업체가 아닙니다. 제주시 연삼로 92 본사 전담팀이 시운전부터 사후관리까지 책임집니다.",
  },
];

const OFFICIAL_STEPS = [
  {
    step: "STEP 01",
    icon: ClipboardCheck,
    title: "본사 상담 & 현장 확인",
    desc: "064-745-9977 또는 온라인 접수 시 본사 팀이 대상 여부와 설치 공간을 안내합니다.",
  },
  {
    step: "STEP 02",
    icon: Wind,
    title: "LG 사전답사 등록 & 현장 점검",
    desc: "제주공조 상담 후 문자로 보내드리는 링크로 사전답사를 등록하시면, 담당자가 방문해 설치 공간과 전력 용량을 점검합니다.",
  },
  {
    step: "STEP 03",
    icon: FileCheck2,
    title: "읍·면·동 신청서 접수",
    desc: "설비·전기 방문상담 후 사업 참여 신청서(서식 1·2 및 구비서류)를 제출합니다.",
  },
  {
    step: "STEP 04",
    icon: CheckCircle2,
    title: "접수순 선착순 선정",
    desc: "별도 점수·심사 없이 접수 순서대로 대상자가 선정되어 도청 안내 문자가 발송됩니다.",
  },
  {
    step: "STEP 05",
    icon: Zap,
    title: "자부담 결제 & 승인 (3년 의무)",
    desc: "자부담 420만 원(신한 12개월 무이자), 신분증(일반전기 5kW), 3년 의무사용 동의서를 제출합니다.",
  },
  {
    step: "STEP 06",
    icon: Wrench,
    title: "정품 시공 & 90일 내 확인서",
    desc: "축열조·실외기 시공 및 시운전 완료 후 승인일로부터 90일 이내 설치확인서를 제출합니다.",
  },
];

const REQUIRED_DOCS = [
  "01 사업 참여 신청서 (서식 1)",
  "02 개인정보 수집·이용·제3자 제공 동의서 (서식 2)",
  "03 설치 예정지 등기부등본 (건축물)",
  "04 건축물대장",
  "05 주민등록등본 (주민번호 미포함)",
  "06 국세·지방세 납세증명서",
  "07 본인서명사실확인서",
];

const HVAC_REFERENCES = [
  "제주문화방송(주) MBC방송국",
  "재난관리자원 통합관리센터",
  "엘리시안CC 직원식당",
  "한라초등학교 · 노형중학교",
  "한림중학교 복싱체육관",
  "함덕리·상창리 신축주택 외 41+ 현장",
];

export function WhyJejuGongjoSection() {
  return (
    <section id="process" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      {/* 4 Core Strengths */}
      <div className="text-center">
        <span className="inline-block rounded-full bg-accent/10 px-3.5 py-1 text-xs font-bold text-accent">
          WHY {SITE_CONFIG.company.name} × LG전자
        </span>
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">
          히트펌프 시공, 왜 32년 본사 공식전문점이어야 할까요?
        </h2>
        <p className="mx-auto mt-2.5 max-w-2xl text-sm text-muted-foreground sm:text-base">
          히트펌프는 제품 성능만큼{" "}
          <strong className="text-primary">제주 현장 조건에 맞는 설계와 책임 시공</strong>이
          수명과 난방비 절감 폭을 좌우합니다.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STRENGTHS.map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.title}
              className="hover-elevate rounded-2xl border border-border bg-card p-5 shadow-xs"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/8 text-primary">
                <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-extrabold text-primary">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {item.desc}
              </p>
            </article>
          );
        })}
      </div>

      {/* Dedicated 5kW Meter Tariff + Corporate Track Record */}
      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-xs lg:col-span-6 sm:p-7">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full bg-emerald-500/12 px-3 py-1 text-xs font-bold text-emerald-700">
              전용 계량기 전기요금 (한전 2026.6.1 시행)
            </span>
            <Zap className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          </div>
          <h3 className="mt-3 text-lg font-extrabold text-primary sm:text-xl">
            집 전기와 분리되어 누진제가 적용되지 않습니다
          </h3>
          <dl className="mt-4 space-y-2.5 text-sm">
            <div className="flex items-center justify-between rounded-xl bg-muted/60 px-4 py-2.5">
              <dt className="font-semibold text-muted-foreground">기본요금 (5kW)</dt>
              <dd className="font-extrabold text-primary">{SITE_CONFIG.policy2026.meterBaseFee}</dd>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-muted/60 px-4 py-2.5">
              <dt className="font-semibold text-muted-foreground">전력량 요금</dt>
              <dd className="font-extrabold text-primary">{SITE_CONFIG.policy2026.meterUsageFee}</dd>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-2.5">
              <dt className="font-semibold text-emerald-800">주택용 누진제</dt>
              <dd className="font-extrabold text-emerald-700">적용되지 않음 (별도 계량)</dd>
            </div>
          </dl>
          <p className="mt-3 text-[11px] text-muted-foreground">
            ※ 부가세·기금 별도, 최종 요금제 및 계량기 용량은 한전 상담으로 확정됩니다.
          </p>
        </div>

        <div className="rounded-3xl border border-border bg-[hsl(218,68%,15%)] p-6 text-white shadow-xs lg:col-span-6 sm:p-7">
          <span className="inline-block rounded-full bg-white/12 px-3 py-1 text-xs font-bold text-amber-200">
            1995년 설립 · 공조/시스템에어컨 주요 납품 실적
          </span>
          <h3 className="mt-3 text-lg font-extrabold text-white sm:text-xl">
            제주 주요 공공·방송·교육·상업시설이 선택한 기술력
          </h3>
          <p className="mt-1.5 text-xs text-white/75">
            (주)제주공조가 축적한 LG 시스템에어컨·공조 시공 노하우로 주택·시설 히트펌프까지 완벽하게 시공합니다.
          </p>
          <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {HVAC_REFERENCES.map((ref) => (
              <li
                key={ref}
                className="flex items-center gap-2 rounded-xl border border-white/12 bg-white/8 px-3 py-2 text-xs font-semibold text-white/95"
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>{ref}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 6-Step Official Process + Document Checklist */}
      <div className="mt-10 rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-8">
        <div className="flex flex-col justify-between gap-2 border-b border-border pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold text-accent">2026 OFFICIAL PROCESS</p>
            <h3 className="mt-1 text-xl font-extrabold text-primary sm:text-2xl">
              사전답사부터 설치·지원금 지급까지 6단계 공식 절차
            </h3>
          </div>
          <p className="text-xs font-medium text-muted-foreground">
            복잡한 행정·서류 절차도 {SITE_CONFIG.company.name} 본사가 순서대로 안내합니다.
          </p>
        </div>

        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {OFFICIAL_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.step}
                className="relative rounded-2xl bg-muted/55 p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-primary px-2.5 py-0.5 text-[11px] font-extrabold text-white">
                    {item.step}
                  </span>
                  <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                </div>
                <h4 className="mt-3 text-sm font-extrabold text-primary sm:text-base">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </li>
            );
          })}
        </ol>

        <div className="mt-6 rounded-2xl border border-border bg-muted/40 p-4 sm:p-5">
          <p className="text-xs font-extrabold text-primary sm:text-sm">
            준비서류 체크리스트 (용도란: &ldquo;2026년 제주 생활 속 히트펌프 보급사업 신청용&rdquo;)
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {REQUIRED_DOCS.map((doc) => (
              <span
                key={doc}
                className="rounded-lg border border-border bg-white px-2.5 py-1 text-xs font-semibold text-foreground/85"
              >
                {doc}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
