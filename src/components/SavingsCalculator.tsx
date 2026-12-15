"use client";

import { useState } from "react";
import { Calculator, ChevronRight, Sparkles } from "lucide-react";
import type { SectorKey } from "@/config/siteConfig";

type DrumUsageKey = "half" | "threeQuarter" | "one" | "oneHalf" | "two";
type HouseFuel = "oil" | "lpg";
type FarmFuel = "oil" | "electric";

interface SavingsCalculatorProps {
  selectedSector: SectorKey;
  onSelectSector: (sector: SectorKey) => void;
  onApplyCalculator: (sector: SectorKey, summaryNote: string) => void;
}

const SECTOR_OPTIONS: { key: SectorKey; label: string }[] = [
  { key: "residential", label: "주택용" },
  { key: "greenhouse", label: "가온하우스 (농업용)" },
  { key: "commercial", label: "소상공인·숙박업소" },
  { key: "welfare", label: "사회복지시설" },
];

// 10_제안서_우리집_난방전기화.pdf p.8 실제 분석표 (일반용 전기요금 기준)
const DRUM_DATA: {
  key: DrumUsageKey;
  label: string;
  liters: string;
  oilCost: number;
  lpgCost: number;
  hpCost: number;
  saveOil: number;
  saveLpg: number;
}[] = [
  { key: "half", label: "반 드럼 미만", liters: "74L", oilCost: 10.8, lpgCost: 13.7, hpCost: 4.2, saveOil: 6.5, saveLpg: 9.4 },
  { key: "threeQuarter", label: "3/4 드럼", liters: "148L", oilCost: 21.5, lpgCost: 27.3, hpCost: 6.6, saveOil: 14.9, saveLpg: 20.7 },
  { key: "one", label: "1드럼 남짓", liters: "223L", oilCost: 32.3, lpgCost: 41.0, hpCost: 9.0, saveOil: 23.3, saveLpg: 32.0 },
  { key: "oneHalf", label: "1드럼 반", liters: "297L", oilCost: 43.0, lpgCost: 54.7, hpCost: 11.4, saveOil: 31.7, saveLpg: 43.3 },
  { key: "two", label: "2드럼 가까이", liters: "371L", oilCost: 53.8, lpgCost: 68.3, hpCost: 13.7, saveOil: 40.0, saveLpg: 54.6 },
];

const FARM_PRESETS = [500, 1000, 1500, 2000];

