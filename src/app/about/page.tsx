import type { Metadata } from "next";
import Image from "next/image";
import SiteFooter from "@/components/site/SiteFooter";
import CareerBoard from "@/components/site/CareerBoard";
import { companies } from "@/content/careers";

export const metadata: Metadata = {
  title: "이드 소개 · iid",
  description: "HR Problem Solver, 김동현(이드)의 소개와 이력.",
};

const groups = [
  {
    key: "enterprise",
    title: "대기업 주요 이력",
    summary: [
      "인사기획 및 글로벌 HR 업무를 주로 수행했습니다. 특히 CEO 평가/육성, 글로벌 인사제도 설계, 해외법인 HR 안정화 등 전사적 HR 의사결정 프로젝트를 담당했습니다.",
    ],
    items: companies.filter((c) => c.group === "enterprise"),
  },
  {
    key: "startup",
    title: "스타트업 주요 이력",
    summary: [
      "Series A부터 Pre-IPO까지 다양한 단계의 HR을 총괄하며 채용, 조직, 제도, 구조조정, 리더십, 육성까지 스타트업 전 주기를 경험했습니다.",
      "특히 급성장기(10배 이상 규모 확장), 조직 재편, 성과관리 체계 구축, 투자/IPO 대응 등 성장과 위기 국면을 모두 아우르는 HR 의사결정 프로젝트를 리드했습니다.",
    ],
    items: companies.filter((c) => c.group === "startup"),
  },
];

const CAREER = [
  { label: "현", name: "티오더 HR Director", cur: true },
  { label: "전", name: "휴이노 HR 리드", cur: false },
  { label: "전", name: "클래스101 HR Head", cur: false },
  { label: "전", name: "야놀자 HRBP Team Lead", cur: false },
  { label: "전", name: "토스 People Operation Manager", cur: false },
  { label: "전", name: "현대자동차그룹 기획조정실 인사실", cur: false },
  { label: "전", name: "현대모비스 글로벌HR기획팀", cur: false },
];

type NumLine = { label?: string; value: string };
type StatCard = { cat: string; lines?: NumLine[]; mid?: string[]; label?: string; sub?: string };

// 2025년 회고 정리 기준 (본인 제공 자료). 숫자가 있는 값만 크게, 나머지 글자는 작게 표기.
const BIG_STATS: StatCard[] = [
  { cat: "회사", lines: [{ value: "8개" }], sub: "대표 10명 · 산업 13개 · 투자 9회 · Seed~Pre-IPO 전 단계" },
  { cat: "조직 규모", lines: [{ value: "20~1,000명" }], sub: "HR 조직 규모는 4~28명 · 최대 6개팀" },
  { cat: "리더 경력", lines: [{ value: "7년" }], sub: "전체 14년 · 팀장~본부장 다양한 직책 수행" },
  { cat: "HR", lines: [{ label: "입사", value: "1,561명" }, { label: "퇴사", value: "1,039명" }] },
  { cat: "채용", lines: [{ label: "직군", value: "12개" }, { label: "포지션", value: "102개" }] },
  { cat: "소싱", lines: [{ label: "아웃바운드", value: "61%" }, { label: "시니어·리더급", value: "100여명" }] },
  { cat: "제도", mid: ["평가보상", "해외법인 운영", "레벨링", "핵심가치 수립", "HRIS", "AX"] },
  { cat: "HR 이슈", lines: [{ value: "34건" }], label: "리스크 대응", sub: "인력효율화 9회 · 근로감독 5회 · 노무분쟁 13회 · 기타조사 7회" },
];

// 이력서 1페이지 "핵심 역할과 차별성" 제목 5가지
const RESUME_ROLES = [
  "초기세팅 전문가",
  "급성장 전문가",
  "턴어라운드 전문가",
  "리스크관리 전문가",
  "HR Problem Solver",
];

