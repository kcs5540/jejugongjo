"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  FileText,
  Lock,
  Pencil,
  RefreshCw,
  Save,
  Send,
  ShieldCheck,
  Trash2,
  UserCheck,
  Zap,
} from "lucide-react";

interface ConsultLogItem {
  id: string;
  created_at: string;
  author: string;
  type: "log" | "system";
  content: string;
}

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
  assigned_to?: string | null;
  estimated_amount?: string | null;
  follow_up_date?: string | null;
  consultation_logs?: ConsultLogItem[] | null;
}

const ASSIGNEE_OPTIONS = [
  "미배정",
  "변재원 대표",
  "본사 상담팀",
  "현장 실사팀",
  "김철수(마케팅)",
];

const QUICK_LOG_TEMPLATES = [
  "부재중 · 문자남김",
  "통화완료 · 지원안내",
  "현장 실사예약 잡음",
  "견적·서류 안내발송",
  "보조금 접수완료",
  "계약 · 시공확정",
];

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
  const [estimateDrafts, setEstimateDrafts] = useState<Record<string, string>>({});
  const [dateDrafts, setDateDrafts] = useState<Record<string, string>>({});
  const [logDrafts, setLogDrafts] = useState<Record<string, string>>({});
  const [openCrm, setOpenCrm] = useState<Record<string, boolean>>({});
  const [editingLog, setEditingLog] = useState<{
    rowId: string;
    logId: string;
    text: string;
  } | null>(null);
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
      const estDrafts: Record<string, string> = {};
      const dtDrafts: Record<string, string> = {};
      rows.forEach((r) => {
        drafts[r.id] = r.admin_memo || "";
        estDrafts[r.id] = r.estimated_amount || "";
        dtDrafts[r.id] = r.follow_up_date || "";
      });
      setMemoDrafts(drafts);
      setEstimateDrafts(estDrafts);
      setDateDrafts(dtDrafts);
    } catch {
      setError("서버 연결에 실패했습니다.");
    } finally {
      setLoading(false);
    }
  };

  const patchConsult = async (id: string, patchPayload: Record<string, unknown>) => {
    const res = await fetch("/api/admin/consults", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-password": password,
      },
      body: JSON.stringify({ id, ...patchPayload }),
    });
    if (res.ok) {
      const data = await res.json();
      setItems((prev) =>
        prev.map((row) =>
          row.id === id ? { ...row, ...(data.item || patchPayload) } : row
        )
      );
      setSavedId(id);
      setTimeout(() => {
        setSavedId((cur) => (cur === id ? null : cur));
      }, 1500);
      return true;
    }
    const errText = await res.text();
    console.error("CRM update failed:", errText);
    alert("저장 중 오류가 발생했습니다. Supabase에 담당자/상담일지 컬럼 SQL이 반영되었는지 확인해 주세요.");
    return false;
  };

  const handleUpdate = async (id: string, status: ConsultRow["status"], adminMemo: string) => {
    const row = items.find((r) => r.id === id);
    if (row && row.status !== status) {
      const prevLabel = STATUS_OPTIONS.find((s) => s.value === row.status)?.label || row.status;
      const nextLabel = STATUS_OPTIONS.find((s) => s.value === status)?.label || status;
      const newLog: ConsultLogItem = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        created_at: new Date().toISOString(),
        author: row.assigned_to || "본사 관리자",
        type: "system",
        content: `진행 상태 변경: ${prevLabel} → ${nextLabel}`,
      };
      const nextLogs = [newLog, ...(row.consultation_logs || [])];
      await patchConsult(id, { status, admin_memo: adminMemo, consultation_logs: nextLogs });
      return;
    }
    await patchConsult(id, { status, admin_memo: adminMemo });
  };

  const handleAddLog = async (
    row: ConsultRow,
    content: string,
    type: "log" | "system" = "log",
    extraPatch: Record<string, unknown> = {}
  ) => {
    const trimmed = content.trim();
    if (!trimmed) return;
    const newLog: ConsultLogItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      created_at: new Date().toISOString(),
      author: row.assigned_to || "본사 관리자",
      type,
      content: trimmed,
    };
    const nextLogs = [newLog, ...(row.consultation_logs || [])];
    const ok = await patchConsult(row.id, {
      ...extraPatch,
      consultation_logs: nextLogs,
    });
    if (ok && type === "log") {
      setLogDrafts((prev) => ({ ...prev, [row.id]: "" }));
    }
  };

  const handleSaveEditedLog = async (row: ConsultRow, logId: string, nextText: string) => {
    const trimmed = nextText.trim();
    if (!trimmed) return;
    const nextLogs = (row.consultation_logs || []).map((l) =>
      l.id === logId ? { ...l, content: trimmed } : l
    );
    const ok = await patchConsult(row.id, { consultation_logs: nextLogs });
    if (ok) {
      setEditingLog(null);
    }
  };

  const handleDeleteLog = async (row: ConsultRow, logId: string) => {
    if (!confirm("이 상담 기록을 삭제하시겠습니까?")) return;
    const nextLogs = (row.consultation_logs || []).filter((l) => l.id !== logId);
    await patchConsult(row.id, { consultation_logs: nextLogs });
  };

  const handleDeleteConsult = async (row: ConsultRow) => {
    if (!confirm(`'${row.name}' 상담 접수 내역을 완전히 삭제하시겠습니까?`)) return;
    const res = await fetch(`/api/admin/consults?id=${encodeURIComponent(row.id)}`, {
      method: "DELETE",
      headers: { "x-admin-password": password },
    });
    if (res.ok) {
      setItems((prev) => prev.filter((item) => item.id !== row.id));
    } else {
      alert("삭제 중 오류가 발생했습니다.");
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

                {/* Collapsible CRM Panel (Distinct Header + 3 Separated Zones) */}
                <div className="mt-3 overflow-hidden rounded-2xl border border-primary/20 bg-background/70">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenCrm((prev) => ({ ...prev, [row.id]: !prev[row.id] }))
                    }
                    className={`flex w-full items-center justify-between px-4 py-3 text-left text-xs font-extrabold transition-colors ${
                      openCrm[row.id]
                        ? "border-b border-primary/15 bg-primary text-white"
                        : "bg-primary/8 text-foreground hover:bg-primary/12"
                    }`}
                  >
                    <span className="flex flex-wrap items-center gap-2">
                      <FileText
                        className={`h-3.5 w-3.5 ${openCrm[row.id] ? "text-amber-300" : "text-primary"}`}
                        aria-hidden="true"
                      />
                      <span>담당 · 일정 · 상담 일지</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                          openCrm[row.id]
                            ? "bg-amber-300 text-slate-900"
                            : "bg-amber-200/80 text-amber-950"
                        }`}
                      >
                        {(row.consultation_logs || []).length}건
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          openCrm[row.id]
                            ? "bg-white/15 text-white"
                            : "bg-white text-primary"
                        }`}
                      >
                        {row.assigned_to || "미배정"}
                      </span>
                      {row.follow_up_date && (
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            openCrm[row.id]
                              ? "bg-emerald-400/25 text-emerald-100"
                              : "bg-emerald-100 text-emerald-900"
                          }`}
                        >
                          실사 {row.follow_up_date}
                        </span>
                      )}
                    </span>
                    {openCrm[row.id] ? (
                      <ChevronUp className="h-4 w-4 text-white/90" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-muted-foreground" />
                    )}
                  </button>

                  {openCrm[row.id] && (
                    <div className="space-y-3 p-3 sm:p-4">
                      {/* Zone 1: Assignee + Estimate + Follow-up Date */}
                      <div className="rounded-xl border border-border bg-white p-3">
                        <p className="mb-2 text-[11px] font-extrabold text-primary">
                          1. 담당자 · 견적 · 실사일정
                        </p>
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-12 sm:items-center">
                          <div className="col-span-2 sm:col-span-4">
                            <label htmlFor={`assign-${row.id}`} className="sr-only">
                              담당자 지정
                            </label>
                            <div className="relative flex items-center">
                              <UserCheck className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-primary" aria-hidden="true" />
                              <select
                                id={`assign-${row.id}`}
                                value={row.assigned_to || "미배정"}
                                onChange={(e) => {
                                  const nextAssignee = e.target.value;
                                  const prevAssignee = row.assigned_to || "미배정";
                                  if (nextAssignee !== prevAssignee) {
                                    void handleAddLog(
                                      row,
                                      `담당자 배정: ${prevAssignee} → ${nextAssignee}`,
                                      "system",
                                      { assigned_to: nextAssignee === "미배정" ? null : nextAssignee }
                                    );
                                  }
                                }}
                                className="w-full rounded-xl border border-border bg-background/60 py-2 pr-2 pl-8 text-xs font-bold"
                              >
                                {ASSIGNEE_OPTIONS.map((name) => (
                                  <option key={name} value={name}>
                                    담당: {name}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>

                          <div className="col-span-1 sm:col-span-3">
                            <input
                              type="text"
                              value={estimateDrafts[row.id] ?? ""}
                              onChange={(e) =>
                                setEstimateDrafts((prev) => ({
                                  ...prev,
                                  [row.id]: e.target.value,
                                }))
                              }
                              placeholder="견적 (예: 420만)"
                              className="w-full rounded-xl border border-border bg-background/60 px-3 py-2 text-xs"
                            />
                          </div>

                          <div className="col-span-1 sm:col-span-3">
                            <input
                              type="date"
                              value={dateDrafts[row.id] ?? ""}
                              onChange={(e) =>
                                setDateDrafts((prev) => ({
                                  ...prev,
                                  [row.id]: e.target.value,
                                }))
                              }
                              aria-label="실사 또는 재연락 예정일"
                              className="w-full rounded-xl border border-border bg-background/60 px-2.5 py-2 text-xs"
                            />
                          </div>

                          <div className="col-span-2 sm:col-span-2">
                            <button
                              type="button"
                              onClick={() => {
                                const est = (estimateDrafts[row.id] ?? "").trim();
                                const dt = (dateDrafts[row.id] ?? "").trim();
                                void handleAddLog(
                                  row,
                                  `견적·일정 저장 (${est || "미입력"} / ${dt || "미정"})`,
                                  "system",
                                  {
                                    estimated_amount: est || null,
                                    follow_up_date: dt || null,
                                  }
                                );
                              }}
                              className={`inline-flex w-full items-center justify-center gap-1 rounded-xl px-3 py-2 text-xs font-bold text-white transition-colors ${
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
                      </div>

                      {/* Zone 2: Direct Log Input (Top) + Quick Auto-Entry Examples (Bottom) */}
                      <div className="space-y-2.5 rounded-xl border border-amber-200 bg-amber-50/60 p-3">
                        <p className="inline-flex items-center gap-1 text-[11px] font-extrabold text-amber-900">
                          <Zap className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                          <span>2. 상담 · 메모 기록</span>
                        </p>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={logDrafts[row.id] ?? ""}
                            onChange={(e) =>
                              setLogDrafts((prev) => ({
                                ...prev,
                                [row.id]: e.target.value,
                              }))
                            }
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                void handleAddLog(row, logDrafts[row.id] ?? "", "log");
                              }
                            }}
                            placeholder="상담·메모 내용 한 줄 입력 (누구·언제 자동 기록)"
                            className="flex-1 rounded-xl border border-border bg-white px-3 py-2 text-xs"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              void handleAddLog(row, logDrafts[row.id] ?? "", "log")
                            }
                            className="inline-flex items-center gap-1 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-extrabold text-white hover:bg-amber-700"
                          >
                            <Send className="h-3.5 w-3.5" />
                            <span>기록</span>
                          </button>
                        </div>
                        <div className="space-y-1.5 pt-0.5">
                          <p className="text-[11px] font-bold text-amber-900/80">
                            자동입력 예시 <span className="font-medium text-muted-foreground">(누르면 입력창에 들어가고, [기록]을 누르면 저장됩니다)</span>
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {QUICK_LOG_TEMPLATES.map((tpl) => (
                              <button
                                key={tpl}
                                type="button"
                                onClick={() =>
                                  setLogDrafts((prev) => ({ ...prev, [row.id]: tpl }))
                                }
                                className="rounded-lg border border-amber-200/80 bg-white px-2.5 py-1.5 text-[11px] font-bold text-foreground/85 hover:border-amber-500 hover:text-amber-900"
                              >
                                + {tpl}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Zone 3: Timeline */}
                      {(row.consultation_logs || []).length > 0 && (
                        <div className="rounded-xl border border-border bg-white p-3">
                          <p className="mb-2 text-[11px] font-extrabold text-foreground/80">
                            3. 상담 · 변경 이력 ({(row.consultation_logs || []).length}건)
                          </p>
                          <div className="max-h-52 space-y-1.5 overflow-y-auto pr-1">
                            {(row.consultation_logs || []).map((log) => (
                              <div
                                key={log.id}
                                className={`rounded-xl border px-3 py-2 text-xs ${
                                  log.type === "system"
                                    ? "border-sky-200 bg-sky-50/70"
                                    : "border-border/80 bg-background/40"
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2 text-[11px]">
                                  <span className="flex items-center gap-1.5 font-bold text-foreground">
                                    <span>{log.author}</span>
                                    <span
                                      className={`rounded px-1.5 py-0.5 text-[10px] font-extrabold ${
                                        log.type === "system"
                                          ? "bg-sky-200/70 text-sky-900"
                                          : "bg-amber-100 text-amber-900"
                                      }`}
                                    >
                                      {log.type === "system" ? "시스템" : "상담"}
                                    </span>
                                  </span>
                                  <span className="flex items-center gap-2">
                                    <span className="text-[10px] text-muted-foreground">
                                      {new Date(log.created_at).toLocaleString("ko-KR")}
                                    </span>
                                    {log.type === "log" && (
                                      <span className="inline-flex items-center gap-1">
                                        <button
                                          type="button"
                                          onClick={() =>
                                            setEditingLog({
                                              rowId: row.id,
                                              logId: log.id,
                                              text: log.content,
                                            })
                                          }
                                          title="상담 기록 수정"
                                          className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                                        >
                                          <Pencil className="h-3 w-3" />
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => void handleDeleteLog(row, log.id)}
                                          title="상담 기록 삭제"
                                          className="rounded p-1 text-muted-foreground hover:bg-red-50 hover:text-red-600"
                                        >
                                          <Trash2 className="h-3 w-3" />
                                        </button>
                                      </span>
                                    )}
                                  </span>
                                </div>
                                {editingLog?.rowId === row.id && editingLog?.logId === log.id ? (
                                  <div className="mt-1.5 flex gap-1.5">
                                    <input
                                      type="text"
                                      value={editingLog.text}
                                      onChange={(e) =>
                                        setEditingLog((prev) =>
                                          prev ? { ...prev, text: e.target.value } : null
                                        )
                                      }
                                      className="flex-1 rounded-lg border border-border bg-white px-2.5 py-1 text-xs"
                                    />
                                    <button
                                      type="button"
                                      onClick={() =>
                                        void handleSaveEditedLog(row, log.id, editingLog.text)
                                      }
                                      className="rounded-lg bg-primary px-2.5 py-1 text-[11px] font-bold text-white"
                                    >
                                      저장
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setEditingLog(null)}
                                      className="rounded-lg border border-border bg-white px-2.5 py-1 text-[11px] font-semibold text-muted-foreground"
                                    >
                                      취소
                                    </button>
                                  </div>
                                ) : (
                                  <p className="mt-1 text-xs text-foreground/90">
                                    {log.content}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      <div className="flex justify-end pt-1">
                        <button
                          type="button"
                          onClick={() => void handleDeleteConsult(row)}
                          className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold text-red-600/80 hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>이 상담 내역 삭제</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
