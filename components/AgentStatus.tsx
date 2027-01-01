"use client";

import * as React from "react";

export type AgentState = "queued" | "working" | "waiting" | "done" | "failed";

type Props = { name: string; state: AgentState; note?: string; /** Seconds */ elapsed?: number };

const words: Record<AgentState, string> = { queued: "Queued", working: "Working", waiting: "Needs you", done: "Done", failed: "Failed" };
const marks: Record<AgentState, string> = { queued: "", working: "", waiting: "M8 4.8v3.8M8 11.1v.1", done: "M5 8.2 7.2 10.4 11 6", failed: "m5.8 5.8 4.4 4.4m0-4.4-4.4 4.4" };
const clock = (s: number) => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");

export function AgentStatus({ name, state, note, elapsed }: Props) {
  return (
    <div className="as" data-state={state}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" /><path d={marks[state]} /></svg>
      <p><b>{name}</b>{note && <span>{note}</span>}</p>
      <em>{words[state]}{elapsed !== undefined && <i>{clock(elapsed)}</i>}</em>
    </div>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.as{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#686d74,#9ca1a8);--line:light-dark(#0000000f,#ffffff14);--card:light-dark(#fff,#1b1c1e);--soft:light-dark(#f1f2f4,#2a2c2f);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;color:var(--ink);font:14px/1.45 Inter,system-ui,sans-serif;background:var(--card);border-radius:var(--kit-radius,16px);box-shadow:0 0 0 1px var(--line),0 1px 2px #0000000a,0 8px 24px -12px #0000001f;display:flex;align-items:center;gap:12px;width:100%;max-width:420px;padding:11px 16px 11px 14px;--c:#8b9097}
.as *{box-sizing:border-box}
.as[data-state=working]{--c:var(--acc)}.as[data-state=waiting]{--c:#ee8a1d}.as[data-state=done]{--c:#1a9a63}.as[data-state=failed]{--c:#df4f43}
.as svg{flex:none;width:20px;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.as circle{stroke:var(--c);transition:fill .2s}.as path{stroke:#fff}
.as:is([data-state=waiting],[data-state=done],[data-state=failed]) circle{fill:var(--c)}
.as[data-state=queued] circle{stroke-dasharray:2.4 3}
.as[data-state=working] circle{stroke-dasharray:30 14;animation:as-spin 1s linear infinite;transform-origin:center}
.as p{flex:1;color:var(--ink);min-width:0;margin:0}.as b{font-weight:550}
.as span{display:block;overflow:hidden;color:var(--mut);font-size:13px;text-overflow:ellipsis;white-space:nowrap}
.as em{font-style:normal;font-size:13px;text-align:right;white-space:nowrap}
.as i{display:block;color:var(--mut);font-style:normal;font-variant-numeric:tabular-nums}
@keyframes as-spin{to{transform:rotate(1turn)}}
@media (prefers-reduced-motion:reduce){.as *{animation:none!important;transition:none!important}}
`;
