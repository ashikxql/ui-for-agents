"use client";

import * as React from "react";

type Props = {
  /** Two rings of icons, drawn on a 24 by 24 grid as SVG paths */
  inner: string[];
  outer: string[];
  label?: string;
};

export function ToolOrbit({ inner, outer, label = "Agent" }: Props) {
  const ring = (icons: string[], radius: number, name: string) => (
    <div className={"to-ring " + name} style={{ "--r": radius + "px" } as React.CSSProperties}>
      {icons.map((d, i) => (
        <span key={i} style={{ "--a": i / icons.length + "turn" } as React.CSSProperties}>
          <i><svg viewBox="0 0 24 24"><path d={d} /></svg></i>
        </span>
      ))}
    </div>
  );
  return (
    <div className="to" role="img" aria-label={label + " connected to " + (inner.length + outer.length) + " tools"}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {ring(outer, 150, "to-out")}
      {ring(inner, 88, "to-in")}
      <b>{label}</b>
    </div>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.to{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#686d74,#9ca1a8);--line:light-dark(#0000000f,#ffffff14);--card:light-dark(#fff,#1b1c1e);--soft:light-dark(#f1f2f4,#2a2c2f);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;color:var(--ink);font:14px/1.45 Inter,system-ui,sans-serif;position:relative;display:grid;place-items:center;width:350px;max-width:100%;aspect-ratio:1}
.to *{box-sizing:border-box}
.to b{display:grid;place-items:center;width:84px;height:84px;border-radius:50%;background:var(--acc);color:#fff;font-size:15px;font-weight:600;box-shadow:0 0 0 10px color-mix(in srgb,var(--acc) 16%,transparent),0 0 60px color-mix(in srgb,var(--acc) 50%,transparent)}
.to-ring{position:absolute;top:50%;left:50%;width:calc(var(--r)*2);height:calc(var(--r)*2);margin:calc(var(--r)*-1);border:1px solid light-dark(#0000001a,#ffffff1f);border-radius:50%;animation:to-turn 44s linear infinite}
.to-out{animation-duration:70s;animation-direction:reverse}
.to span{position:absolute;top:50%;left:50%;width:0;height:0;transform:rotate(var(--a)) translateX(var(--r)) rotate(calc(var(--a)*-1))}
.to i{display:grid;place-items:center;width:44px;height:44px;margin:-22px;border-radius:14px;background:var(--card);box-shadow:0 0 0 1px var(--line),0 6px 16px #00000024;animation:to-turn 44s linear infinite reverse}
.to-out i{animation-duration:70s;animation-direction:normal}
.to svg{width:21px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
@keyframes to-turn{to{transform:rotate(1turn)}}
@media (prefers-reduced-motion:reduce){.to *{animation:none!important;transition:none!important}}
`;
