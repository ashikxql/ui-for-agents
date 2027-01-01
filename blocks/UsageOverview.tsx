"use client";

import * as React from "react";

export type UsageDay = { label: string; value: number };

type Props = { title: string; unit: string; days: UsageDay[]; /** Included in the plan */ included: number };

export function UsageOverview({ title, unit, days, included }: Props) {
  const [at, setAt] = React.useState<number | null>(null);
  const total = days.reduce((s, d) => s + d.value, 0);
  const top = Math.max(...days.map((d) => d.value), 1);
  const part = Math.min(100, Math.round((total / included) * 100));
  const day = at === null ? null : days[at];

  return (
    <section className="uo" aria-label={title}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <header><b>{title}</b><span>{day ? day.label : days.length + " days"}</span></header>
      <p><strong>{(day ? day.value : total).toLocaleString("en-US")}</strong> {unit}</p>
      <div className="uo-bars" onPointerLeave={() => setAt(null)}>
        {days.map((d, i) => (
          <button
            key={d.label}
            type="button"
            data-on={at === i}
            aria-label={d.label + ": " + d.value.toLocaleString("en-US") + " " + unit}
            onPointerEnter={() => setAt(i)}
            onFocus={() => setAt(i)}
            onBlur={() => setAt(null)}
          >
            <i style={{ height: (d.value / top) * 100 + "%" }} />
          </button>
        ))}
      </div>
      <div className="uo-meter" role="meter" aria-label="Plan used" aria-valuemin={0} aria-valuemax={100} aria-valuenow={part}><i style={{ width: part + "%" }} /></div>
      <footer><span>{part}% of your plan</span><span>{Math.max(0, included - total).toLocaleString("en-US")} left</span></footer>
    </section>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.uo{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#686d74,#9ca1a8);--line:light-dark(#0000000f,#ffffff14);--card:light-dark(#fff,#1b1c1e);--soft:light-dark(#f1f2f4,#2a2c2f);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;color:var(--ink);font:14px/1.45 Inter,system-ui,sans-serif;background:var(--card);border-radius:var(--kit-radius,16px);box-shadow:0 0 0 1px var(--line),0 1px 2px #0000000a,0 8px 24px -12px #0000001f;width:100%;max-width:480px;padding:18px 20px;font-variant-numeric:tabular-nums}
.uo *{box-sizing:border-box}:where(.uo) button{padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.uo button:disabled{cursor:default}.uo :focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.uo header,.uo footer{display:flex;justify-content:space-between;gap:10px}.uo b{font-weight:550}.uo header span,.uo footer{color:var(--mut);font-size:13px}
.uo p{margin:14px 0 16px;color:var(--mut)}.uo strong{font-size:32px;line-height:1;font-weight:600;letter-spacing:-.03em;color:var(--ink)}
.uo-bars{display:flex;height:120px;margin:0 -2px}
.uo-bars button{display:flex;flex:1;align-items:end;min-width:0;padding:0 2px;border-radius:5px}
.uo-bars i{width:100%;min-height:3px;border-radius:5px;background:color-mix(in srgb,var(--acc) 38%,var(--card));transition:background .15s}
.uo-bars [data-on=true] i{background:var(--acc)}
.uo-meter{height:8px;margin:20px 0 9px;border-radius:4px;background:var(--soft);overflow:hidden}.uo-meter i{display:block;height:100%;border-radius:4px;background:var(--acc)}
@media (prefers-reduced-motion:reduce){.uo *{animation:none!important;transition:none!important}}
`;
