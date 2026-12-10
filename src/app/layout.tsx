import type { Metadata } from "next";
// 전체 글자 포함 Variable 폰트(2MB)를 매 페이지 전부 받는 대신, 실제 쓰인 글자만
// unicode-range로 쪼개 받는 dynamic subset 버전을 사용해 초기 로딩을 가볍게 한다.
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
// 제목용 Wanted Sans도 완전판(644KB) 대신 같은 방식으로 글자별로 쪼개진 버전을 사용한다.
import "wanted-sans/fonts/webfonts/static/split/WantedSans-Regular.css";
// "iid" 워드마크 전용 손글씨 서체. unicode-range로 쪼개져 있어 실제로는 라틴 서브셋 하나만 받는다.
import "@fontsource/caveat/700.css";
import "./globals.css";
import "./site.css";
import SiteHeader from "@/components/site/SiteHeader";
import FloatingAskButton from "@/components/site/FloatingAskButton";
import ReviewMode from "@/components/review/ReviewMode";

const siteUrl = "https://iid-web.vercel.app";
const title = "iid · HR Problem Solver";
const shareImage = { url: "/share-v2", width: 1200, height: 630, alt: "HR Problem Solver iid" };
const description = "조직과 사람에 대한 의사결정을 돕는 HR 자문·컨설팅. 서비스, HR 아티클/자료, 질문/상담.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: title,
    locale: "ko_KR",
    type: "website",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [shareImage.url],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full">
      <body className="h-full flex flex-col bg-white text-[#111111] font-sans antialiased">
        <SiteHeader />
        <main className="relative flex-1 flex flex-col min-h-0 overflow-auto">
          {children}
          <FloatingAskButton />
          <ReviewMode />
        </main>
      </body>
    </html>
  );
}
