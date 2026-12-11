"use client";

import { useState } from "react";
import type { Company } from "@/content/careers";

type Group = { key: string; title: string; summary: string[]; items: Company[] };

// 대기업 / 스타트업을 나란히 두고, 회사 박스를 누르면 같은 카드 안에서 바로 펼쳐진다.
export default function CareerBoard({ groups }: { groups: Group[] }) {
  const [openName, setOpenName] = useState<string | null>(null);

  function toggle(name: string) {
    setOpenName((cur) => (cur === name ? null : name));
  }

  return (
    <div className="cb2">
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
