"use client";

import { useState } from "react";
import { Calculator, ChevronRight, Sparkles } from "lucide-react";
import type { SectorKey } from "@/config/siteConfig";

type HeatingSource = "oil" | "lpg" | "electric";
type ScaleSize = "small" | "medium" | "large";

interface SavingsCalculatorProps {
  selectedSector: SectorKey;
  onSelectSector: (sector: SectorKey) => void;
  onApplyCalculator: (sector: SectorKey, summaryNote: string) => void;
}

const SECTOR_OPTIONS: { key: SectorKey; label: string }[] = [
  { key: "residential", label: "주택용" },
  { key: "welfare", label: "사회복지시설" },
  { key: "commercial", label: "소상공인·숙박업소" },
];

const HEATING_OPTIONS: { key: HeatingSource; label: string; savingRange: string }[] = [
  { key: "oil", label: "기름(등유) 보일러", savingRange: "약 45~65%" },
  { key: "lpg", label: "LPG·가스 보일러", savingRange: "약 35~55%" },
  { key: "electric", label: "일반 전기보일러", savingRange: "약 40~60%" },
];

const SCALE_OPTIONS: { key: ScaleSize; label: string; kwGuide: string }[] = [
  { key: "small", label: "30평대 이하 / 소형", kwGuide: "12~16kW급 검토" },
  { key: "medium", label: "40~60평대 / 중형", kwGuide: "16~25kW급 검토" },
  { key: "large", label: "60평 이상 / 다객실", kwGuide: "다중·대용량 조합 검토" },
];

const FUEL_COST_BARS = [
  { label: "기름(등유)", cost: 170, widthPct: 100, highlight: false },
  { label: "일반 전기보일러", cost: 153, widthPct: 90, highlight: false },
  { label: "LPG 보일러", cost: 124, widthPct: 73, highlight: false },
  { label: "도시가스", cost: 90, widthPct: 53, highlight: false },
  { label: "LG 히트펌프", cost: 53, widthPct: 31, highlight: true },
];

