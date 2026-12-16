"use client";

import { useEffect, useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  Loader2,
  PhoneCall,
  Send,
  ShieldCheck,
} from "lucide-react";
import { SITE_CONFIG, type SectorKey } from "@/config/siteConfig";

interface ConsultFormSectionProps {
  selectedSector: SectorKey;
  onSelectSector: (sector: SectorKey) => void;
  prefilledNote: string;
}

const JEJU_CITIES: Record<string, string[]> = {
  제주시: ["동지역(노형·연동·아라·삼양 등)", "애월읍", "조천읍", "구좌읍", "한림읍", "한경면", "추자·우도면"],
  서귀포시: ["동지역(중문·동홍·서홍·대륜 등)", "남원읍", "성산읍", "표선면", "안덕면", "대정읍"],
};

const SECTOR_CHOICES: { key: SectorKey; label: string }[] = [
  { key: "residential", label: "주택용" },
  { key: "greenhouse", label: "가온하우스" },
  { key: "commercial", label: "소상공인·숙박" },
  { key: "welfare", label: "사회복지시설" },
];

function formatKoreanPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

export function ConsultFormSection({
  selectedSector,
  onSelectSector,
  prefilledNote,
}: ConsultFormSectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [regionCity, setRegionCity] = useState<"제주시" | "서귀포시">("제주시");
  const [regionDetail, setRegionDetail] = useState(JEJU_CITIES["제주시"][0]);
  const [currentHeating, setCurrentHeating] = useState("등유 보일러·열풍기");
  const [areaPyeong, setAreaPyeong] = useState("");
  const [cropType, setCropType] = useState("");
  const [note, setNote] = useState("");
  const [agreed, setAgreed] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setRegionDetail(JEJU_CITIES[regionCity][0]);
  }, [regionCity]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const digits = phone.replace(/\D/g, "");

    if (!trimmedName) {
      setError("성함 또는 상호명(농가명)을 입력해 주세요.");
      return;
    }
    if (digits.length < 10) {
      setError("연락 가능한 휴대폰 번호를 정확히 입력해 주세요.");
      return;
    }
    if (!agreed) {
      setError("개인정보 수집·이용에 동의해 주세요.");
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      const params = new URLSearchParams(window.location.search);
      const res = await fetch("/api/consult", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          phone,
          regionCity,
          regionDetail,
          sector: selectedSector,
          currentHeating,
          areaPyeong: areaPyeong ? Number(areaPyeong.replace(/\D/g, "")) : null,
          cropType: selectedSector === "greenhouse" ? cropType : "",
          calculatorSummary: prefilledNote,
          note,
          utmSource: params.get("utm_source") || "",
          utmMedium: params.get("utm_medium") || "",
          utmCampaign: params.get("utm_campaign") || "",
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "접수 중 오류가 발생했습니다.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setError("네트워크 오류가 발생했습니다. 본사 대표전화(064-745-9977)로 연락 부탁드립니다.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="consult-form" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-3xl border border-border/60 bg-white shadow-lg">
        <div className="bg-[hsl(170,40%,11%)] px-6 py-8 text-white sm:px-10 sm:py-10">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-amber-300">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>
              {SITE_CONFIG.company.name} 본사 공식 상담 접수 · {SITE_CONFIG.company.address}
            </span>
          </div>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
            무료 사전 상담 · 현장 실사 접수
          </h2>
          <p className="mt-2 text-sm text-white/80">
            상담은 무료이며 접수해도 설치 의무는 없습니다. 면적과 기존 보일러를 남겨주시면{" "}
            <strong className="text-white">대상 여부·지원금·자부담(무이자/구독)</strong>을 본사 팀이
            직접 계산해 안내해 드립니다.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="btn-premium flex items-center justify-between gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm hover:bg-white/15"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-white shadow-md">
                  <PhoneCall className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-white/75">
                    {SITE_CONFIG.company.name} 본사 대표전화
                  </p>
                  <p className="text-lg font-extrabold tracking-tight text-white">
                    {SITE_CONFIG.contact.phoneDisplay}
                  </p>
                </div>
              </div>
              <span className="rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-extrabold text-primary">
                전화 연결 →
              </span>
            </a>

            <a
              href={SITE_CONFIG.contact.lgPreSurveyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-premium flex items-center justify-between gap-3 rounded-2xl border border-amber-300/35 bg-amber-400/15 p-4 backdrop-blur-sm hover:bg-amber-400/25"
            >
              <div>
                <p className="text-[11px] font-semibold text-amber-200">
                  LG전자 공식 사전답사 링크 (QR 연동)
                </p>
                <p className="text-sm font-extrabold text-white">
                  도움받은 전문점 → &lsquo;제주공조&rsquo; 선택
                </p>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-amber-200" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="p-6 sm:p-10">
          {submitted ? (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-center sm:p-8">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-xl font-extrabold text-foreground">
                본사 무료 상담 접수가 완료되었습니다
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                <strong>{name}</strong>님 ({phone})의 상담 요청이{" "}
                <strong>{SITE_CONFIG.company.name} 본사 상담팀</strong>에 안전하게 등록되었습니다.
                접수 순서대로 빠르게 연락드리겠습니다.
              </p>
              <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="btn-premium inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white"
                >
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                  <span>본사 바로 전화하기 ({SITE_CONFIG.contact.phoneDisplay})</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setPhone("");
                    setNote("");
                  }}
                  className="rounded-xl border border-border bg-white px-5 py-3 text-sm font-bold text-foreground hover:bg-muted"
                >
                  추가 상담 접수하기
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {prefilledNote && (
                <div className="rounded-xl border border-primary/25 bg-primary/8 px-4 py-3 text-xs font-bold text-primary">
                  자동 첨부된 시뮬레이션 결과: {prefilledNote}
                </div>
              )}

              <div>
                <p className="text-xs font-extrabold text-foreground sm:text-sm">
                  상담 분야 선택 <span className="text-accent">*</span>
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {SECTOR_CHOICES.map((opt) => (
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

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="consult-name" className="block text-xs font-extrabold text-foreground">
                    성함 또는 상호·농가명 <span className="text-accent">*</span>
                  </label>
                  <input
                    id="consult-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="예: 홍길동 / 한남 감귤농원"
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="consult-phone" className="block text-xs font-extrabold text-foreground">
                    휴대폰 번호 <span className="text-accent">*</span>
                  </label>
                  <input
                    id="consult-phone"
                    type="tel"
                    inputMode="numeric"
                    value={phone}
                    onChange={(e) => setPhone(formatKoreanPhone(e.target.value))}
                    placeholder="010-0000-0000"
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="consult-city" className="block text-xs font-extrabold text-foreground">
                    설치 지역 (시) <span className="text-accent">*</span>
                  </label>
                  <select
                    id="consult-city"
                    value={regionCity}
                    onChange={(e) => setRegionCity(e.target.value as "제주시" | "서귀포시")}
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none"
                  >
                    <option value="제주시">제주시</option>
                    <option value="서귀포시">서귀포시</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="consult-detail" className="block text-xs font-extrabold text-foreground">
                    읍·면·동
                  </label>
                  <select
                    id="consult-detail"
                    value={regionDetail}
                    onChange={(e) => setRegionDetail(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none"
                  >
                    {JEJU_CITIES[regionCity].map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="consult-heating" className="block text-xs font-extrabold text-foreground">
                    현재 난방 방식
                  </label>
                  <select
                    id="consult-heating"
                    value={currentHeating}
                    onChange={(e) => setCurrentHeating(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-3 text-sm focus:border-primary focus:outline-none"
                  >
                    <option value="등유 보일러·열풍기">등유 보일러·열풍기</option>
                    <option value="LPG 보일러">LPG 보일러</option>
                    <option value="심야전기·전기히터">심야전기·전기히터</option>
                    <option value="화목보일러">화목보일러</option>
                    <option value="신축·기타">신축·기타</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="consult-area" className="block text-xs font-extrabold text-foreground">
                    면적 (평)
                  </label>
                  <input
                    id="consult-area"
                    type="text"
                    inputMode="numeric"
                    value={areaPyeong}
                    onChange={(e) => setAreaPyeong(e.target.value)}
                    placeholder={selectedSector === "greenhouse" ? "예: 1000" : "예: 35"}
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="consult-crop" className="block text-xs font-extrabold text-foreground">
                    {selectedSector === "greenhouse" ? "재배 작물" : "추가 메모 (선택)"}
                  </label>
                  {selectedSector === "greenhouse" ? (
                    <input
                      id="consult-crop"
                      type="text"
                      value={cropType}
                      onChange={(e) => setCropType(e.target.value)}
                      placeholder="예: 감귤 / 한라봉 / 레드향"
                      className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none"
                    />
                  ) : (
                    <input
                      id="consult-crop"
                      type="text"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="예: 보일러 연식, 통화 가능 시간"
                      className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none"
                    />
                  )}
                </div>
              </div>

              {selectedSector === "greenhouse" && (
                <div>
                  <label htmlFor="consult-note-farm" className="block text-xs font-extrabold text-foreground">
                    문의 내용 (선택)
                  </label>
                  <textarea
                    id="consult-note-farm"
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="예: 10년 구독 문의, 전기 승압 여부, 방문 희망 시간 등"
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
              )}

              <label className="flex cursor-pointer items-start gap-2.5 text-xs text-muted-foreground">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-border accent-[hsl(170,55%,23%)]"
                />
                <span>
                  <strong className="text-foreground">[필수]</strong> 히트펌프·가온하우스 지원사업
                  상담 연락을 위한 개인정보(성명·연락처·지역) 수집 및 이용에 동의합니다. (상담 종료 후
                  1년 보관 후 파기)
                </span>
              </label>

              {error && (
                <p role="alert" className="rounded-xl bg-red-50 px-4 py-2.5 text-xs font-bold text-red-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-premium inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-accent px-6 py-4 text-base font-extrabold text-white shadow-md hover:opacity-95 disabled:opacity-60"
              >
                {submitting ? (
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{submitting ? "접수 중입니다..." : "무료 상담 접수하기"}</span>
              </button>
            </form>
          )}
        </div>
      </div>
      </div>
    </section>
  );
}
