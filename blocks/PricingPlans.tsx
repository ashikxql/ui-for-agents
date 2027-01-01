"use client";

import * as React from "react";

export type Plan = { name: string; note: string; monthly: number; yearly: number; points: string[]; featured?: boolean };

type Props = { plans: Plan[]; onChoose: (plan: string, cycle: "monthly" | "yearly") => void };

export function PricingPlans({ plans, onChoose }: Props) {
  const [yearly, setYearly] = React.useState(true);
  return (
    <section className="pp" aria-label="Plans">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <label>
        <input type="checkbox" role="switch" checked={yearly} onChange={(e) => setYearly(e.target.checked)} />
        Pay yearly
      </label>
      <div className="pp-grid">
        {plans.map((p) => (
          <article key={p.name} data-main={!!p.featured}>
            <h3>{p.name}</h3>
            <p>{p.note}</p>
            <div className="pp-price"><strong>${yearly ? p.yearly : p.monthly}</strong><span>per seat<br />each month</span></div>
            <button type="button" onClick={() => onChoose(p.name, yearly ? "yearly" : "monthly")}>Choose {p.name}</button>
            <ul>
              {p.points.map((x) => (
                <li key={x}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.4 6.6 11.5 12.5 5" /></svg>{x}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.pp{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#686d74,#9ca1a8);--line:light-dark(#0000000f,#ffffff14);--card:light-dark(#fff,#1b1c1e);--soft:light-dark(#f1f2f4,#2a2c2f);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;color:var(--ink);font:14px/1.45 Inter,system-ui,sans-serif;width:100%;max-width:860px;container-type:inline-size}
.pp *{box-sizing:border-box}:where(.pp) button{padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.pp button:disabled{cursor:default}.pp :focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.pp label{display:flex;align-items:center;justify-content:center;gap:10px;height:44px;margin-bottom:12px;cursor:pointer}
.pp input{appearance:none;width:38px;height:22px;margin:0;border-radius:11px;background:radial-gradient(circle,#fff 7.5px,transparent 8px) -8px 50%/38px 100% no-repeat light-dark(#c6cacf,#4b4f55);cursor:pointer;transition:background .2s}
.pp input:checked{background-color:var(--acc);background-position:8px 50%}
.pp-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.pp article{background:var(--card);border-radius:var(--kit-radius,16px);box-shadow:0 0 0 1px var(--line),0 1px 2px #0000000a,0 8px 24px -12px #0000001f;padding:22px}
.pp article[data-main=true]{box-shadow:0 0 0 2px var(--acc),0 18px 40px -20px #00000040}
.pp h3{margin:0;font-size:17px;font-weight:600}.pp p{min-height:40px;margin:4px 0 0;color:var(--mut)}
.pp-price{display:flex;align-items:end;gap:8px;margin:18px 0}.pp-price span{color:var(--mut);font-size:13px;line-height:1.3}
.pp strong{font-size:42px;line-height:.95;font-weight:600;letter-spacing:-.04em;font-variant-numeric:tabular-nums}
.pp article button{width:100%;height:42px;border-radius:11px;background:var(--soft);font-weight:550}
.pp [data-main=true] button{background:var(--ink);color:var(--card)}
.pp ul{display:grid;gap:9px;margin:20px 0 0;padding:0;list-style:none}.pp li{display:flex;gap:9px}
.pp svg{flex:none;width:16px;height:20px;fill:none;stroke:var(--acc);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
@container (max-width:640px){.pp-grid{grid-template-columns:minmax(0,1fr)}.pp p{min-height:0}}
@media (prefers-reduced-motion:reduce){.pp *{animation:none!important;transition:none!important}}
`;
