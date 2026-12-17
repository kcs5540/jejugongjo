"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  ExternalLink,
  Lock,
  RefreshCw,
  Save,
  ShieldCheck,
} from "lucide-react";

interface ConsultRow {
  id: string;
  created_at: string;
  name: string;
  phone: string;
  region_city: string;
  region_detail: string | null;
  sector: string;
  inquiry_type: string;
  current_heating: string | null;
  area_pyeong: number | null;
  crop_type: string | null;
  calculator_summary: string | null;
  note: string | null;
  utm_source: string | null;
  status: "new" | "contacted" | "site_visit" | "contracted" | "closed";
  admin_memo: string | null;
}

const SECTOR_LABEL: Record<string, string> = {
  residential: "주택용",
  greenhouse: "가온하우스",
  commercial: "소상공인·숙박",
  welfare: "사회복지시설",
};

const STATUS_OPTIONS: { value: ConsultRow["status"]; label: string }[] = [
  { value: "new", label: "신규접수" },
  { value: "contacted", label: "통화완료" },
  { value: "site_visit", label: "현장확인" },
  { value: "contracted", label: "계약완료" },
  { value: "closed", label: "종료" },
];

// 시안 작업 중 비밀번호 없이 바로 접근 (정식 오픈 시 true로 복구)
const REQUIRE_ADMIN_AUTH = false;

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(!REQUIRE_ADMIN_AUTH);
  const [loading, setLoading] = useState(false);
  const [configured, setConfigured] = useState(true);
  const [items, setItems] = useState<ConsultRow[]>([]);
  const [filterSector, setFilterSector] = useState<string>("all");
  const [error, setError] = useState("");
  const [memoDrafts, setMemoDrafts] = useState<Record<string, string>>({});
  const [savedId, setSavedId] = useState<string | null>(null);
  const [isKakaoInApp, setIsKakaoInApp] = useState(false);
  const [isAndroid, setIsAndroid] = useState(false);

  useEffect(() => {
    const ua = navigator.userAgent || "";
    setIsKakaoInApp(/KAKAOTALK/i.test(ua));
    setIsAndroid(/Android/i.test(ua));
    if (!REQUIRE_ADMIN_AUTH) {
      void fetchList("");
    }
  }, []);

  const openExternalBrowser = () => {
    if (isAndroid) {
      const target = `${window.location.host}${window.location.pathname}${window.location.search}`;
      window.location.href = `intent://${target}#Intent;scheme=https;package=com.android.chrome;end`;
      return;
    }
    alert("우측 하단 또는 상단 메뉴(⋯ / 공유)에서 '다른 브라우저로 열기'를 선택해 주세요.");
  };

  const fetchList = async (pw: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/consults", {
        headers: { "x-admin-password": pw },
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "인증에 실패했습니다.");
        setAuthed(false);
        return;
      }
      setAuthed(true);
      setConfigured(Boolean(data.configured));
      const rows: ConsultRow[] = data.items || [];
      setItems(rows);
      const drafts: Record<string, string> = {};
      rows.forEach((r) => {
        drafts[r.id] = r.admin_memo || "";
      });
      setMemoDrafts(drafts);
    } catch {
      setError("서버 연결에 실패했습니다.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (id: string, status: ConsultRow["status"], adminMemo: string) => {
    const res = await fetch("/api/admin/consults", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-password": password,
      },
      body: JSON.stringify({ id, status, admin_memo: adminMemo }),
    });
    if (res.ok) {
      setItems((prev) =>
        prev.map((row) =>
          row.id === id ? { ...row, status, admin_memo: adminMemo } : row
        )
      );
      setSavedId(id);
      setTimeout(() => {
        setSavedId((cur) => (cur === id ? null : cur));
      }, 1500);
    }
  };

  const filtered =
    filterSector === "all" ? items : items.filter((i) => i.sector === filterSector);

  const exportCsv = () => {
    const form = document.createElement("form");
    form.method = "POST";
    form.action = "/api/admin/consults/export";
    form.style.display = "none";

    const pwInput = document.createElement("input");
    pwInput.type = "hidden";
    pwInput.name = "password";
    pwInput.value = password;
    form.appendChild(pwInput);

    const sectorInput = document.createElement("input");
    sectorInput.type = "hidden";
    sectorInput.name = "sector";
    sectorInput.value = filterSector;
    form.appendChild(sectorInput);

    document.body.appendChild(form);
    form.submit();
    document.body.removeChild(form);
  };

  if (!authed) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="w-full max-w-md rounded-3xl border border-border bg-card p-8 shadow-lg">
          <div className="flex items-center gap-2 text-primary">
            <ShieldCheck className="h-5 w-5" />
            <span className="text-sm font-extrabold">(주)제주공조 상담 CRM 관리자</span>
          </div>
          <h1 className="mt-2 text-2xl font-extrabold text-foreground">관리자 로그인</h1>
          <p className="mt-1 text-xs text-muted-foreground">
            접수 내역 조회·상태 관리 및 엑셀(CSV) 다운로드 전용 페이지입니다.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetchList(password);
            }}
            className="mt-6 space-y-4"
          >
            <div>
              <label htmlFor="admin-pw" className="block text-xs font-bold text-foreground">
                관리자 비밀번호
              </label>
              <div className="relative mt-1.5">
                <Lock className="absolute top-3.5 left-3.5 h-4 w-4 text-muted-foreground" />
                <input
                  id="admin-pw"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="비밀번호 입력"
                  className="w-full rounded-xl border border-border bg-background py-3 pr-4 pl-10 text-sm focus:border-primary focus:outline-none"
                />
              </div>
            </div>
            {error && <p className="text-xs font-bold text-red-600">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-primary py-3 text-sm font-extrabold text-white hover:opacity-95"
            >
              {loading ? "확인 중..." : "로그인"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link href="/" className="text-xs font-semibold text-muted-foreground hover:text-primary">
              ← 홈페이지로 돌아가기
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {isKakaoInApp && (
          <div className="mb-4 flex flex-col gap-2 rounded-2xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-semibold">
              카카오톡 내부 화면에서는 파일 다운로드가 차단될 수 있습니다. 엑셀 다운로드 시 외부 브라우저로 열어 주세요.
            </p>
            <button
              type="button"
              onClick={openExternalBrowser}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-extrabold text-white hover:bg-amber-700"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>크롬/외부 브라우저로 열기</span>
            </button>
          </div>
        )}
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-center">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-xs font-bold text-muted-foreground hover:text-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>홈페이지로 돌아가기</span>
            </Link>
            <h1 className="mt-1 text-2xl font-extrabold text-foreground">
              (주)제주공조 상담 접수 관리 ({filtered.length}건)
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => fetchList(password)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-white px-4 py-2.5 text-xs font-bold text-foreground hover:bg-muted"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>새로고침</span>
            </button>
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-xs font-extrabold text-white hover:opacity-95"
            >
              <Download className="h-3.5 w-3.5" />
              <span>엑셀(CSV) 다운로드</span>
            </button>
          </div>
        </div>

        {!configured && (
          <div className="mt-5 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-900">
            <strong>안내:</strong> 아직 <code>NEXT_PUBLIC_SUPABASE_URL</code> 및{" "}
            <code>SUPABASE_SERVICE_ROLE_KEY</code> 환경변수가 연결되지 않았습니다. 환경변수 연결 및{" "}
            <code>supabase/jejugongjo_schema.sql</code> 실행 후 접수 데이터가 실시간 표시됩니다.
          </div>
        )}

        {/* Filter Bar */}
        <div className="mt-5 flex flex-wrap gap-2">
          {[
            { key: "all", label: "전체" },
            { key: "residential", label: "주택용" },
            { key: "greenhouse", label: "가온하우스" },
            { key: "commercial", label: "소상공인·숙박" },
            { key: "welfare", label: "사회복지시설" },
          ].map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilterSector(f.key)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                filterSector === f.key
                  ? "bg-primary text-white"
                  : "border border-border bg-white text-foreground/80"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* List */}
        <div className="mt-5 space-y-3">
          {loading && items.length === 0 ? (
            <div className="rounded-2xl border border-border bg-card p-10 text-center text-sm font-semibold text-muted-foreground">
              상담 접수 내역을 불러오는 중입니다...
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-2xl border border-border bg-card p-10 text-center text-sm text-muted-foreground">
              아직 접수된 상담 내역이 없습니다.
            </div>
          ) : (
            filtered.map((row) => (
              <div
                key={row.id}
                className="rounded-2xl border border-border bg-card p-5 shadow-xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="space-y-1.5">
                      <div>
                        <span className="inline-block rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-extrabold text-primary">
                          {SECTOR_LABEL[row.sector] || row.sector}
                        </span>
                      </div>
                      <p className="text-base font-extrabold text-foreground">
                        {row.name}
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href={`tel:${row.phone.replace(/\D/g, "")}`}
                          className="text-sm font-bold text-accent underline"
                        >
                          {row.phone}
                        </a>
                        {row.utm_source && (
                          <span className="rounded bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                            유입: {row.utm_source}
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="mt-1.5 text-xs text-muted-foreground">
                      {new Date(row.created_at).toLocaleString("ko-KR")} · {row.region_city}{" "}
                      {row.region_detail || ""} · {row.current_heating || "미입력"}{" "}
                      {row.area_pyeong ? `· ${row.area_pyeong}평` : ""}{" "}
                      {row.crop_type ? `· 작물: ${row.crop_type}` : ""}
                    </p>
                    {row.calculator_summary && (
                      <p className="mt-1.5 text-xs font-semibold text-primary">
                        {row.calculator_summary}
                      </p>
                    )}
                    {row.note && (
                      <p className="mt-1 text-xs text-foreground/85">메모: {row.note}</p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="진행 상태 변경">
                    {STATUS_OPTIONS.map((opt) => {
                      const isCurrent = row.status === opt.value;
                      const activeColor =
                        opt.value === "new"
                          ? "border-red-600 bg-red-600 text-white"
                          : opt.value === "contacted"
                            ? "border-blue-600 bg-blue-600 text-white"
                            : opt.value === "site_visit"
                              ? "border-primary bg-primary text-white"
                              : opt.value === "contracted"
                                ? "border-emerald-600 bg-emerald-600 text-white"
                                : "border-slate-600 bg-slate-600 text-white";
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() =>
                            handleUpdate(row.id, opt.value, memoDrafts[row.id] ?? "")
                          }
                          aria-pressed={isCurrent}
                          className={`rounded-xl border px-2.5 py-1.5 text-xs font-bold transition-all ${
                            isCurrent
                              ? `${activeColor} shadow-xs`
                              : "border-border bg-background text-foreground/70 hover:bg-muted"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-3 flex gap-2 border-t border-border/70 pt-3">
                  <input
                    type="text"
                    value={memoDrafts[row.id] ?? ""}
                    onChange={(e) =>
                      setMemoDrafts((prev) => ({ ...prev, [row.id]: e.target.value }))
                    }
                    placeholder="영업/현장확인 메모를 입력하세요..."
                    className="flex-1 rounded-xl border border-border bg-background px-3 py-2 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      handleUpdate(row.id, row.status, memoDrafts[row.id] ?? "")
                    }
                    className={`inline-flex items-center gap-1 rounded-xl px-3.5 py-2 text-xs font-bold text-white transition-colors ${
                      savedId === row.id
                        ? "bg-emerald-600"
                        : "bg-foreground hover:opacity-90"
                    }`}
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>{savedId === row.id ? "저장됨 ✓" : "저장"}</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
