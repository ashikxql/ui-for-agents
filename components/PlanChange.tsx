"use client";

import * as React from "react";

export type PlanStep = { id: string; text: string; kind: "done" | "keep" | "removed" | "added" };
export type PlanChoice = "new" | "original";

type Props = {
  reason: string;
  steps: PlanStep[];
  /** Called with the choice, or null when it is undone */
  onDecide?: (choice: PlanChoice | null) => void;
  /** Hide Undo once the agent has moved on */
  locked?: boolean;
};

const paths = {
  done: "M5 8.2 7.2 10.4 11 6",
  keep: "",
  removed: "M5.2 8h5.6",
  added: "M8 5.2v5.6M5.2 8h5.6",
};

export function PlanChange({ reason, steps, onDecide, locked }: Props) {
  const [choice, setChoice] = React.useState<PlanChoice | null>(null);
  const count = (k: PlanStep["kind"]) => steps.filter((s) => s.kind === k).length;
  // With nothing added or removed, this is just a plan.
  const asking = !choice && steps.some((s) => s.kind === "added" || s.kind === "removed");
  const decide = (c: PlanChoice | null) => {
    setChoice(c);
    onDecide?.(c);
  };
  const hidden = (s: PlanStep) =>
    (choice === "new" && s.kind === "removed") || (choice === "original" && s.kind === "added");

  return (
    <section className="pc" aria-label="Plan change">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <header>
        <b>{asking ? "Plan changed" : "Plan"}</b>
        {!asking ? (
          <span className="pc-mut">{steps.filter((s) => !hidden(s)).length} steps</span>
        ) : (
          <span className="pc-count">
            <ins>{count("added")} added</ins>
            <del>{count("removed")} removed</del>
          </span>
        )}
      </header>

      <div className="pc-fold" data-open={asking}>
        <div>
          <p className="pc-why">{reason}</p>
        </div>
      </div>

      <ol>
        {steps.map((s) => {
          // Once decided, every surviving step looks like a normal one.
          const kind = choice && s.kind !== "done" ? "keep" : s.kind;
          return (
            <li key={s.id} className="pc-fold" data-open={!hidden(s)} aria-hidden={hidden(s)}>
              <div>
                <div className="pc-step" data-kind={kind}>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <circle cx="8" cy="8" r="7" />
                    <path d={paths[kind]} />
                  </svg>
                  <span>{s.text}</span>
                  {kind === "added" && <small>New</small>}
                  {kind === "removed" && <small>Removed</small>}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <footer>
        {choice ? (
          <>
            <p role="status">{choice === "new" ? "Using the new plan" : "Keeping the original plan"}</p>
            {!locked && <button type="button" onClick={() => decide(null)}>Undo</button>}
          </>
        ) : asking && (
          <>
            <p />
            <button type="button" onClick={() => decide("original")}>Keep original</button>
            <button type="button" className="pc-main" onClick={() => decide("new")}>Use new plan</button>
          </>
        )}
      </footer>
    </section>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.pc{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#686d74,#9ca1a8);--line:light-dark(#0000000f,#ffffff14);--card:light-dark(#fff,#1b1c1e);
  --add:light-dark(#0b7a4b,#5fd6a0);--cut:light-dark(#b3382c,#ff9a8f);
  box-sizing:border-box;width:100%;max-width:460px;padding:18px 20px 12px;border-radius:var(--kit-radius,16px);background:var(--card);color:var(--ink);
  font:14px/1.45 Inter,system-ui,sans-serif;box-shadow:0 0 0 1px var(--line),0 1px 2px #0000000a,0 8px 24px -12px #0000001f}
.pc *{box-sizing:border-box}
.pc header{display:flex;align-items:center;justify-content:space-between;gap:8px;height:22px}
.pc b{font-weight:550}
.pc-mut{color:var(--mut);font-size:13px}
.pc-count{display:flex;gap:12px;font-size:13px}
.pc-count ins{color:var(--add);text-decoration:none}.pc-count del{color:var(--cut);text-decoration:none}
.pc-why{margin:0;padding-top:6px;color:var(--mut);text-wrap:pretty}
.pc ol{list-style:none;margin:12px -8px 8px;padding:0}
.pc-fold{display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows .34s cubic-bezier(.2,.8,.2,1),opacity .22s}
.pc-fold[data-open=true]{grid-template-rows:1fr;opacity:1}
.pc-fold>div{overflow:hidden;min-height:0}
.pc-step{display:flex;align-items:center;gap:10px;min-height:38px;margin-bottom:2px;padding:6px 10px 6px 8px;border-radius:10px;transition:background .3s,color .3s}
.pc-step span{flex:1;min-width:0}
.pc-step small{font-size:13px}
.pc-step svg{flex:none;width:18px;height:18px;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.pc-step circle{stroke:light-dark(#c3c7cc,#5a5e64)}
.pc-step path{stroke:#fff}
.pc-step[data-kind=done]{color:var(--mut)}.pc-step[data-kind=done] circle{fill:var(--kit-accent,#1f7aff);stroke:var(--kit-accent,#1f7aff)}
.pc-step[data-kind=added]{background:light-dark(#e9f8f0,#183026)}
.pc-step[data-kind=added] small{color:var(--add)}.pc-step[data-kind=added] circle{fill:#1a9a63;stroke:#1a9a63}
.pc-step[data-kind=removed]{color:var(--mut)}.pc-step[data-kind=removed] span{text-decoration:line-through;text-decoration-color:var(--cut)}
.pc-step[data-kind=removed] small{color:var(--cut)}.pc-step[data-kind=removed] circle{fill:#e0574a;stroke:#e0574a}
.pc footer{display:flex;align-items:center;gap:6px;min-height:44px;margin-right:-8px}
.pc footer p{flex:1;margin:0;color:var(--mut);font-size:13px}
.pc button{height:36px;padding:0 13px;border:0;border-radius:9px;font:inherit;font-weight:500;cursor:pointer;background:none;color:var(--ink);white-space:nowrap;transition:transform .12s}
.pc button:hover{background:light-dark(#0000000d,#ffffff14)}
.pc button:active{transform:scale(.97)}
.pc button:focus-visible{outline:2px solid var(--kit-accent,#1f7aff);outline-offset:2px}
.pc .pc-main,.pc .pc-main:hover{background:var(--ink);color:var(--card)}
@media (prefers-reduced-motion:reduce){.pc *{transition:none!important}}
`;