export function SavingsCalculator({
  selectedSector,
  onSelectSector,
  onApplyCalculator,
}: SavingsCalculatorProps) {
  const [heating, setHeating] = useState<HeatingSource>("oil");
  const [scale, setScale] = useState<ScaleSize>("medium");

  const activeHeating = HEATING_OPTIONS.find((h) => h.key === heating)!;
  const activeScale = SCALE_OPTIONS.find((s) => s.key === scale)!;
  const activeSectorLabel =
    SECTOR_OPTIONS.find((s) => s.key === selectedSector)?.label ?? "주택용";

  const handleApply = () => {
    const note = `[30초 간편체크] ${activeSectorLabel} / 기존: ${activeHeating.label} / 규모: ${activeScale.label}`;
    onApplyCalculator(selectedSector, note);
  };

  return (
    <section
      id="calculator"
      className="border-y border-border bg-muted/55 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3.5 py-1 text-xs font-bold text-accent">
            <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
            30초 간편 체크
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">
            우리 집에 맞는 히트펌프 효율, 미리 확인해 보세요
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            현재 사용 중인 난방 방식과 건물 규모를 선택하면 예상 검토 방향을 바로
            안내해 드립니다.
          </p>
        </div>

        <div className="mt-8 grid gap-6 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:grid-cols-12">
          {/* Controls */}
          <div className="space-y-6 lg:col-span-7">
            <div>
              <p className="text-xs font-bold text-primary sm:text-sm">
                1. 건물 유형 (3대 사업군)
              </p>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {SECTOR_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => onSelectSector(opt.key)}
                    className={`rounded-xl border px-2.5 py-2.5 text-xs font-bold transition-all sm:text-sm ${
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

            <div>
              <p className="text-xs font-bold text-primary sm:text-sm">
                2. 현재 사용 중인 난방·온수 설비
              </p>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {HEATING_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setHeating(opt.key)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                      heating === opt.key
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
              <p className="text-xs font-bold text-primary sm:text-sm">
                3. 건물 평형 및 사용 규모
              </p>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {SCALE_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setScale(opt.key)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                      scale === opt.key
                        ? "border-primary bg-primary text-white shadow-xs"
                        : "border-border bg-background text-foreground/80 hover:border-primary/40"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Result Card */}
          <div className="flex flex-col justify-between rounded-2xl bg-[hsl(218,68%,15%)] p-6 text-white lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-[#ff859d]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                참고용 시뮬레이션 결과
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-white/8 p-3.5">
                  <p className="text-xs text-white/70">예상 난방·온수 유지비 절감 폭</p>
                  <p className="mt-1 text-2xl font-extrabold text-emerald-300">
                    {activeHeating.savingRange} 절감 기대
                  </p>
                </div>

                <div className="rounded-xl bg-white/8 p-3.5">
                  <p className="text-xs text-white/70">추천 검토 사양 · 지원 트랙</p>
                  <p className="mt-1 text-sm font-bold text-white">
                    {activeSectorLabel} 보급사업 · {activeScale.kwGuide}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-[11px] leading-relaxed text-white/70">
                ※ 위 수치는 일반 운전 조건 기준 참고용이며, 정확한 정부·지자체
                보조금과 자부담금은 현장 전기·배관 실사 후 안내해 드립니다.
              </p>
            </div>

            <button
              type="button"
              onClick={handleApply}
              className="btn-premium mt-5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-accent py-3.5 text-sm font-bold text-white shadow-lg shadow-accent/25 hover:opacity-95"
            >
              <span>이 조건으로 무료 실사 요청하기</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Visual Efficiency & Fuel Cost Comparison Bars */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {/* Energy Efficiency Card */}
          <div className="rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-7">
            <p className="text-xs font-bold text-accent">EFFICIENCY COMPARISON</p>
            <h3 className="mt-1 text-lg font-extrabold text-primary sm:text-xl">
              에너지 효율: 기존 보일러 대비 약 3배 차이
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              전기로 열을 직접 만드는 방식이 아니라 외부 공기 열을 끌어와 효율이 높습니다.
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs font-bold sm:text-sm">
                  <span className="text-muted-foreground">기존 화석연료·전기 저항식 보일러</span>
                  <span className="text-foreground">약 90%</span>
                </div>
                <div className="mt-2 h-4 w-full overflow-hidden rounded-full bg-muted">
                  <div className="h-full w-[33%] rounded-full bg-slate-400" />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-bold sm:text-sm">
                  <span className="text-primary">LG 공기열 히트펌프 (열교환식)</span>
                  <span className="text-base font-extrabold text-accent">약 270%</span>
                </div>
                <div className="mt-2 h-4 w-full overflow-hidden rounded-full bg-muted">
                  <div className="h-full w-full rounded-full bg-gradient-to-r from-[hsl(218,68%,25%)] to-accent" />
                </div>
              </div>
            </div>
          </div>

          {/* 1kWh Fuel Cost Card */}
          <div className="rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-7">
            <p className="text-xs font-bold text-accent">COST PER 1kWh</p>
            <h3 className="mt-1 text-lg font-extrabold text-primary sm:text-xl">
              열량 1kWh당 참고 연료비 비교
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              유지비 부담이 큰 기름·LPG·전기보일러 교체 시 절감 체감이 가장 큽니다.
            </p>

            <div className="mt-5 space-y-2.5">
              {FUEL_COST_BARS.map((bar) => (
                <div key={bar.label} className="grid grid-cols-12 items-center gap-2 text-xs">
                  <span
                    className={`col-span-4 truncate font-bold ${
                      bar.highlight ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {bar.label}
                  </span>
                  <div className="col-span-6 h-3 overflow-hidden rounded-full bg-muted">
                    <div
                      className={`h-full rounded-full ${
                        bar.highlight
                          ? "bg-gradient-to-r from-emerald-500 to-emerald-600"
                          : "bg-slate-300"
                      }`}
                      style={{ width: `${bar.widthPct}%` }}
                    />
                  </div>
                  <span
                    className={`col-span-2 text-right font-extrabold ${
                      bar.highlight ? "text-emerald-700" : "text-foreground/70"
                    }`}
                  >
                    {bar.cost}원
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[11px] text-muted-foreground">
              ※ 표준 운전 조건 기준 참고 비교치이며, 실제 요금은 사용량·계약 종별에 따라 달라집니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