export default function Page() {
  return (
    <div className="site-root site-page">
      {/* 프로필 + 회사별 상세 이력 */}
      <section className="ab2-hero">
        <aside className="ab2-side">
          <svg className="ab2-side__arcs" width="360" height="360" viewBox="0 0 360 360" aria-hidden="true">
            <circle cx="180" cy="180" r="170" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="180" cy="180" r="128" fill="none" stroke="currentColor" strokeWidth="1" opacity=".6" />
          </svg>
          <div className="ab2-side__inner">
            <p className="ab2-side__eyebrow">IID ·</p>
            <h1 className="ab2-side__title">About <span className="ab2-side__script">iid</span></h1>

            <div className="ab2-side__profile">
              <Image
                src="/profile.jpg"
                alt="김동현(이드)"
                width={72}
                height={72}
                className="ab2-side__photo"
              />
              <div>
                <p className="ab2-side__name">김동현 · 이드</p>
                <p className="ab2-side__role">HR Problem Solver</p>
              </div>
            </div>

            <p className="ab2-side__text">
              대기업과 스타트업을 오가며 채용부터 구조조정, M&amp;A까지 HR의 전 주기를 직접 경험했습니다. 비즈니스와 사람 사이에서 실제로 작동하는 의사결정과 실행 구조를 설계하는 것이 저의 역할입니다.
            </p>

            <div className="ab2-side__contact">
              <a href="mailto:iid.solutor@gmail.com">E-mail <span>iid.solutor@gmail.com</span></a>
              <a href="https://www.instagram.com/iid_hrer" target="_blank" rel="noopener">Instagram <span>@iid_hrer</span></a>
            </div>

            <ul className="ab2-side__stats">
              <li><strong>14년</strong><span>HR 외길 경력</span></li>
              <li><strong>7곳</strong><span>대기업·스타트업</span></li>
              <li><strong>전 주기</strong><span>채용 · 구조조정</span></li>
            </ul>

            <div className="ab2-side__edu">
              <div>
                <h2>EDUCATION</h2>
                <p>서울대 경영학과</p>
              </div>
              <div>
                <h2>외부 자문</h2>
                <p>글로벌창업사관학교</p>
              </div>
            </div>

            <h2 className="ab2-side__work-h">WORK EXPERIENCE</h2>
            <ul className="ab2-side__career">
              {CAREER.map((c) => (
                <li key={c.name}>
                  <span className={c.cur ? "ab2-side__dot ab2-side__dot--cur" : "ab2-side__dot"}>{c.label}</span>
                  <span>{c.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="ab2-main">
          <div className="ab2-main__grid">
            <div className="ab2-main__career">
              <h2 className="h2 h2--xl">회사별 상세 이력</h2>
              <p className="sec__lead">회사를 누르면 맡았던 역할과 주요 업무가 열립니다.</p>
              <CareerBoard groups={groups} />
            </div>

            <aside className="ab2-main__side">
              <div className="ab2-main__side-sticky">
                {/* 숫자로 보는 이드 */}
                <section className="ab2-stats">
                  <h2 className="h2 h2--xl">주요 키워드</h2>
                  <div className="ab2-stats__grid">
                    {BIG_STATS.map((s) => (
                      <div key={s.cat} className="ab2-stats__item">
                        <p className="ab2-stats__cat">{s.cat}</p>
                        {s.lines && s.lines.map((l) => (
                          <p key={l.value} className="ab2-stats__line">
                            {l.label && <span className="ab2-stats__num-label">{l.label}</span>}
                            <strong className="ab2-stats__num">{l.value}</strong>
                          </p>
                        ))}
                        {s.mid && <p className="ab2-stats__mid">{s.mid.join(" · ")}</p>}
                        {s.label && <span className="ab2-stats__sub-label">{s.label}</span>}
                        {s.sub && <span className="ab2-stats__sub">{s.sub}</span>}
                      </div>
                    ))}
                  </div>
                </section>

                <div>
                  <h2 className="h2 h2--xl">Resume</h2>
                  <div className="ab2-resume-row">
                    <ul className="ab2-resume__tags">
                      {RESUME_ROLES.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                    <a className="ab2-resume" href="/resume.pdf" target="_blank" rel="noopener">
                      <span className="ab2-resume__icon" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                          <path d="M6 3h8l5 5v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="1.6" />
                          <path d="M14 3v5h5" stroke="currentColor" strokeWidth="1.6" />
                          <path d="M8 13h8M8 16.5h8M8 9.5h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                        </svg>
                      </span>
                      <strong className="ab2-resume__title">
                        경력서 보기
                        <span className="ab2-resume__arrow" aria-hidden="true">↗</span>
                      </strong>
                      <span className="ab2-resume__desc">새 창에서 전체 이력을 확인하세요</span>
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
