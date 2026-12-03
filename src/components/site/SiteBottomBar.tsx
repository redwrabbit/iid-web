import Image from "next/image";
import Link from "next/link";

const NEXT_STEPS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "자문/컨설팅" },
  { href: "/about", label: "이드 소개" },
  { href: "/search", label: "HR 아티클/자료" },
  { href: "/ask", label: "질문/상담" },
];

// 실제 인스타그램 로고처럼: 브랜드 색 사각 배지 위에 흰 카메라 링+점.
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="1" y="1" width="22" height="22" rx="6" fill="currentColor" />
      <circle cx="12" cy="12" r="5.2" fill="none" stroke="#fff" strokeWidth="2" />
      <circle cx="18" cy="6" r="1.3" fill="#fff" />
    </svg>
  );
}

// 실제 유튜브 로고처럼: 빨간 배지 + 흰 재생 삼각형.
function YoutubeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"
        fill="currentColor"
      />
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="#fff" />
    </svg>
  );
}

// 흰 사각 배지 위에 파란 "in" 글자 — 다른 아이콘들과 비슷한 크기로 꽉 채운다.
function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="1" y="1" width="22" height="22" rx="5" fill="#ffffff" />
      <text x="12" y="17" textAnchor="middle" fontSize="15" fontWeight="700" fontFamily="Arial, Helvetica, sans-serif" letterSpacing="-0.5" fill="#007BB6">
        in
      </text>
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 6-10 7L2 6" />
    </svg>
  );
}

const CONTACT_LINKS = [
  { href: "mailto:iid.solutor@gmail.com", label: "이메일", variant: "mail", icon: <MailIcon /> },
  { href: "https://www.instagram.com/iid_hrer", label: "Instagram", variant: "instagram", icon: <InstagramIcon /> },
  { href: "https://www.youtube.com/@iid_story", label: "YouTube", variant: "youtube", icon: <YoutubeIcon /> },
  {
    href: "https://brunch.co.kr/@iid-hr",
    label: "Brunch",
    variant: "brunch",
    icon: <Image src="/brunch-logo.png" alt="" width={46} height={46} />,
  },
  { href: "https://www.linkedin.com/in/shineastkim/", label: "LinkedIn", variant: "linkedin", icon: <LinkedinIcon /> },
];

// 사이트 전체(홈, 자문/컨설팅, 이드 소개, HR 아티클/자료, 질문/상담)에서 공통으로 쓰는
// 미니멀 다크 푸터. 레퍼런스 사이트의 "맨 밑 설명 + 링크" 구성을 참고했다.
export default function SiteBottomBar() {
  return (
    <footer className="foot2">
      <div className="wrap foot2__in">
        <div className="foot2__brand">
          <p className="foot2__mark" translate="no">iid</p>
          <p className="foot2__tag">HR Problem Solver · 김동현</p>
        </div>
        <nav className="foot2__nav" aria-label="사이트 바로가기">
          {NEXT_STEPS.map((s) => (
            <Link key={s.href} href={s.href}>
              {s.label}
            </Link>
          ))}
        </nav>
        <div className="foot2__contact" aria-label="연락하기">
          {CONTACT_LINKS.map((c) => (
            <a
              key={c.href}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noopener" : undefined}
              aria-label={c.label}
              className={`foot2__contact-item foot2__contact-item--${c.variant}`}
            >
              {c.icon}
            </a>
          ))}
        </div>
      </div>
      <p className="wrap foot2__copy">© {new Date().getFullYear()} iid · 김동현. All rights reserved.</p>
    </footer>
  );
}
