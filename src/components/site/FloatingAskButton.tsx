"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function FloatingAskButton() {
  const pathname = usePathname();
  if (pathname.startsWith("/ask") || pathname.startsWith("/admin") || pathname.startsWith("/login")) {
    return null;
  }

  return (
    <div className="site-root">
      <Link href="/ask" className="floating-ask" aria-label="질문/상담하기">
        F&amp;Q
      </Link>
    </div>
  );
}
