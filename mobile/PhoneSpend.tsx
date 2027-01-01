"use client";

import * as React from "react";

export type SpendDay = { label: string; parts: number[] };

type Props = { agents: { name: string; color: string }[]; days: SpendDay[]; limit: number };

const usd = (n: number) => "$" + n.toFixed(2);
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);

export function PhoneSpend({ agents, days, limit }: Props) {
  const [at, setAt] = React.useState<number | null>(null);
  const totals = agents.map((_, i) => sum(days.map((d) => d.parts[i])));
  const shown = at === null ? totals : days[at].parts;
  const top = Math.max(...days.map((d) => sum(d.parts)));
  const all = sum(totals);
  return (
    <section className="ps" aria-label="Spending">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <span>{at === null ? "This week" : days[at].label}</span>
      <h1>{usd(sum(shown))}</h1>
      <p>{usd(Math.max(0, limit - all))} left this week</p>
      <div className="ps-bars">
        {days.map((d, i) => (
          <button key={d.label} type="button" aria-pressed={at === i} aria-label={d.label + ", " + usd(sum(d.parts))} onClick={() => setAt(at === i ? null : i)}>
            <span style={{ height: (sum(d.parts) / top) * 100 + "%" }}>{d.parts.map((v, k) => <i key={k} style={{ flexGrow: v, background: agents[k].color }} />)}</span>
            <small>{d.label.slice(0, 1)}</small>
          </button>
        ))}
      </div>
      <ul>{agents.map((a, i) => <li key={a.name}><i style={{ background: a.color }} /><b>{a.name}</b><em>{usd(shown[i])}</em></li>)}</ul>
      <div className="ps-limit"><span>Weekly limit</span><b>{usd(limit)}</b></div>
    </section>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.ps{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#6c7178,#979ca4);--line:light-dark(#0000000d,#ffffff12);--soft:light-dark(#f4f5f6,#1f2123);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;height:100%;min-height:600px;background:light-dark(#fff,#111213);color:var(--ink);font:15px/1.4 Inter,system-ui,sans-serif;display:flex;flex-direction:column;padding:64px 18px 38px;font-variant-numeric:tabular-nums}
.ps *{box-sizing:border-box}:where(.ps) button{padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.ps button:disabled{cursor:default}.ps :focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.ps>span,.ps>p{margin:0;color:var(--mut);font-size:14px}.ps h1{margin:3px 0 2px;font-size:38px;line-height:1.15;font-weight:600;letter-spacing:-.045em}
.ps-bars{display:flex;gap:14px;height:180px;margin:26px 0 20px}.ps-bars button{display:flex;flex:1;flex-direction:column;justify-content:flex-end;gap:8px;min-width:0;border-radius:8px}
.ps-bars button>span{display:flex;flex-direction:column;gap:2px;border-radius:6px;overflow:hidden;transition:opacity .2s}.ps-bars i{min-height:3px;border-radius:2px}.ps-bars small{color:var(--mut);font-size:13px}
.ps-bars:has([aria-pressed=true]) [aria-pressed=false]>span{opacity:.28}.ps [aria-pressed=true] small{color:var(--ink);font-weight:550}
.ps ul{margin:0;padding:0;list-style:none}.ps li{display:flex;align-items:center;gap:11px;min-height:46px}.ps li+li{border-top:1px solid var(--line)}.ps li i{width:9px;height:9px;border-radius:50%}.ps b{flex:1;font-weight:500}.ps em{font-style:normal}
.ps-limit{display:flex;margin-top:auto;padding:13px 16px;border-radius:16px;background:var(--soft)}.ps-limit span{flex:1}.ps-limit b{flex:none;color:var(--mut)}
@media (prefers-reduced-motion:reduce){.ps *{animation:none!important;transition:none!important}}
`;
