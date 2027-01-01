"use client";

import * as React from "react";

type Props = {
  children: string;
  busyLabel?: string;
  doneLabel?: string;
  errorLabel?: string;
  /** The button follows this promise: busy, then done or failed */
  onAction: () => Promise<unknown>;
};

export function ActionButton({ children, busyLabel = "Saving", doneLabel = "Saved", errorLabel = "Try again", onAction }: Props) {
  const [state, setState] = React.useState<"idle" | "busy" | "done" | "error">("idle");
  const timer = React.useRef<ReturnType<typeof setTimeout>>();
  React.useEffect(() => () => clearTimeout(timer.current), []);
  const run = async () => {
    if (state === "busy") return;
    clearTimeout(timer.current);
    setState("busy");
    try {
      await onAction();
      setState("done");
      timer.current = setTimeout(() => setState("idle"), 1800);
    } catch {
      setState("error");
    }
  };
  const labels = { idle: children, busy: busyLabel, done: doneLabel, error: errorLabel };

  return (
    <button type="button" className="ab" data-state={state} aria-busy={state === "busy"} onClick={run}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <span className="ab-icon" aria-hidden="true">
        <svg viewBox="0 0 16 16"><path d={state === "done" ? "M3.5 8.4 6.6 11.5 12.5 5" : state === "error" ? "M8 3.6v5.2M8 12.1v.1" : "M13.5 8A5.5 5.5 0 1 1 8 2.5"} /></svg>
      </span>
      {/* Every label takes part in the width, so the button never jumps. */}
      <span className="ab-text">
        {(Object.keys(labels) as (keyof typeof labels)[]).map((k) => (
          <span key={k} data-on={k === state} aria-hidden={k !== state}>{labels[k]}</span>
        ))}
      </span>
    </button>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.ab{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#686d74,#9ca1a8);--line:light-dark(#0000000f,#ffffff14);--card:light-dark(#fff,#1b1c1e);--soft:light-dark(#f1f2f4,#2a2c2f);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;color:var(--ink);font:14px/1.45 Inter,system-ui,sans-serif;display:inline-flex;align-items:center;height:44px;padding:0 20px;border:0;border-radius:calc(var(--kit-radius,16px)*.75);background:var(--ink);color:var(--card);font-size:15px;font-weight:550;cursor:pointer;transition:background .25s,transform .12s}
.ab:active{transform:scale(.97)}.ab:focus-visible{outline:2px solid var(--acc);outline-offset:3px}
.ab[data-state=done]{background:#16875a;color:#fff}.ab[data-state=error]{background:#c93f34;color:#fff}
.ab-icon{width:0;overflow:hidden;opacity:0;transition:width .25s,opacity .2s,margin .25s}
.ab:not([data-state=idle]) .ab-icon{width:16px;margin-right:9px;opacity:1}
.ab svg{display:block;width:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.ab[data-state=busy] svg{animation:ab-spin .8s linear infinite}
.ab-text{display:grid}.ab-text span{grid-area:1/1;opacity:0;transform:translateY(8px);transition:opacity .2s,transform .25s}
.ab-text [data-on=true]{opacity:1;transform:none}
@keyframes ab-spin{to{transform:rotate(1turn)}}
@media (prefers-reduced-motion:reduce){.ab,.ab *{animation:none!important;transition:none!important}}
`;
