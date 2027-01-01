"use client";

import * as React from "react";

export type BudgetItem = { label: string; detail: string; cents: number; color: string };

type Props = {
  task: string;
  items: BudgetItem[];
  /** Where the run stops, in cents */
  limit: number;
  /** What the whole run is expected to cost, in cents */
  estimate: number;
  /** Right end of the track, in cents */
  max?: number;
  onLimitChange: (cents: number) => void;
  onStop?: () => void;
  /** The run was ended by a person */
  stopped?: boolean;
  /** The agent is waiting for an answer */
  waiting?: boolean;
};

const usd = (c: number) => "$" + (c / 100).toFixed(2);

export function RunBudget({ task, items, limit, estimate, max = 400, onLimitChange, onStop, stopped, waiting }: Props) {
  const spent = items.reduce((sum, i) => sum + i.cents, 0);
  const done = spent >= estimate;
  const paused = !done && !stopped && !waiting && spent >= limit;
  const state = done ? "done" : stopped ? "stopped" : waiting ? "waiting" : paused ? "paused" : "running";
  const more = Math.min(max - limit, Math.ceil((estimate - limit) / 10) * 10);

  return (
    <section className="rb" data-state={state} aria-label="Run budget">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <header>
        <b>Run budget</b>
        <span className="rb-task">{task}</span>
        <span className="rb-state" role="status">
          <i />
          {done ? "Finished" : stopped ? "Stopped" : waiting ? "Waiting for you" : paused ? "Paused" : "Running"}
        </span>
      </header>

      <p className="rb-sum">
        <strong>{usd(spent)}</strong> of {usd(limit)}
        <span>{done || stopped ? usd(limit - spent) + " unspent" : paused ? "Limit reached" : usd(limit - spent) + " left"}</span>
      </p>

      <div className="rb-track">
        <div className="rb-room" style={{ width: (limit / max) * 100 + "%" }} />
        <div className="rb-fill">
          {items.map((i) => (
            <div key={i.label} style={{ width: (i.cents / max) * 100 + "%", background: i.color }} />
          ))}
        </div>
        <input
          type="range"
          min={0}
          max={max}
          disabled={stopped || done}
          step={5}
          value={limit}
          aria-label="Spending limit"
          aria-valuetext={usd(limit)}
          onChange={(e) => onLimitChange(Math.max(spent, Number(e.target.value)))}
        />
      </div>

      <ul>
        {items.map((i) => (
          <li key={i.label}>
            <i style={{ background: i.color }} />
            {i.label}
            <span>{i.detail}</span>
            <em>{usd(i.cents)}</em>
          </li>
        ))}
      </ul>

      <div className="rb-gate" data-open={paused} aria-hidden={!paused}>
        <div>
          <footer>
            <p>Needs about {usd(Math.max(0, estimate - spent))} more to finish.</p>
            <button type="button" disabled={!paused} onClick={onStop}>Stop run</button>
            <button type="button" disabled={!paused} className="rb-main" onClick={() => onLimitChange(limit + more)}>
              Add {usd(Math.max(0, more))}
            </button>
          </footer>
        </div>
      </div>
    </section>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.rb{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#686d74,#9ca1a8);--line:light-dark(#0000000f,#ffffff14);
  --card:light-dark(#fff,#1b1c1e);--soft:light-dark(#f1f2f4,#2a2c2f);--warn:light-dark(#a85400,#ffb25c);
  box-sizing:border-box;width:100%;max-width:460px;padding:18px 20px 12px;border-radius:var(--kit-radius,16px);background:var(--card);color:var(--ink);
  font:14px/1.45 Inter,system-ui,sans-serif;font-variant-numeric:tabular-nums;
  box-shadow:0 0 0 1px var(--line),0 1px 2px #0000000a,0 8px 24px -12px #0000001f}
.rb *{box-sizing:border-box}
.rb header{display:flex;gap:8px;align-items:center}
.rb b{font-weight:550;white-space:nowrap}
.rb-task{flex:1;min-width:0;color:var(--mut);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rb-state{display:flex;align-items:center;gap:6px;color:var(--mut);font-size:13px}
.rb-state i{width:7px;height:7px;border-radius:50%;background:var(--kit-accent,#1f7aff)}
.rb[data-state=running] .rb-state i{animation:rb-pulse 1.6s ease-in-out infinite}
.rb:is([data-state=paused],[data-state=waiting]) .rb-state{color:var(--warn)}.rb:is([data-state=paused],[data-state=waiting]) .rb-state i{background:#f08a1c}
.rb[data-state=done] .rb-state i{background:#1fa971}
.rb[data-state=stopped] .rb-state i{background:#8b9097}
.rb-sum{display:flex;align-items:baseline;gap:6px;margin:16px 0 14px;color:var(--mut)}
.rb-sum strong{font-size:30px;line-height:1;font-weight:600;letter-spacing:-.03em;color:var(--ink)}
.rb-sum span{margin-left:auto}
.rb-track{position:relative;height:12px;margin-bottom:16px;border-radius:6px;
  background:repeating-linear-gradient(115deg,var(--soft) 0 3px,transparent 3px 6px)}
.rb-room,.rb-fill{position:absolute;inset:0 auto 0 0;border-radius:6px}
.rb-room{background:var(--soft)}
.rb-fill{right:0;display:flex;gap:2px;overflow:hidden}
.rb-fill div{transition:width .25s linear;border-radius:2px}
.rb-track input{position:absolute;left:-12px;top:-16px;width:calc(100% + 24px);height:44px;margin:0;background:none;
  appearance:none;-webkit-appearance:none;cursor:grab;outline:0}
.rb-track input:active{cursor:grabbing}
.rb-track input::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;border-radius:50%;
  background:radial-gradient(circle,var(--kit-accent,#1f7aff) 0 4px,light-dark(#fff,#e9eaec) 4.6px);border:0;box-shadow:0 0 0 1px #0000001a,0 2px 6px #00000033}
.rb-track input::-moz-range-thumb{width:24px;height:24px;border-radius:50%;
  background:radial-gradient(circle,var(--kit-accent,#1f7aff) 0 4px,light-dark(#fff,#e9eaec) 4.6px);border:0;box-shadow:0 0 0 1px #0000001a,0 2px 6px #00000033}
.rb-track input:focus-visible::-webkit-slider-thumb{outline:2px solid var(--kit-accent,#1f7aff);outline-offset:2px}
.rb-track input:focus-visible::-moz-range-thumb{outline:2px solid var(--kit-accent,#1f7aff);outline-offset:2px}
.rb ul{list-style:none;margin:0;padding:0}
.rb li{display:flex;align-items:center;gap:9px;height:34px}
.rb li i{width:9px;height:9px;border-radius:3px}
.rb li span{color:var(--mut);font-size:13px}
.rb li em{margin-left:auto;font-style:normal}
.rb-gate{display:grid;grid-template-rows:0fr;opacity:0;visibility:hidden;transition:grid-template-rows .32s cubic-bezier(.2,.8,.2,1),opacity .2s,visibility .32s}
.rb-gate[data-open=true]{grid-template-rows:1fr;opacity:1;visibility:visible}
.rb-gate>div{overflow:hidden;min-height:0;margin:0 -8px}
.rb footer{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:8px;padding:8px 8px 8px 14px;border-radius:12px;background:light-dark(#fff4e6,#33271a);color:var(--warn)}
.rb footer p{flex:1 1 200px;margin:0;font-size:13px}
.rb button{height:36px;padding:0 13px;border:0;border-radius:9px;font:inherit;font-weight:500;cursor:pointer;background:none;color:var(--ink);transition:transform .12s}
.rb button:hover{background:light-dark(#0000000d,#ffffff14)}
.rb button:active{transform:scale(.97)}
.rb button:focus-visible{outline:2px solid var(--kit-accent,#1f7aff);outline-offset:2px}
.rb .rb-main,.rb .rb-main:hover{background:var(--ink);color:var(--card)}
@keyframes rb-pulse{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){.rb *{animation:none!important;transition:none!important}}
`;
