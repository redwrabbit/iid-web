import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function updateSession(request: NextRequest) {
  // 세션 쿠키 자체가 없는 비로그인 방문자(대부분의 트래픽)는 Supabase 인증 서버로 왕복할
  // 필요가 없다 — SiteHeader.tsx의 같은 최적화를 미들웨어에도 적용해, 공개 페이지를 볼 때마다
  // 매번 걸리던 네트워크 왕복 지연을 없앤다.
  const hasSessionCookie = request.cookies.getAll().some((c) => c.name.includes("-auth-token"));
  if (!hasSessionCookie) {
    return NextResponse.next({ request });
  }

  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => supabaseResponse.cookies.set(name, value, options));
        },
      },
    }
  );

  // refreshes the session cookie if needed — do not remove, must run before any route logic
  await supabase.auth.getUser();

  return supabaseResponse;
}
