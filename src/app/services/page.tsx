import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/site/SiteFooter";
import { approach, concerns, cycle, experience } from "@/content/services";
import { getSiteData } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "자문/컨설팅 · iid",
  description: "이드 컨설팅이 함께하는 조직, 자문·컨설팅 서비스와 플랜, 이드 컨설팅의 차별성.",
};

function SecHead({ title, lead }: { title: string; lead: string }) {
  return (
    <div className="sec-head">
      <h2 className="h2 h2--xl">{title}</h2>
      <p className="sec__lead">{lead}</p>
    </div>
  );
}

function CtaStrip({ text }: { text: string }) {
  return (
    <div className="cta-strip">
      <p>{text}</p>
      <Link href="/ask" className="btn">무료 상담 신청</Link>
    </div>
  );
}

const REFERENCES = [
  { industry: "물류", items: ["리더십 정기 멘토링", "평가보상 · 조직운영 가이드"] },
  { industry: "커머스", items: ["채용 컨설팅 및 인재 추천", "규정 · 체계 수립"] },
  { industry: "F&B", items: ["평가보상제도 수립", "리더십 · 조직문화 가이드"] },
  { industry: "병원", items: ["평가보상제도 수립", "근로감독 및 이슈 해결 지원"] },
];
const REFERENCE_EXT = ["메디컬 플랫폼", "광고", "가구", "물류", "콘텐츠 플랫폼", "AI", "항공", "금융(PE/VC)", "대학"];

const FAQ = [
  {
    q: "비용은 어떻게 산정되나요?",
    a: "조직 규모와 상황에 따라 맞춤으로 산정합니다. 정확한 견적은 상담 후 안내해드리며, 표에 나온 플랜들은 모두 별도 문의 기준입니다.",
  },
  {
    q: "어떤 규모의 조직에 적합한가요?",
    a: "스타트업부터 대기업까지 조직 성장 단계에 맞춰 플랜을 조정합니다. 가볍게 시작하는 Entry부터 전담 인력처럼 상주하는 Fractional CHRO까지 폭넓게 대응합니다.",
  },
  {
    q: "진행 기간은 얼마나 걸리나요?",
    a: "기본 플랜은 3개월 단위로 진행하며, 필요에 따라 연장하거나 Fractional CHRO 형태로 전환할 수 있습니다.",
  },
  {
    q: "꼭 대면으로 진행해야 하나요?",
    a: "Entry 플랜은 비대면(메신저·메일)만으로도 진행 가능합니다. Basic 이상 플랜은 월 1회 이상의 대면 미팅을 포함합니다.",
  },
];

