"use client";

import * as React from "react";

type Props = { label?: string; size?: number };

export function ThinkingDots({ label = "Thinking", size = 24 }: Props) {
  return (
    <span className="td" role="status">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <span className="td-grid" aria-hidden="true" style={{ width: size, height: size }}>
        {Array.from({ length: 9 }, (_, i) => <i key={i} style={{ animationDelay: ((i % 3) + Math.floor(i / 3)) * 0.13 + "s" }} />)}
      </span>
      {label}
    </span>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.td{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#686d74,#9ca1a8);--line:light-dark(#0000000f,#ffffff14);--card:light-dark(#fff,#1b1c1e);--soft:light-dark(#f1f2f4,#2a2c2f);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;color:var(--ink);font:14px/1.45 Inter,system-ui,sans-serif;display:inline-flex;align-items:center;gap:12px;font-size:16px;color:var(--mut)}
.td-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12%}
.td i{border-radius:50%;background:var(--acc);animation:td-wave 1.3s ease-in-out infinite both}
@keyframes td-wave{0%,70%,100%{opacity:.22;transform:scale(.7)}30%{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.td i{animation:none}}
`;
