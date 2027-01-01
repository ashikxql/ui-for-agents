"use client";

import * as React from "react";

type Props = {
  /** Words heard so far */
  heard: string;
  listening: boolean;
  /** Loudness from 0 to 1, newest last */
  levels: number[];
  onListen: (on: boolean) => void;
  onSend: () => void;
};

export function PhoneVoice({ heard, listening, levels, onListen, onSend }: Props) {
  const bars = Array.from({ length: 27 }, (_, i) => levels[levels.length - 27 + i] ?? 0);
  return (
    <section className="pv" aria-label="Voice task" data-on={listening}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <p className="pv-hint" role="status">{listening ? "Listening" : heard ? "Ready to send" : "Tell your agent what to do"}</p>
      <p className="pv-text">{heard || "Try “Find the three cheapest flights to Oslo next week”"}</p>
      <div className="pv-wave" aria-hidden="true">{bars.map((v, i) => <i key={i} style={{ height: 6 + (listening ? v : 0) * 104 }} />)}</div>
      <footer>
        <button type="button" disabled={!heard || listening} onClick={onSend}>Send</button>
        <button type="button" className="pv-mic" aria-pressed={listening} aria-label={listening ? "Stop listening" : "Start listening"} onClick={() => onListen(!listening)}>
          <svg viewBox="0 0 24 24">{listening ? <rect x="7" y="7" width="10" height="10" rx="2.5" fill="currentColor" stroke="none" /> : <path d="M12 4a3 3 0 0 0-3 3v4.500a3 3 0 0 0 6 0V7a3 3 0 0 0-3-3M6 11.500a6 6 0 0 0 12 0M12 17.500V21" />}</svg>
        </button>
        <span />
      </footer>
    </section>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.pv{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#686d74,#9ca1a8);--line:light-dark(#0000000f,#ffffff14);--card:light-dark(#fff,#1b1c1e);--soft:light-dark(#f1f2f4,#2a2c2f);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;color:var(--ink);font:14px/1.45 Inter,system-ui,sans-serif;display:flex;flex-direction:column;height:100%;min-height:600px;padding:78px 24px 36px;background:light-dark(color-mix(in srgb,var(--acc) 11%,#fff),color-mix(in srgb,var(--acc) 15%,#0c0d0f));font-size:16px}
.pv *{box-sizing:border-box}:where(.pv) button{padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.pv button:disabled{cursor:default}.pv :focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.pv p{margin:0;color:var(--ink)}.pv .pv-hint{color:color-mix(in srgb,var(--acc) 70%,var(--ink));font-weight:550}
.pv-text{flex:1;padding-top:12px;font-size:31px;line-height:1.22;font-weight:600;letter-spacing:-.03em;text-wrap:balance}.pv:not([data-on=true]) .pv-text:not(:empty){opacity:.9}
.pv-wave{display:flex;align-items:center;justify-content:space-between;height:116px}.pv-wave i{width:6px;border-radius:3px;background:var(--acc);transition:height .12s}
.pv footer{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;margin-top:34px}.pv footer button{justify-self:start;height:50px;padding:0 20px;border-radius:25px;font-weight:600}.pv footer button:not(.pv-mic){background:light-dark(#ffffffb0,#ffffff1a)}.pv footer button:disabled{opacity:.35}
.pv footer .pv-mic{display:grid;place-items:center;width:84px;height:84px;padding:0;border-radius:50%;background:var(--acc);color:#fff;transition:box-shadow .25s}.pv[data-on=true] .pv-mic{box-shadow:0 0 0 12px color-mix(in srgb,var(--acc) 24%,transparent)}
.pv svg{width:32px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
@media (prefers-reduced-motion:reduce){.pv *{animation:none!important;transition:none!important}}
`;
