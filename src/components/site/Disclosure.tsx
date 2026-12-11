"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Props = {
  summary: ReactNode;
  children: ReactNode;
  name?: string;
  className?: string;
  panelClassName?: string;
};

export default function Disclosure({ summary, children, name, className = "ob", panelClassName = "ob__body" }: Props) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      const el = ref.current;
      if (!el || !el.open) return;
      if (e.target instanceof Node && !el.contains(e.target)) {
        el.open = false;
      }
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  return (
    <details ref={ref} className={className} name={name}>
      <summary>{summary}</summary>
      <div className={panelClassName}>
        <button
          type="button"
          className="disc__close"
          aria-label="닫기"
          onClick={() => {
            if (ref.current) ref.current.open = false;
          }}
        >
          ×
        </button>
        {children}
      </div>
    </details>
  );
}
