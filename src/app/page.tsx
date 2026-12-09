import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteBottomBar from "@/components/site/SiteBottomBar";
import { getSiteData } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "HR Problem Solver iid · 조직과 사람에 대한 의사결정을 도와줍니다",
  description: "이드(iid)의 HR 자문·컨설팅. 서비스, HR 아티클/자료, 질문/상담.",
};

// 홈 화면은 한 줄 요약만 보여준다 (자세한 설명은 /services 참고)
const SVC_SUMMARY: Record<string, string> = {
  "멘토링 / 코칭": "리더의 성장을 돕는 맞춤형 멘토링과 코칭",
  "의사결정 자문 / 조언": "중요한 순간의 판단 부담을 덜어주는 구조적 대안 제시",
  "강연 / 내부 교육": "현장 문제를 다루는 맞춤형 강연과 내부 교육",
  "구조조정 컨설팅 / 운영": "갈등 없는 효율화를 위한 인력·리더십 재편 설계",
  "제도 / 프로세스 컨설팅": "현장에서 실제로 작동하는 채용·평가·보상 제도 정립",
};

export default async function Home() {
  const { hrAreas } = await getSiteData();
  return (
    <div className="site-root site-flex">
      <div className="home">
        <section className="home-hero">
          <div className="wrap home-hero__in">
            <div className="home-hero__main">
              <h1>조직과 사람에 대한<br />의사결정을 <em>도와줍니다</em></h1>
              <p className="lead">이드 컨설팅은 그 머뭇거림을 실행으로 바꾸는 파트너입니다. 대기업부터 스타트업, 채용부터 구조조정과 M&amp;A까지 조직의 전 주기에 걸친 의사결정 현장을 경험해왔습니다.</p>
              <ul className="home__quotes">
                <li>“나 없어도 잘 굴러가게 만들고 싶은데…”</li>
                <li>“지금 뭘 바꿔야 할지 모르겠다. 감이 없다.”</li>
                <li>“운영은 하고 있는데… 잘하고 있는 걸까?”</li>
                <li>“잘 뽑은 것 같은데, 왜 자꾸 떠나는 걸까?”</li>
              </ul>
              <div className="home__svc-block">
                <p className="home__svc-label">서비스 영역</p>
                <ul className="home__svc-list">
                  {hrAreas.map((a) => (
                    <li key={a.name}>
                      <b>{a.name}</b>
                      <span>{SVC_SUMMARY[a.name] ?? a.desc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <aside className="home-hero__side">
              <Image
                className="home-hero__photo"
                src="/profile.jpg"
                alt="김동현(이드)"
                width={160}
                height={160}
              />
              <p className="home-hero__name">김동현 · 이드</p>
              <p className="home-hero__role">HR Problem Solver</p>
              <p className="home-hero__years">14년 HR · 대기업·스타트업 7곳</p>
              <Link href="/about" className="home-hero__more">이드 소개 더 보기 →</Link>
            </aside>
          </div>
        </section>

        <SiteBottomBar />
      </div>
    </div>
  );
}
