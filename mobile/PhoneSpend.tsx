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
      <p>{usd(Math.max(0, limit - all))} left of {usd(limit)}</p>
      <div className="ps-bars">
        {days.map((d, i) => (
          <button key={d.label} type="button" aria-pressed={at === i} aria-label={d.label + ", " + usd(sum(d.parts))} onClick={() => setAt(at === i ? null : i)}>
            <span style={{ height: (sum(d.parts) / top) * 100 + "%" }}>{d.parts.map((v, k) => <i key={k} style={{ flexGrow: v, background: agents[k].color }} />)}</span>
            <small>{d.label.slice(0, 1)}</small>
          </button>
        ))}
      </div>
      <ul>{agents.map((a, i) => <li key={a.name}><i style={{ background: a.color }} /><b>{a.name}</b><em>{usd(shown[i])}</em></li>)}</ul>
    </section>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.ps{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#686d74,#9ca1a8);--line:light-dark(#0000000f,#ffffff14);--card:light-dark(#fff,#1b1c1e);--soft:light-dark(#f1f2f4,#2a2c2f);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;color:var(--ink);font:14px/1.45 Inter,system-ui,sans-serif;height:100%;min-height:600px;padding:70px 20px 30px;background:light-dark(#fff,#101113);font-size:16px;font-variant-numeric:tabular-nums}
.ps *{box-sizing:border-box}:where(.ps) button{padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.ps button:disabled{cursor:default}.ps :focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.ps>span,.ps>p{margin:0;color:var(--mut)}.ps h1{margin:2px 0 4px;font-size:52px;line-height:1.05;font-weight:650;letter-spacing:-.05em}
.ps-bars{display:flex;gap:9px;height:230px;margin:30px 0 22px}.ps-bars button{display:flex;flex:1;flex-direction:column;justify-content:flex-end;gap:8px;min-width:0;border-radius:12px}
.ps-bars button>span{display:flex;flex-direction:column;gap:3px;border-radius:10px;overflow:hidden;transition:opacity .2s}.ps-bars i{min-height:4px;border-radius:4px}.ps-bars small{color:var(--mut);font-size:13px}
.ps-bars:has([aria-pressed=true]) [aria-pressed=false]>span{opacity:.32}.ps [aria-pressed=true] small{color:var(--ink);font-weight:600}
.ps ul{margin:0;padding:0;list-style:none}.ps li{display:flex;align-items:center;gap:12px;min-height:52px;border-top:1px solid var(--line)}.ps li i{width:12px;height:12px;border-radius:4px}.ps b{flex:1;font-weight:550}.ps em{font-style:normal}
@media (prefers-reduced-motion:reduce){.ps *{animation:none!important;transition:none!important}}
`;
