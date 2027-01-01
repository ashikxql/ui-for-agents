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
  const bars = Array.from({ length: 33 }, (_, i) => levels[levels.length - 33 + i] ?? 0);
  return (
    <section className="pv" aria-label="Voice task" data-on={listening}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <p className="pv-hint" role="status">{listening ? "Listening" : heard ? "Ready to send" : "Tell your agent what to do"}</p>
      <p className="pv-text">{heard || "Try “Find the three cheapest flights to Oslo next week”"}</p>
      <div className="pv-wave" aria-hidden="true">{bars.map((v, i) => <i key={i} style={{ height: 4 + (listening ? v : 0) * 64 }} />)}</div>
      <footer>
        <span />
        <button type="button" className="pv-mic" aria-pressed={listening} aria-label={listening ? "Stop listening" : "Start listening"} onClick={() => onListen(!listening)}>
          <svg viewBox="0 0 24 24">{listening ? <rect x="7" y="7" width="10" height="10" rx="2.5" fill="currentColor" stroke="none" /> : <path d="M12 4a3 3 0 0 0-3 3v4.500a3 3 0 0 0 6 0V7a3 3 0 0 0-3-3M6 11.500a6 6 0 0 0 12 0M12 17.500V21" />}</svg>
        </button>
        <button type="button" disabled={!heard || listening} onClick={onSend}>Send</button>
      </footer>
    </section>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.pv{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#6c7178,#979ca4);--line:light-dark(#0000000d,#ffffff12);--soft:light-dark(#f4f5f6,#1f2123);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;height:100%;min-height:600px;background:light-dark(#fff,#111213);color:var(--ink);font:15px/1.4 Inter,system-ui,sans-serif;display:flex;flex-direction:column;padding:64px 22px 40px}
.pv *{box-sizing:border-box}:where(.pv) button{padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.pv button:disabled{cursor:default}.pv :focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.pv p{margin:0;color:var(--ink)}.pv .pv-hint{color:var(--mut);font-size:14px}.pv[data-on=true] p.pv-hint{color:var(--acc)}
.pv-text{flex:1;padding-top:8px;font-size:25px;line-height:1.3;font-weight:500;letter-spacing:-.025em}
.pv-wave{display:flex;align-items:center;justify-content:space-between;height:72px}.pv-wave i{width:4px;border-radius:2px;background:light-dark(#d5d8dc,#3a3d41);transition:height .12s,background .2s}.pv[data-on=true] .pv-wave i{background:var(--acc)}
.pv footer{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;margin-top:26px}.pv footer button{justify-self:end;height:44px;padding:0 20px;border-radius:22px;background:var(--soft);font-weight:550}.pv footer button:disabled{opacity:.4}
.pv footer .pv-mic{display:grid;place-items:center;width:66px;height:66px;padding:0;border-radius:50%;background:var(--acc);color:#fff;transition:box-shadow .25s}.pv[data-on=true] .pv-mic{box-shadow:0 0 0 9px color-mix(in srgb,var(--acc) 16%,transparent)}
.pv svg{width:25px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
@media (prefers-reduced-motion:reduce){.pv *{animation:none!important;transition:none!important}}
`;
