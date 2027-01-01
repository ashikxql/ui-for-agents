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
  const all = steps.reduce((s, x) => s + x.minutes, 0);
  const left = steps.slice(done).reduce((s, x) => s + x.minutes, 0);
  const over = done >= steps.length;
  const ring = 2 * Math.PI * 88;
  return (
    <section className="pr" aria-label={title}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <h1>{title}</h1>
      <div className="pr-ring">
        <svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="88" /><circle cx="100" cy="100" r="88" style={{ strokeDasharray: ring, strokeDashoffset: ring * (left / all) }} data-off={paused} /></svg>
        <p role="status"><strong>{over ? "Done" : left}</strong>{!over && <span>{paused ? "paused" : left === 1 ? "minute left" : "minutes left"}</span>}</p>
      </div>
      <ol>{steps.map((s, i) => <li key={s.text} data-state={i < done ? "done" : i === done ? "now" : "next"}><span>{s.text}</span><em>{i < done ? "Done" : s.minutes + " min"}</em></li>)}</ol>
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
.pr{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#686d74,#9ca1a8);--line:light-dark(#0000000f,#ffffff14);--card:light-dark(#fff,#1b1c1e);--soft:light-dark(#f1f2f4,#2a2c2f);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;color:var(--ink);font:14px/1.45 Inter,system-ui,sans-serif;display:flex;flex-direction:column;height:100%;min-height:600px;padding:66px 20px 30px;background:light-dark(#f6f7f8,#101113);font-size:16px}
.pr *{box-sizing:border-box}:where(.pr) button{padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.pr button:disabled{cursor:default}.pr :focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.pr h1{margin:0;font-size:26px;line-height:1.15;font-weight:650;letter-spacing:-.03em;text-align:center}
.pr-ring{position:relative;display:grid;place-items:center;width:206px;margin:22px auto}.pr-ring svg{width:100%;transform:rotate(-90deg)}
.pr circle{fill:none;stroke:light-dark(#e4e7ea,#26282c);stroke-width:13;stroke-linecap:round}.pr circle+circle{stroke:var(--acc);transition:stroke-dashoffset .8s cubic-bezier(.2,.8,.2,1),stroke .2s}.pr circle[data-off=true]{stroke:#ee8a1d}
.pr p{position:absolute;display:grid;justify-items:center;margin:0;color:var(--ink)}.pr strong{font-size:52px;line-height:1;font-weight:650;letter-spacing:-.05em;font-variant-numeric:tabular-nums}.pr p span{color:var(--mut);font-size:15px}
.pr ol{flex:1;margin:0;padding:4px 16px;border-radius:22px;background:var(--card);list-style:none}.pr li{display:flex;justify-content:space-between;gap:12px;padding:13px 0;font-size:15px}.pr li+li{border-top:1px solid var(--line)}
.pr em{color:var(--mut);font-style:normal;white-space:nowrap}.pr [data-state=now] span{font-weight:600}.pr [data-state=now] em{color:var(--acc)}.pr [data-state=done] span,.pr [data-state=next] span{color:var(--mut)}
.pr footer{display:flex;gap:10px;margin-top:14px}.pr form{flex:1;min-width:0}.pr input{width:100%;height:52px;padding:0 18px;border:0;border-radius:26px;background:var(--card);color:inherit;font:inherit}.pr input::placeholder{color:var(--mut);opacity:1}
.pr footer button{display:grid;place-items:center;flex:none;width:52px;height:52px;border-radius:50%;background:var(--ink);color:var(--card)}.pr footer svg{width:20px;fill:currentColor}
@media (prefers-reduced-motion:reduce){.pr *{animation:none!important;transition:none!important}}
`;
