"use client";

import * as React from "react";

export type AgentRules = { name: string; limit: number; ask: "always" | "risky" | "never"; email: boolean; learn: boolean };

type Props = { value: AgentRules; onSave: (rules: AgentRules) => void };

const asks: [AgentRules["ask"], string, string][] = [
  ["always", "Every time", "It asks before each action"],
  ["risky", "Only when it matters", "It asks before paying, sending or deleting"],
  ["never", "Never", "It works alone inside the limit"],
];

export function AgentSettings({ value, onSave }: Props) {
  const id = React.useId();
  const [saved, setSaved] = React.useState(value);
  const [draft, setDraft] = React.useState(value);
  const set = (part: Partial<AgentRules>) => setDraft((d) => ({ ...d, ...part }));
  const dirty = JSON.stringify(saved) !== JSON.stringify(draft);

  return (
    <form className="sg" onSubmit={(e) => { e.preventDefault(); setSaved(draft); onSave(draft); }}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <h1>Agent settings</h1>
      <div className="sg-row">
        <label htmlFor={id + "n"}>Name<small>Shown in messages and reports</small></label>
        <input id={id + "n"} type="text" required value={draft.name} onChange={(e) => set({ name: e.target.value })} />
      </div>
      <div className="sg-row">
        <label htmlFor={id + "l"}>Spending limit<small>For each run</small></label>
        <div className="sg-range"><input id={id + "l"} type="range" min={1} max={50} value={draft.limit} onChange={(e) => set({ limit: Number(e.target.value) })} /><output>${draft.limit}</output></div>
      </div>
      <fieldset className="sg-row">
        <legend>When should it ask you?</legend>
        <div>
          {asks.map(([k, t, d]) => (
            <label key={k} className="sg-pick"><input type="radio" name={id} checked={draft.ask === k} onChange={() => set({ ask: k })} /><span>{t}<small>{d}</small></span></label>
          ))}
        </div>
      </fieldset>
      <div className="sg-row">
        <label htmlFor={id + "e"}>Email me when it needs an answer</label>
        <input id={id + "e"} type="checkbox" role="switch" checked={draft.email} onChange={(e) => set({ email: e.target.checked })} />
      </div>
      <div className="sg-row">
        <label htmlFor={id + "r"}>Remember my answers<small>So it asks less over time</small></label>
        <input id={id + "r"} type="checkbox" role="switch" checked={draft.learn} onChange={(e) => set({ learn: e.target.checked })} />
      </div>
      <footer data-open={dirty}>
        <p role="status">{dirty ? "You have unsaved changes" : "Everything is saved"}</p>
        {dirty && <><button type="button" onClick={() => setDraft(saved)}>Discard</button><button type="submit" className="sg-main">Save changes</button></>}
      </footer>
    </form>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.sg{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#686d74,#9ca1a8);--line:light-dark(#0000000f,#ffffff14);--card:light-dark(#fff,#1b1c1e);--soft:light-dark(#f1f2f4,#2a2c2f);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;color:var(--ink);font:14px/1.45 Inter,system-ui,sans-serif;background:var(--card);border-radius:var(--kit-radius,16px);box-shadow:0 0 0 1px var(--line),0 1px 2px #0000000a,0 8px 24px -12px #0000001f;width:100%;max-width:760px;padding:32px 36px 14px;font-size:15px}
.sg *{box-sizing:border-box}:where(.sg) button{padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.sg button:disabled{cursor:default}.sg :focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.sg h1{margin:0 0 14px;font-size:25px;font-weight:600;letter-spacing:-.025em}
.sg-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:10px 28px;align-items:center;margin:0;padding:17px 0;border:0;border-top:1px solid var(--line)}
.sg legend{float:left;padding:0}.sg fieldset{align-items:start}
.sg small{display:block;color:var(--mut);font-size:13px}
.sg [type=text]{width:100%;height:42px;padding:0 13px;border:0;border-radius:11px;background:var(--soft);color:inherit;font:inherit;font-size:16px}
.sg-range{display:flex;align-items:center;gap:14px}.sg [type=range]{flex:1;min-width:0;height:32px;accent-color:var(--acc)}.sg output{width:36px;text-align:right;font-variant-numeric:tabular-nums}
.sg-pick{display:flex;gap:11px;padding:9px 11px;border-radius:11px;cursor:pointer}.sg-pick:has(:checked){background:color-mix(in srgb,var(--acc) 11%,transparent)}
.sg [type=radio]{appearance:none;flex:none;width:18px;height:18px;margin:2px 0 0;border:1.6px solid light-dark(#c3c7cc,#5a5e64);border-radius:50%}.sg [type=radio]:checked{border:5.5px solid var(--acc);background:#fff}
.sg [role=switch]{appearance:none;justify-self:end;width:42px;height:24px;margin:0;border-radius:12px;background:radial-gradient(circle,#fff 8.5px,transparent 9px) -9px 50%/42px 100% no-repeat light-dark(#c6cacf,#4b4f55);cursor:pointer;transition:background .2s}
.sg [role=switch]:checked{background-color:var(--acc);background-position:9px 50%}
.sg footer{display:flex;flex-wrap:wrap;align-items:center;gap:8px;min-height:62px;border-top:1px solid var(--line)}.sg footer p{flex:1 1 180px;margin:0;color:var(--mut)}
.sg footer button{height:42px;padding:0 17px;border-radius:11px;font-weight:550}.sg footer button:hover{background:var(--soft)}.sg footer .sg-main,.sg footer .sg-main:hover{background:var(--ink);color:var(--card)}
@media (max-width:640px){.sg{padding:22px 18px 10px}.sg-row:not(:has([role=switch])){grid-template-columns:minmax(0,1fr)}.sg-row:has([role=switch]){grid-template-columns:minmax(0,1fr) auto}}
@media (prefers-reduced-motion:reduce){.sg *{animation:none!important;transition:none!important}}
`;
