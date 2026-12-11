"use client";

import { useEffect, useRef, useState } from "react";
import type { Company } from "@/content/careers";

type Group = { key: string; title: string; summary: string[]; items: Company[] };

// 대기업 / 스타트업을 나란히 두고, 회사 박스를 누르면 카드 위치는 그대로 두고 플로팅 패널이 뜬다.
export default function CareerBoard({ groups }: { groups: Group[] }) {
  const [openName, setOpenName] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  function toggle(name: string) {
    setOpenName((cur) => (cur === name ? null : name));
  }

  useEffect(() => {
    if (!openName) return;
    function onDocClick(e: MouseEvent) {
      if (rootRef.current && e.target instanceof Node && !rootRef.current.contains(e.target)) {
        setOpenName(null);
      }
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [openName]);

  return (
    <div className="cb2" ref={rootRef}>
      {groups.map((g) => (
        <section key={g.key} className="cb2__col" aria-labelledby={`cb2-${g.key}`}>
          <div className="cb2__intro">
            <h3 id={`cb2-${g.key}`} className="cb2__title">{g.title}</h3>
            {g.summary.map((t) => (
              <p key={t} className="cb2__sum">{t}</p>
            ))}
          </div>
          <div className="cb2__list">
            {g.items.map((c) => {
              const open = openName === c.name;
              return (
                <div key={c.name} className="cb2__card">
                  <button
                    type="button"
                    className="cb2__head"
                    onClick={() => toggle(c.name)}
                    aria-expanded={open}
                  >
                    <span className="cb2__head-text">
                      <span className="cb2__name">{c.name}</span>
                      <span className="cb2__role">{c.role} · {c.industry}</span>
                    </span>
                    <span className="cb2__sign" aria-hidden="true">{open ? "−" : "+"}</span>
                  </button>
                  {open && (
                    <div className="cb2__body">
                      <button
                        type="button"
                        className="disc__close"
                        aria-label="닫기"
                        onClick={() => setOpenName(null)}
                      >
                        ×
                      </button>
                      <p className="cb2__stage">{c.industry} · {c.stage}</p>
                      <ul className="cb2__lines">
                        {c.lines.map(([head, ...subs]) => (
                          <li key={head}>
                            {head}
                            {subs.length > 0 && (
                              <ul>
                                {subs.map((t) => (
                                  <li key={t}>{t}</li>
                                ))}
                              </ul>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
