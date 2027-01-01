"use client";

import * as React from "react";

export type Approval = { id: string; agent: string; title: string; detail: string; amount?: string; /** Short facts to check before saying yes */ facts?: [label: string, value: string][] };

type Props = { items: Approval[]; onAnswer: (id: string, approved: boolean) => void };

/** Swipe right to approve and left to decline, or use the buttons. */
export function PhoneApprovals({ items, onAnswer }: Props) {
  const [done, setDone] = React.useState<string[]>([]);
  const [drag, setDrag] = React.useState(0);
  const [leaving, setLeaving] = React.useState(0);
  const start = React.useRef<number | null>(null);
  const left = items.filter((i) => !done.includes(i.id));
  const top = left[0];
  const answer = (ok: boolean) => {
    if (!top || leaving) return;
    setLeaving(ok ? 1 : -1);
    setTimeout(() => {
      setDone((d) => [...d, top.id]);
      setLeaving(0);
      setDrag(0);
      onAnswer(top.id, ok);
    }, 240);
  };
  const x = leaving ? leaving * 460 : drag;
  const stop = () => { start.current = null; setDrag(0); };

  return (
    <section className="ph" aria-label="Approvals">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <header><h1>{top ? "Needs your OK" : "All clear"}</h1><p role="status">{top ? left.length + " waiting" : "Your agents can carry on."}</p></header>
      {top && (
        <article
          key={top.id}
          data-live={start.current !== null}
          style={{ transform: `translateX(${x}px) rotate(${x / 40}deg)` }}
          onPointerDown={(e) => { start.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerMove={(e) => { if (start.current !== null) setDrag(e.clientX - start.current); }}
          onPointerUp={() => { if (Math.abs(drag) > 96) { start.current = null; answer(drag > 0); } else stop(); }}
          onPointerCancel={stop}
        >
          <span>{top.agent}</span>
          <h2>{top.title}</h2>
          <p>{top.detail}</p>
          {top.amount && <strong>{top.amount}</strong>}
          {top.facts && <dl>{top.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
        </article>
      )}
      {left.length > 1 && <div className="ph-next"><h3>Up next</h3>{left.slice(1, 3).map((i) => <p key={i.id}><b>{i.title}</b><span>{i.amount ?? i.agent}</span></p>)}</div>}
      {!top && <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" /><path d="m22 33 7 7 14-15" /></svg>}
      {top && <footer><button type="button" onClick={() => answer(false)}>Decline</button><button type="button" className="ph-main" onClick={() => answer(true)}>Approve</button></footer>}
    </section>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.ph{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#6c7178,#979ca4);--line:light-dark(#0000000d,#ffffff12);--soft:light-dark(#f4f5f6,#1f2123);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;height:100%;min-height:600px;background:light-dark(#fff,#111213);color:var(--ink);font:15px/1.4 Inter,system-ui,sans-serif;display:flex;flex-direction:column;padding:58px 18px 34px;overflow:hidden}
.ph *{box-sizing:border-box}:where(.ph) button{padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.ph button:disabled{cursor:default}.ph :focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.ph header{display:flex;align-items:baseline;justify-content:space-between;min-height:40px;padding-top:6px}.ph h1{margin:0;font-size:22px;line-height:1.2;font-weight:600;letter-spacing:-.025em}.ph header p{margin:0;color:var(--mut);font-size:14px}
.ph article{margin-top:14px;padding:18px;border-radius:22px;background:light-dark(#fff,#1a1b1d);box-shadow:0 0 0 1px var(--line),0 10px 30px light-dark(#00000012,#0006);touch-action:pan-y;cursor:grab;user-select:none;transition:transform .26s cubic-bezier(.2,.8,.2,1);animation:ph-in .3s cubic-bezier(.2,.8,.2,1)}.ph article[data-live=true]{transition:none;cursor:grabbing}
.ph article>span{color:var(--mut);font-size:13px}.ph h2{margin:5px 0 3px;font-size:18px;line-height:1.3;font-weight:600;letter-spacing:-.015em}.ph article>p{margin:0;color:var(--mut);font-size:14.5px}.ph strong{display:block;margin-top:16px;font-size:30px;line-height:1.1;font-weight:600;letter-spacing:-.035em}
.ph dl{margin:16px 0 0;border-top:1px solid var(--line)}.ph dl div{display:flex;justify-content:space-between;gap:12px;padding:9px 0;font-size:14px}.ph dl div+div{border-top:1px solid var(--line)}.ph dl div:last-child{padding-bottom:0}.ph dt{color:var(--mut)}.ph dd{margin:0}
.ph-next{margin-top:24px}.ph h3{margin:0 0 4px;color:var(--mut);font-size:13px;font-weight:500}.ph-next p{display:flex;justify-content:space-between;gap:12px;margin:0;padding:9px 0;color:var(--ink)}.ph-next b{font-weight:500}.ph-next span{color:var(--mut);font-size:14px}
.ph>svg{width:72px;margin:auto;fill:none;stroke:var(--acc);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}.ph circle{fill:color-mix(in srgb,var(--acc) 10%,transparent);stroke:none}
.ph footer{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:auto}.ph footer button{height:48px;border-radius:24px;background:var(--soft);font-weight:550}.ph footer .ph-main{background:var(--acc);color:#fff}
@keyframes ph-in{from{opacity:0;transform:translateY(10px)}}
@media (prefers-reduced-motion:reduce){.ph *{animation:none!important;transition:none!important}}
`;