export function SavingsCalculator({
  selectedSector,
  onSelectSector,
  onApplyCalculator,
}: SavingsCalculatorProps) {
  // 주택용 상태
  const [drumKey, setDrumKey] = useState<DrumUsageKey>("one");
  const [houseFuel, setHouseFuel] = useState<HouseFuel>("oil");

  // 가온하우스 상태
  const [farmPyeong, setFarmPyeong] = useState<number>(1000);
  const [farmFuel, setFarmFuel] = useState<FarmFuel>("oil");

  // 소상공인·복지시설 상태
  const [commercialScale, setCommercialScale] = useState<"small" | "medium" | "large">("medium");

  const activeDrum = DRUM_DATA.find((d) => d.key === drumKey) ?? DRUM_DATA[2];
  const houseBeforeCost = houseFuel === "oil" ? activeDrum.oilCost : activeDrum.lpgCost;
  const houseSaving = houseFuel === "oil" ? activeDrum.saveOil : activeDrum.saveLpg;
  const houseSavingPct = Math.round((houseSaving / houseBeforeCost) * 100);

  // 가온하우스 계산 (11_제안서_우리하우스_가온지원.pdf p.3, p.14, p.15 기준)
  const farmBeforePerPyeong = farmFuel === "oil" ? 35000 : 22000;
  const farmHpPerPyeong = 11000;
  const farmBeforeYearMan = Math.round((farmPyeong * farmBeforePerPyeong) / 10000);
  const farmHpYearMan = Math.round((farmPyeong * farmHpPerPyeong) / 10000);
  const farmSaveYearMan = farmBeforeYearMan - farmHpYearMan;
  const farmSaveMonthMan = Math.round(farmSaveYearMan / 12);
  // 1,000평 4세트 기준 구독 월 51만 원 비례 추정
  const estimatedSubMonthMan = Math.round((farmPyeong / 1000) * 51);
  const estimatedNetRemainMan = farmSaveMonthMan - estimatedSubMonthMan;

  const activeSectorLabel =
    SECTOR_OPTIONS.find((s) => s.key === selectedSector)?.label ?? "주택용";

  const handleApply = () => {
    let summary = "";
    if (selectedSector === "residential") {
      summary = `[절감체크] 주택용 / 기존: ${houseFuel === "oil" ? "등유" : "LPG"} (${activeDrum.label} ${activeDrum.liters}) / 예상 월 절감: 약 ${houseSaving}만 원`;
    } else if (selectedSector === "greenhouse") {
      summary = `[절감체크] 가온하우스 ${farmPyeong.toLocaleString()}평 / 기존: ${farmFuel === "oil" ? "등유열풍기" : "전기온풍기"} / 예상 연 절감: 약 ${farmSaveYearMan.toLocaleString()}만 원`;
    } else {
      const scaleLabel =
        commercialScale === "small"
          ? "소형(20~40평)"
          : commercialScale === "medium"
            ? "중형(40~100평)"
            : "대형(100평+/다객실)";
      summary = `[절감체크] ${activeSectorLabel} / 규모: ${scaleLabel}`;
    }
    onApplyCalculator(selectedSector, summary);
  };

  return (
    <section
      id="calculator"
      className="border-y border-border bg-muted/60 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/12 px-3.5 py-1 text-xs font-bold text-accent">
            <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
            30초 체감 절감 · 구독 시뮬레이터
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            바꾸면 매달 얼마나 남는지, 숫자로 바로 확인하세요
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            LG 공식 에너지비용 절감분석(2026.11) 및 제주 남원읍 실제 농가 비교 데이터를 바탕으로
            계산합니다.
          </p>
        </div>

        <div className="mt-8 grid gap-6 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:grid-cols-12">
          {/* Left Controls */}
          <div className="space-y-6 lg:col-span-7">
            <div>
              <p className="text-xs font-extrabold text-primary sm:text-sm">
                1. 지원 분야 선택 (4대 카테고리)
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {SECTOR_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => onSelectSector(opt.key)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                      selectedSector === opt.key
                        ? "border-primary bg-primary text-white shadow-xs"
                        : "border-border bg-background text-foreground/80 hover:border-primary/40"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {selectedSector === "residential" && (
              <>
                <div>
                  <p className="text-xs font-extrabold text-primary sm:text-sm">
                    2. 현재 사용 중인 보일러 연료
                  </p>
                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                    {[
                      { key: "oil" as const, label: "기름(등유) 보일러" },
                      { key: "lpg" as const, label: "LPG 보일러" },
                    ].map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => setHouseFuel(opt.key)}
                        className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                          houseFuel === opt.key
                            ? "border-primary bg-primary text-white shadow-xs"
                            : "border-border bg-background text-foreground/80 hover:border-primary/40"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-extrabold text-primary sm:text-sm">
                    3. 한겨울 한 달 등유 사용량 기준 (1드럼 = 200L)
                  </p>
                  <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {DRUM_DATA.map((d) => (
                      <button
                        key={d.key}
                        type="button"
                        onClick={() => setDrumKey(d.key)}
                        className={`rounded-xl border px-3 py-2.5 text-left transition-all ${
                          drumKey === d.key
                            ? "border-accent bg-accent/10 text-foreground ring-1 ring-accent"
                            : "border-border bg-background text-foreground/80 hover:border-primary/40"
                        }`}
                      >
                        <p className="text-xs font-extrabold">{d.label}</p>
                        <p className="text-[11px] text-muted-foreground">월 {d.liters}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {selectedSector === "greenhouse" && (
              <>
                <div>
                  <p className="text-xs font-extrabold text-primary sm:text-sm">
                    2. 현재 하우스 가온 설비
                  </p>
                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                    {[
                      { key: "oil" as const, label: "등유 열풍기·보일러 (평당 3.5만)" },
                      { key: "electric" as const, label: "전기 온풍기 (평당 2.2만)" },
                    ].map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => setFarmFuel(opt.key)}
                        className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                          farmFuel === opt.key
                            ? "border-primary bg-primary text-white shadow-xs"
                            : "border-border bg-background text-foreground/80 hover:border-primary/40"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-extrabold text-primary sm:text-sm">
                      3. 시설하우스 면적 (평)
                    </p>
                    <span className="rounded-lg bg-accent/12 px-2.5 py-1 text-sm font-extrabold text-accent">
                      {farmPyeong.toLocaleString()}평
                    </span>
                  </div>
                  <input
                    type="range"
                    min={300}
                    max={3000}
                    step={100}
                    value={farmPyeong}
                    onChange={(e) => setFarmPyeong(Number(e.target.value))}
                    aria-label="시설하우스 면적 평수 조절"
                    className="mt-3 w-full accent-[hsl(24,82%,52%)]"
                  />
                  <div className="mt-2 flex flex-wrap gap-2">
                    {FARM_PRESETS.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setFarmPyeong(p)}
                        className={`rounded-lg border px-2.5 py-1 text-xs font-bold ${
                          farmPyeong === p
                            ? "border-primary bg-primary text-white"
                            : "border-border bg-background text-muted-foreground hover:border-primary/40"
                        }`}
                      >
                        {p.toLocaleString()}평
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {(selectedSector === "commercial" || selectedSector === "welfare") && (
              <div>
                <p className="text-xs font-extrabold text-primary sm:text-sm">
                  2. 사업장·시설 규모
                </p>
                <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {[
                    { key: "small" as const, label: "소형 (20~40평)" },
                    { key: "medium" as const, label: "중형 (40~100평)" },
                    { key: "large" as const, label: "대형 (100평+·다객실)" },
                  ].map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setCommercialScale(opt.key)}
                      className={`rounded-xl border px-3 py-3 text-xs font-bold transition-all sm:text-sm ${
                        commercialScale === opt.key
                          ? "border-primary bg-primary text-white shadow-xs"
                          : "border-border bg-background text-foreground/80 hover:border-primary/40"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <p className="mt-3 rounded-xl bg-muted/70 p-3 text-xs leading-relaxed text-muted-foreground">
                  {selectedSector === "commercial"
                    ? "소상공인 에너지효율향상 지원사업은 업종 제한이 없어 숙박업소·상가도 공기열 포함 시 최대 1.5억 원(70%) 한도로 검토 가능합니다."
                    : "사회복지시설은 시설 인가 유형 및 해당 연도 복지시설 난방전기화 공고에 맞춰 본사에서 최적 보조금 트랙을 안내해 드립니다."}
                </p>
              </div>
            )}
          </div>

          {/* Right Live Result Card */}
          <div className="flex flex-col justify-between rounded-2xl bg-[hsl(0,0%,13%)] p-6 text-white lg:col-span-5">
            {selectedSector === "residential" && (
              <div>
                <p className="text-xs font-bold text-amber-300">
                  주택용 · 일반용 전기요금(누진제 없음) 기준
                </p>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-amber-300 sm:text-4xl">
                    월 약 {houseSaving}만 원
                  </span>
                  <span className="text-sm font-bold text-white/80">
                    절약 ({houseSavingPct}% ↓)
                  </span>
                </div>

                <div className="mt-5 space-y-2.5 text-xs">
                  <div>
                    <div className="flex justify-between text-white/75">
                      <span>기존 ({houseFuel === "oil" ? "등유" : "LPG"} 보일러)</span>
                      <span className="font-bold text-white">월 약 {houseBeforeCost}만 원</span>
                    </div>
                    <div className="mt-1 h-2.5 w-full rounded-full bg-white/15">
                      <div className="h-2.5 w-full rounded-full bg-white/40" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-amber-300">
                      <span>LG 일체형 시스템보일러</span>
                      <span className="font-extrabold">월 약 {activeDrum.hpCost}만 원</span>
                    </div>
                    <div className="mt-1 h-2.5 w-full rounded-full bg-white/15">
                      <div
                        className="h-2.5 rounded-full bg-accent transition-all duration-300"
                        style={{
                          width: `${Math.max(15, Math.round((activeDrum.hpCost / houseBeforeCost) * 100))}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-white/15 bg-white/8 p-3.5 text-xs leading-relaxed text-white/85">
                  <p className="font-bold text-white">
                    설치 자부담 최대 420만 원 ÷ 12개월 무이자 ={" "}
                    <span className="text-amber-300">월 35만 원</span>
                  </p>
                  <p className="mt-1 text-[11px] text-white/70">
                    여름철 온수만 사용 시 월 약 3.8만 원 (등유 5.9만 · LPG 7.5만 원)
                  </p>
                </div>
              </div>
            )}

            {selectedSector === "greenhouse" && (
              <div>
                <p className="text-xs font-bold text-amber-300">
                  가온하우스 {farmPyeong.toLocaleString()}평 예상 절감 효과
                </p>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-amber-300 sm:text-4xl">
                    연 {farmSaveYearMan.toLocaleString()}만 원
                  </span>
                  <span className="text-sm font-bold text-white/80">절감</span>
                </div>

                <div className="mt-4 space-y-2 rounded-xl border border-white/12 bg-white/6 p-3.5 text-xs">
                  <div className="flex justify-between text-white/75">
                    <span>기존 연 가온비</span>
                    <span className="font-bold text-white">
                      약 {farmBeforeYearMan.toLocaleString()}만 원
                    </span>
                  </div>
                  <div className="flex justify-between text-amber-300">
                    <span>LG 히트펌프 연 가온비 (평당 1.1만)</span>
                    <span className="font-extrabold">
                      약 {farmHpYearMan.toLocaleString()}만 원
                    </span>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-amber-300/30 bg-amber-400/12 p-3.5 text-xs leading-relaxed">
                  <p className="font-extrabold text-amber-200">
                    10년 구독(계약금 0원) 시 첫 달부터 이득!
                  </p>
                  <p className="mt-1 text-white/90">
                    매달 아끼는 연료비(약 {farmSaveMonthMan}만) − 예상 구독료(약{" "}
                    {estimatedSubMonthMan}만) ={" "}
                    <strong className="text-amber-300">
                      매달 약 {Math.max(0, estimatedNetRemainMan)}만 원 남음
                    </strong>
                  </p>
                  <p className="mt-1 text-[10px] text-white/65">
                    ※ 1,000평 4세트(실부담 3,467만 원 · 월 51만 원) 기준 비례 추정치
                  </p>
                </div>
              </div>
            )}

            {(selectedSector === "commercial" || selectedSector === "welfare") && (
              <div>
                <p className="text-xs font-bold text-amber-300">
                  {activeSectorLabel} 맞춤 지원 가이드
                </p>
                <div className="mt-3">
                  <span className="text-2xl font-extrabold text-amber-300 sm:text-3xl">
                    {selectedSector === "commercial"
                      ? "설치비 70% · 최대 1.5억"
                      : "복지시설 전용 고율 지원"}
                  </span>
                </div>
                <div className="mt-4 space-y-2 rounded-xl border border-white/12 bg-white/8 p-4 text-xs leading-relaxed text-white/85">
                  <p className="flex items-start gap-1.5">
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
                    <span>
                      {selectedSector === "commercial"
                        ? "기존 등유·LPG 보일러 대비 난방·급탕비 약 50~70% 절감 및 2년 내외 투자비 회수 기대"
                        : "32년차 건설업 등록 본사가 시설 인가 조건에 맞는 보조금 공고 적용 여부를 직접 검토합니다."}
                    </span>
                  </p>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={handleApply}
              className="btn-premium mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-accent px-5 py-3.5 text-sm font-extrabold text-white shadow-md hover:opacity-95"
            >
              <span>이 계산 결과로 무료 상담 접수</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
