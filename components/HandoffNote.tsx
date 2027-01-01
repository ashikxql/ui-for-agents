"use client";

import * as React from "react";

export type HandoffItem = { id: string; text: string; why?: string };

type Props = { from: string; /** What is already finished */ done: string; left: HandoffItem[]; onFinish?: () => void };

export function HandoffNote({ from, done, left, onFinish }: Props) {
  const [ticked, setTicked] = React.useState<string[]>([]);
  const toggle = (id: string) => {
    const next = ticked.includes(id) ? ticked.filter((x) => x !== id) : [...ticked, id];
    setTicked(next);
    if (next.length === left.length) onFinish?.();
  };
  const open = left.length - ticked.length;
  return (
    <section className="hn" aria-label={"Handoff from " + from}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="hn-done"><span>{from} finished</span><p>{done}</p></div>
      <div className="hn-left">
        <b role="status">{open ? open + " left for you" : "Nothing left. Nice work."}</b>
        {left.map((i) => (
          <label key={i.id}>
            <input type="checkbox" checked={ticked.includes(i.id)} onChange={() => toggle(i.id)} />
            <span>{i.text}{i.why && <small>{i.why}</small>}</span>
          </label>
        ))}
      </div>
    </section>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.hn{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#686d74,#9ca1a8);--line:light-dark(#0000000f,#ffffff14);--card:light-dark(#fff,#1b1c1e);--soft:light-dark(#f1f2f4,#2a2c2f);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;color:var(--ink);font:14px/1.45 Inter,system-ui,sans-serif;background:var(--card);border-radius:var(--kit-radius,16px);box-shadow:0 0 0 1px var(--line),0 1px 2px #0000000a,0 8px 24px -12px #0000001f;width:100%;max-width:440px;overflow:hidden}
.hn *{box-sizing:border-box}:where(.hn) button{padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.hn button:disabled{cursor:default}.hn :focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.hn-done{padding:18px 20px;background:color-mix(in srgb,var(--acc) 12%,var(--card))}.hn-done span{color:color-mix(in srgb,var(--acc) 72%,var(--ink));font-size:13px;font-weight:550}.hn p{margin:4px 0 0;color:var(--ink);font-size:16px;line-height:1.45}
.hn-left{padding:16px 10px 10px}.hn b{margin:0 10px;font-weight:550}
.hn label{display:flex;gap:12px;margin-top:4px;padding:9px 10px;border-radius:11px;cursor:pointer}.hn label:hover{background:light-dark(#00000008,#ffffff0a)}
.hn input{appearance:none;flex:none;width:20px;height:20px;margin:1px 0 0;border:1.6px solid light-dark(#c3c7cc,#5a5e64);border-radius:7px;cursor:pointer}
.hn input:checked{border-color:var(--acc);background:var(--acc) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 8.3 6.8 11 12 5.4'/%3E%3C/svg%3E")}
.hn small{display:block;color:var(--mut);font-size:13px}.hn label:has(:checked) span{color:var(--mut);text-decoration:line-through}.hn label:has(:checked) small{display:none}
@media (prefers-reduced-motion:reduce){.hn *{animation:none!important;transition:none!important}}
`;
