"use client";

import * as React from "react";

const marks = [
  "M12 3c3 0 3.4 3 3.4 5.6C18 8.6 21 9 21 12s-3 3.4-5.6 3.4C15.4 18 15 21 12 21s-3.4-3-3.4-5.6C6 15.400 3 15 3 12s3-3.400 5.600-3.400C8.600 6 9 3 12 3Z",
  "M12 3a9 9 0 0 1 9 9v9h-9a9 9 0 0 1 0-18Z",
  "M4 20V12a8 8 0 0 1 16 0v8h-5v-7a3 3 0 0 0-6 0v7Z",
  "M12 2.500 15 9l6.500 3L15 15l-3 6.500L9 15l-6.500-3L9 9Z",
  "M3 12a5 5 0 0 1 9-3 5 5 0 0 1 9 3 5 5 0 0 1-9 3 5 5 0 0 1-9-3Z",
];

function Mark({ n, hue, size = 38 }: { n: number; hue: number; size?: number }) {
  return (
    <span aria-hidden="true" style={{ display: "grid", placeItems: "center", flex: "none", width: size, height: size, borderRadius: "32%", background: `light-dark(hsl(${hue} 88% 92%), hsl(${hue} 44% 19%))` }}>
      <svg viewBox="0 0 24 24" width={size * 0.56} fill={`light-dark(hsl(${hue} 72% 44%), hsl(${hue} 86% 66%))`}><path d={marks[n % marks.length]} /></svg>
    </span>
  );
}

export type AgentCardProps = {
  name: string;
  job: string;
  /** Colour of the mark, 0 to 360 */
  hue: number;
  mark?: number;
  stats: [label: string, value: string][];
  on: boolean;
  onToggle: (on: boolean) => void;
};

export function AgentCard({ name, job, hue, mark = 0, stats, on, onToggle }: AgentCardProps) {
  return (
    <article className="ac" data-on={on}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <header>
        <Mark n={mark} hue={hue} size={44} />
        <div><b>{name}</b><span>{job}</span></div>
        <input type="checkbox" role="switch" aria-label={name + " is on"} checked={on} onChange={(e) => onToggle(e.target.checked)} />
      </header>
      <dl>{stats.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </article>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.ac{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#686d74,#9ca1a8);--line:light-dark(#0000000f,#ffffff14);--card:light-dark(#fff,#1b1c1e);--soft:light-dark(#f1f2f4,#2a2c2f);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;color:var(--ink);font:14px/1.45 Inter,system-ui,sans-serif;background:var(--card);border-radius:var(--kit-radius,16px);box-shadow:0 0 0 1px var(--line),0 1px 2px #0000000a,0 8px 24px -12px #0000001f;width:100%;max-width:400px;padding:18px}
.ac *{box-sizing:border-box}:where(.ac) button{padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.ac button:disabled{cursor:default}.ac :focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.ac header{display:flex;align-items:center;gap:13px}.ac header div{flex:1;min-width:0}.ac b{display:block;font-size:16px;font-weight:600}.ac header span{color:var(--mut)}
.ac input{appearance:none;flex:none;width:42px;height:24px;margin:0;border-radius:12px;background:radial-gradient(circle,#fff 8.5px,transparent 9px) -9px 50%/42px 100% no-repeat light-dark(#c6cacf,#4b4f55);cursor:pointer;transition:background .2s}.ac input:checked{background-color:#1a9a63;background-position:9px 50%}
.ac dl{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:18px 0 0;padding-top:16px;border-top:1px solid var(--line);transition:opacity .2s}.ac[data-on=false] dl{opacity:.45}
.ac dt{color:var(--mut);font-size:13px}.ac dd{margin:2px 0 0;font-size:19px;font-weight:600;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
@media (prefers-reduced-motion:reduce){.ac *{animation:none!important;transition:none!important}}
`;
