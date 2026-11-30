import type { Metadata } from "next";
import { Noto_Serif_KR } from "next/font/google";
import localFont from "next/font/local";
import "pretendard/dist/web/variable/pretendardvariable.css";
import "./globals.css";
import "./site.css";
import SiteHeader from "@/components/site/SiteHeader";
import FloatingAskButton from "@/components/site/FloatingAskButton";
import ReviewMode from "@/components/review/ReviewMode";

const notoSerif = Noto_Serif_KR({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const wantedSans = localFont({
  variable: "--font-display",
  src: "../fonts/WantedSans-Regular.woff2",
  weight: "400",
  display: "swap",
});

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
    <html lang="ko" className={`${notoSerif.variable} ${wantedSans.variable} h-full`}>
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
