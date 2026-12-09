import Link from "next/link";
import HeaderTabs from "./HeaderTabs";
import HeaderAuth from "./HeaderAuth";

export default function SiteHeader() {
  return (
    <div className="site-root">
      <header className="top">
      <div className="wrap top__in">
        <Link className="brand" href="/" aria-label="HR Problem Solver iid 홈">
          <span className="brand__name">HR Problem Solver</span>
          <span className="brand__mark" translate="no">iid</span>
        </Link>
        <span className="top__rule" aria-hidden="true" />
        <HeaderTabs />
        <div className="top__auth">
          <Link className="top__ask" href="/ask">F&Q</Link>
          <HeaderAuth />
        </div>
      </div>
    </header>
    </div>
  );
}
