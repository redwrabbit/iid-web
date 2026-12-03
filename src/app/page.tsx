import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteBottomBar from "@/components/site/SiteBottomBar";
import { experience } from "@/content/services";
import { getSiteData } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "HR Problem Solver iid · 조직과 사람에 대한 의사결정을 도와줍니다",
  description: "이드(iid)의 HR 자문·컨설팅. 서비스, HR 아티클/자료, 질문/상담.",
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
              <blockquote className="home__feature-quote">
                <p>“좋은 제도보다 중요한 것은 지금 우리 조직의 문제를 해결하는 제도입니다.”</p>
                <cite>월간 인재경영 · HR EXECUTIVE 인터뷰 중</cite>
              </blockquote>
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
              <p className="home-hero__years">14년 HR 외길 · 대기업·스타트업 7곳</p>
              <Link href="/about" className="home-hero__more">이드 소개 더 보기 →</Link>
            </aside>
          </div>
        </section>

        <section className="wrap sec home__services">
          <div className="sec-head">
            <h2 className="h2 h2--xl">자문 · 컨설팅 서비스</h2>
            <p className="sec__lead">{experience.text}</p>
          </div>
          <div className="home__svc-grid">
            {hrAreas.map((a) => (
              <div key={a.name} className="home__svc">
                <h3>{a.name}</h3>
                <p>{a.desc}</p>
              </div>
            ))}
          </div>
          <Link href="/services" className="btn">서비스 자세히 보기</Link>
        </section>

        <SiteBottomBar />
      </div>
    </div>
  );
}
