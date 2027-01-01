"use client";

import * as React from "react";

export type PhoneRunStep = { text: string; minutes: number };

type Props = {
  title: string;
  steps: PhoneRunStep[];
  /** How many steps are finished */
  done: number;
  paused: boolean;
  onPause: (paused: boolean) => void;
  onSteer: (note: string) => void;
};

export function PhoneRun({ title, steps, done, paused, onPause, onSteer }: Props) {
  const [note, setNote] = React.useState("");
  const left = steps.slice(done).reduce((s, x) => s + x.minutes, 0);
  const over = done >= steps.length;
  return (
    <section className="pr" aria-label={title}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <h1>{title}</h1>
      <p className="pr-time" role="status"><strong>{over ? "Done" : left}</strong>{!over && <span>{paused ? "min left, paused" : "min left"}</span>}</p>
      <div className="pr-bar" aria-hidden="true" data-off={paused}>{steps.map((s, i) => <i key={s.text} data-state={i < done ? "done" : i === done ? "now" : "next"} style={{ flexGrow: s.minutes }} />)}</div>
      <ol>{steps.map((s, i) => <li key={s.text} data-state={i < done ? "done" : i === done ? "now" : "next"}><i /><span>{s.text}</span><em>{i < done ? "Done" : s.minutes + " min"}</em></li>)}</ol>
      {!over && (
        <footer>
          <form onSubmit={(e) => { e.preventDefault(); if (note.trim()) { onSteer(note.trim()); setNote(""); } }}><input value={note} aria-label="Change direction" placeholder="Change direction" onChange={(e) => setNote(e.target.value)} /></form>
          <button type="button" aria-label={paused ? "Carry on" : "Pause"} onClick={() => onPause(!paused)}><svg viewBox="0 0 20 20"><path d={paused ? "M6.500 4v12l10-6Z" : "M5 4h3.500v12H5zM11.500 4H15v12h-3.500z"} /></svg></button>
        </footer>
      )}
    </section>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.pr{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#6c7178,#979ca4);--line:light-dark(#0000000d,#ffffff12);--soft:light-dark(#f4f5f6,#1f2123);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;height:100%;min-height:600px;background:light-dark(#fff,#111213);color:var(--ink);font:15px/1.4 Inter,system-ui,sans-serif;display:flex;flex-direction:column;padding:58px 18px 34px}
.pr *{box-sizing:border-box}:where(.pr) button{padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.pr button:disabled{cursor:default}.pr :focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.pr h1{display:flex;align-items:center;min-height:40px;margin:0;font-size:17px;line-height:1.25;font-weight:600;letter-spacing:-.015em}
.pr-time{display:flex;align-items:baseline;gap:7px;margin:14px 0 16px;color:var(--mut)}.pr strong{color:var(--ink);font-size:44px;line-height:1;font-weight:600;letter-spacing:-.045em;font-variant-numeric:tabular-nums}
.pr-bar{display:flex;gap:4px;margin-bottom:22px}.pr-bar i{position:relative;height:6px;border-radius:3px;background:light-dark(#e9ebed,#2a2c2f);overflow:hidden}.pr-bar i::before{content:"";position:absolute;inset:0;border-radius:3px;background:var(--acc);translate:-101% 0;transition:translate .6s cubic-bezier(.2,.8,.2,1),background .2s}.pr-bar [data-state=done]::before{translate:0 0}.pr-bar [data-state=now]::before{translate:-50% 0}.pr-bar[data-off=true] i::before{background:#ee8a1d}
.pr ol{margin:0;padding:0;list-style:none}.pr li{display:flex;align-items:center;gap:12px;min-height:46px}.pr li+li{border-top:1px solid var(--line)}.pr li i{flex:none;width:10px;height:10px;border-radius:50%;box-shadow:inset 0 0 0 1.5px light-dark(#c6cacf,#4b4f55)}.pr li span{flex:1}
.pr em{color:var(--mut);font-size:14px;font-style:normal;white-space:nowrap}.pr li[data-state=done] i{background:var(--acc);box-shadow:none}.pr li[data-state=now] i{box-shadow:inset 0 0 0 3px var(--acc),0 0 0 4px color-mix(in srgb,var(--acc) 18%,transparent)}.pr li[data-state=now] span{font-weight:550}.pr li:not([data-state=now]) span{color:var(--mut)}
.pr footer{display:flex;gap:8px;margin-top:auto}.pr form{flex:1;min-width:0}.pr input{width:100%;height:46px;padding:0 17px;border:0;border-radius:23px;background:var(--soft);color:inherit;font:inherit}.pr input::placeholder{color:var(--mut);opacity:1}
.pr footer button{display:grid;place-items:center;flex:none;width:46px;height:46px;border-radius:50%;background:var(--ink);color:light-dark(#fff,#111213)}.pr footer svg{width:18px;fill:currentColor}
@media (prefers-reduced-motion:reduce){.pr *{animation:none!important;transition:none!important}}
`;
