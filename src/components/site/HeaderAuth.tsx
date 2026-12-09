"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import LogoutButton from "@/components/LogoutButton";

const ADMIN_EMAIL = process.env.NEXT_PUBLIC_ADMIN_EMAIL;

// 로그인 여부 확인은 브라우저에서 처리한다 — 서버 컴포넌트에서 cookies()로 확인하면
// Next.js가 홈/소개/서비스 등 공개 페이지까지 전부 매번-새로-렌더링 방식으로 만들어버려서,
// 그 부분만 분리해 공개 페이지들이 정적으로(CDN에서 바로) 나갈 수 있게 한다.
export default function HeaderAuth() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const supabase = createClient();

    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;
    // 처음 로그인한 사용자의 프로필 행을 만든다 (기존 동작 유지)
    const supabase = createClient();
    supabase
      .from("profiles")
      .select("id")
      .eq("id", user.id)
      .maybeSingle()
      .then(({ data: existing }) => {
        if (existing) return;
        const meta = user.user_metadata as { name?: string; company?: string; role?: string };
        supabase.from("profiles").insert({
          id: user.id,
          email: user.email,
          name: meta?.name || "",
          company: meta?.company || "",
          role: meta?.role || "",
        });
      });
  }, [user]);

  const isAdmin = !!user && user.email === ADMIN_EMAIL;

  return (
    <>
      {isAdmin && (
        <Link className="top__admin" href="/admin">관리자</Link>
      )}
      {user ? (
        <>
          <span className="top__email">{user.email}</span>
          <LogoutButton />
        </>
      ) : (
        <Link className="top__login" href="/login">Sign in / Login</Link>
      )}
    </>
  );
}
