-- (주)제주공조 전용 상담 CRM 테이블 (jeju-ai 공용 Supabase DB 내 접두사 격리)
-- Supabase SQL Editor에서 1회 실행해 주세요.

create table if not exists public.jejugongjo_consultations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  -- 고객 기본 정보
  name text not null,
  phone text not null,
  region_city text not null,              -- 제주시 / 서귀포시
  region_detail text,                     -- 읍·면·동 또는 상세 주소

  -- 4대 카테고리 및 문의 유형 (내년 종합 홈페이지 품목 확장 대비)
  sector text not null check (sector in ('residential', 'greenhouse', 'commercial', 'welfare')),
  inquiry_type text not null default '지원사업 상담',

  -- 현장 조건 (주택용 & 가온하우스 공통/특화)
  current_heating text,                   -- 등유보일러 / 등유열풍기 / LPG / 심야전기 / 화목 / 전기히터 등
  area_pyeong integer,                    -- 면적(평)
  crop_type text,                         -- 재배 작물 (가온하우스용)
  calculator_summary text,                -- 30초 시뮬레이터 결과 자동 첨부

  -- 고객 메모 및 UTM 유입 추적 (유튜브·인스타·네이버클립·블로그·플레이스)
  note text,
  utm_source text,
  utm_medium text,
  utm_campaign text,

  -- 영업 관리(CRM) 상태
  status text not null default 'new' check (status in ('new', 'contacted', 'site_visit', 'contracted', 'closed')),
  admin_memo text,
  assigned_to text,
  estimated_amount text,
  follow_up_date date,
  consultation_logs jsonb not null default '[]'::jsonb
);

-- 기존 테이블 업그레이드용 (이미 테이블이 생성된 경우 아래 4줄만 실행)
alter table public.jejugongjo_consultations add column if not exists assigned_to text;
alter table public.jejugongjo_consultations add column if not exists estimated_amount text;
alter table public.jejugongjo_consultations add column if not exists follow_up_date date;
alter table public.jejugongjo_consultations add column if not exists consultation_logs jsonb not null default '[]'::jsonb;

create index if not exists idx_jejugongjo_consultations_created_at
  on public.jejugongjo_consultations (created_at desc);

create index if not exists idx_jejugongjo_consultations_status
  on public.jejugongjo_consultations (status);

-- 공용 DB(jeju-ai) 보안을 위해 RLS 활성화 후 anon 직접 접근 차단 (서버 SERVICE_ROLE_KEY 전용)
alter table public.jejugongjo_consultations enable row level security;
