"use client";

import * as React from "react";

export type RunStep = { title: string; detail?: string; state: "done" | "now" | "next" };

type Props = { steps: RunStep[]; /** Shown once every step is done */ summary?: string };

export function RunSteps({ steps, summary }: Props) {
  const finished = steps.every((s) => s.state === "done");
  const [open, setOpen] = React.useState<boolean | null>(null);
  const shown = open ?? !finished;
  const now = steps.find((s) => s.state === "now");
  return (
    <section className="rs" aria-label="Run steps">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <button type="button" aria-expanded={shown} onClick={() => setOpen(!shown)}>
        <b role="status">{finished ? summary ?? "Finished" : now?.title ?? "Starting"}</b>
        <span>{steps.filter((s) => s.state === "done").length} of {steps.length}</span>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 6.5 3.5 3.5 3.5-3.5" /></svg>
      </button>
      <div className="rs-fold" data-open={shown}>
        <ol>{steps.map((s) => <li key={s.title} data-state={s.state}><i /><p>{s.title}{s.detail && <small>{s.detail}</small>}</p></li>)}</ol>
      </div>
    </section>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.rs{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#686d74,#9ca1a8);--line:light-dark(#0000000f,#ffffff14);--card:light-dark(#fff,#1b1c1e);--soft:light-dark(#f1f2f4,#2a2c2f);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;color:var(--ink);font:14px/1.45 Inter,system-ui,sans-serif;background:var(--card);border-radius:var(--kit-radius,16px);box-shadow:0 0 0 1px var(--line),0 1px 2px #0000000a,0 8px 24px -12px #0000001f;width:100%;max-width:440px;padding:6px}
.rs *{box-sizing:border-box}:where(.rs) button{padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.rs button:disabled{cursor:default}.rs :focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.rs button{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;padding:0 12px;border-radius:11px;text-align:left}.rs button:hover{background:var(--soft)}
.rs b{flex:1;font-weight:550}.rs button span{color:var(--mut);font-size:13px}
.rs svg{width:16px;fill:none;stroke:var(--mut);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;transition:transform .2s}.rs [aria-expanded=true] svg{transform:rotate(180deg)}
.rs-fold{display:grid;grid-template-rows:0fr;visibility:hidden;transition:grid-template-rows .3s cubic-bezier(.2,.8,.2,1),visibility .3s}.rs-fold[data-open=true]{grid-template-rows:1fr;visibility:visible}
.rs ol{min-height:0;margin:0;padding:0 12px;overflow:hidden;list-style:none}
.rs li{position:relative;display:flex;gap:13px;padding:7px 0 9px}.rs li:not(:last-child)::before{content:"";position:absolute;top:24px;bottom:-9px;left:5px;width:2px;border-radius:1px;background:var(--soft)}
.rs i{flex:none;width:12px;height:12px;margin-top:4px;border-radius:50%;background:var(--card);box-shadow:inset 0 0 0 2px light-dark(#c6cacf,#4b4f55)}
.rs [data-state=done] i{background:var(--acc);box-shadow:none}.rs [data-state=now] i{box-shadow:inset 0 0 0 3.5px var(--acc),0 0 0 4px color-mix(in srgb,var(--acc) 22%,transparent)}
.rs p{margin:0;color:var(--ink)}.rs [data-state=next] p{color:var(--mut)}.rs small{display:block;color:var(--mut);font-size:13px}
@media (prefers-reduced-motion:reduce){.rs *{animation:none!important;transition:none!important}}
`;
