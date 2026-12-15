/**
 * jeju-ai 공용 Supabase DB 서버 전용 REST 헬퍼
 * 브라우저에 테이블 구조를 노출하지 않고 서버 API Route에서만 호출합니다.
 */
const TABLE_NAME = "jejugongjo_consultations";

function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return { url, serviceKey };
}

export function isSupabaseConfigured() {
  const { url, serviceKey } = getSupabaseEnv();
  return Boolean(url && serviceKey);
}

export async function supabaseRest(
  path: string,
  options: RequestInit = {}
): Promise<Response> {
  const { url, serviceKey } = getSupabaseEnv();
  if (!url || !serviceKey) {
    throw new Error("Supabase environment variables are not configured.");
  }

  const base = url.replace(/\/$/, "");
  const headers = new Headers(options.headers);
  headers.set("apikey", serviceKey);
  // Legacy JWT (eyJ...)는 Bearer 헤더도 함께 전달, 신규 sb_secret_ 키는 apikey 헤더로 인증
  if (serviceKey.startsWith("eyJ")) {
    headers.set("Authorization", `Bearer ${serviceKey}`);
  }
  if (!headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  return fetch(`${base}/rest/v1/${TABLE_NAME}${path}`, {
    ...options,
    headers,
    cache: "no-store",
  });
}