export default async function Page() {
  const { plans, hrAreas, extAreas } = await getSiteData();
  const mainPlans = plans.filter((p) => p.size !== "half");
  const addons = plans.filter((p) => p.size === "half");
  return (
    <div className="site-root site-page svc-page">
      <div className="panel">
        <div className="wrap page-head">
          <h1 className="h1-sm">Service</h1>
          <p className="lead lead--wide">조직의 규모 · 상황 · 니즈에 맞춰 HR 자문과 컨설팅을 설계합니다. 궁금한 부분을 열어 보세요.</p>
          <nav className="anav" aria-label="이 페이지의 내용">
            <a href="#orgs">함께하는 조직</a>
            <a href="#services">서비스 · 플랜</a>
            <a href="#faq">F&amp;Q</a>
            <a href="#approach">차별성</a>
            <a href="#references">레퍼런스</a>
          </nav>
        </div>

        {/* 1. 함께하는 조직 */}
        <section id="orgs" className="wrap sec">
          <SecHead
            title="이드 컨설팅이 함께하는 조직"
            lead="조직 성장과 변화 과정에서 자주 마주치는 여섯 가지 상황입니다. 해당하는 상황을 열어 보세요."
          />
          <div className="ob-grid">
            {concerns.map((c) => (
              <details key={c.title} className="ob" name="orgs">
                <summary>{c.title}</summary>
                <div className="ob__body">
                  <p className="ob__label">이런 신호가 나타납니다</p>
                  {c.items.map(([head, body]) => (
                    <div key={head} className="ob__item">
                      <h3>{head}</h3>
                      <p>{body}</p>
                    </div>
                  ))}
                </div>
              </details>
            ))}
          </div>
          <CtaStrip text="우리 조직은 어떤 상황에 가까운지 고민되신다면, 바로 이야기 나눠보세요." />
        </section>

        {/* 2. 서비스 + 플랜 */}
        <section id="services" className="wrap sec">
          <SecHead
            title="자문 · 컨설팅 서비스"
            lead="위 상황을 풀기 위해, 이드 컨설팅은 다음과 같은 서비스와 플랜을 제공합니다."
          />

          <div className="exp">
            <p className="exp__label">경험과 전문 영역</p>
            <p className="exp__text">{experience.text}</p>
            <ul className="exp__chips">
              {experience.areas.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>

          <h3 className="sub">서비스 영역</h3>
          <div className="svc-grid">
            {hrAreas.map((a) => (
              <article key={a.name} className="sc">
                <p className="sc__meta">{a.meta}</p>
                <h4>{a.name}</h4>
                <p>{a.desc}</p>
              </article>
            ))}
            <article className="sc sc--ext">
              <p className="sc__meta">개별 논의</p>
              <h4>기타 · 확장</h4>
              <ul>
                {extAreas.map((a) => (
                  <li key={a.name}>
                    <b>{a.name}</b>
                    <span>{a.desc}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <h3 className="sub">서비스 플랜 (예시)</h3>
          <p className="sub__lead">
            조직의 규모 · 상황 · 니즈에 따라 맞춤형 패키지를 제공합니다. 모든 플랜은 기본 프레임워크를 기반으로 하되, 기업 상황에 맞게 조정됩니다. 제도 수립 등은 별도로 진행하며, 비용은 모두 별도 문의입니다.
          </p>
          <table className="ptable">
            <caption className="sr">서비스 플랜</caption>
            <thead>
              <tr>
                <th scope="col">플랜</th>
                <th scope="col">구성</th>
                <th scope="col">기간</th>
                <th scope="col">비용</th>
              </tr>
            </thead>
            <tbody>
              {mainPlans.map((p) => (
                <tr key={p.name} className={p.dark ? "is-key" : undefined}>
                  <th scope="row">
                    <span className="ptable__chip">{p.name}</span>
                    {p.sub && <small>{p.sub}</small>}
                  </th>
                  <td><span className="ptable__chip">{p.body}</span></td>
                  <td>{p.period}</td>
                  <td className="ptable__price">별도 문의</td>
                </tr>
              ))}
            </tbody>
          </table>
          <table className="ptable ptable--add">
            <caption className="ptable__cap">추가 서비스</caption>
            <tbody>
              {addons.map((p) => (
                <tr key={p.name}>
                  <th scope="row"><span className="ptable__chip ptable__chip--sm">{p.name}</span></th>
                  <td><span className="ptable__chip ptable__chip--sm">{p.body}</span></td>
                  <td>{p.period || "—"}</td>
                  <td className="ptable__price">별도 문의</td>
                </tr>
              ))}
            </tbody>
          </table>
          <CtaStrip text="어떤 플랜이 맞을지 잘 모르겠다면, 상담하면서 같이 찾아봐요." />
        </section>

        {/* FAQ */}
        <section id="faq" className="wrap sec">
          <SecHead title="F&amp;Q" lead="상담 전에 많이 궁금해하시는 내용을 먼저 정리했습니다." />
          <div className="faq">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* 3. 차별성 */}
        <section id="approach" className="wrap sec">
          <SecHead
            title="차별성"
            lead="이드 컨설팅은 정답을 제시하지 않습니다. 각 조직의 맥락에 맞는 방식으로, 현장에서 실제로 작동하는 구조를 설계합니다. 설득보다 구조 설계를 중시하며, 완벽함보다 실행 가능성을 우선합니다."
          />
          <h3 className="sub">프로젝트는 이렇게 진행됩니다</h3>
          <ol className="proc">
            {cycle.map((c, i) => (
              <li key={c}>
                <span className="proc__n" aria-hidden="true">{i + 1}</span>
                <b>{c}</b>
              </li>
            ))}
          </ol>
          <h3 className="sub">네 가지 원칙</h3>
          <div className="grp-grid">
            {approach.map((g) => (
              <div key={g.name} className="grp">
                <h4>{g.name}</h4>
                <p className="grp__tag">{g.tagline}</p>
                {g.items.map((it) => (
                  <details key={it.title} className="ob ob--in" name={`grp-${g.name}`}>
                    <summary>{it.title}</summary>
                    <div className="ob__body">
                      <p>{it.body}</p>
                    </div>
                  </details>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* 업종별 레퍼런스 */}
        <section id="references" className="wrap sec">
          <SecHead
            title="업종별 자문 · 컨설팅 레퍼런스"
            lead="다양한 업종에서 쌓아온 자문 · 컨설팅 경험입니다."
          />
          <div className="svc-grid">
            {REFERENCES.map((r) => (
              <article key={r.industry} className="sc">
                <p className="sc__meta">레퍼런스</p>
                <h4>{r.industry}</h4>
                <p>{r.items.join(" · ")}</p>
              </article>
            ))}
            <article className="sc sc--ext">
              <p className="sc__meta">비정기</p>
              <h4>기타 업종</h4>
              <ul>
                <li>
                  <b>비정기 프로젝트</b>
                  <span>{REFERENCE_EXT.join(" · ")}</span>
                </li>
              </ul>
            </article>
          </div>
        </section>

        <div className="wrap bento-foot">
          <p>상담 · 미팅 · 강연 문의는 <Link href="/ask">질문/상담</Link>에서 남겨주세요.</p>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
