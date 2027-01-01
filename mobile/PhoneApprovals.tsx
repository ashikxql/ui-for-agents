"use client";

import * as React from "react";

export type Approval = { id: string; agent: string; title: string; detail: string; amount?: string };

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

  return (
    <section className="ph" aria-label="Approvals">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <h1>{left.length ? "Needs your OK" : "All clear"}</h1>
      <p role="status">{left.length ? left.length + " waiting" : "Your agents can carry on."}</p>
      <div className="ph-stack">
        {left.slice(0, 3).reverse().map((i) => {
          const at = left.indexOf(i);
          return (
            <article
              key={i.id}
              data-live={at === 0 && start.current !== null}
              style={{ transform: at ? `translateY(${at * 13}px) scale(${1 - at * 0.05})` : `translateX(${x}px) rotate(${x / 26}deg)`, opacity: at === 2 ? 0.6 : 1 }}
              onPointerDown={at ? undefined : (e) => { start.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }}
              onPointerMove={at ? undefined : (e) => { if (start.current !== null) setDrag(e.clientX - start.current); }}
              onPointerUp={at ? undefined : () => { start.current = null; Math.abs(drag) > 96 ? answer(drag > 0) : setDrag(0); }}
              onPointerCancel={at ? undefined : () => { start.current = null; setDrag(0); }}
            >
              <span>{i.agent}</span><h2>{i.title}</h2><p>{i.detail}</p>{i.amount && <strong>{i.amount}</strong>}
            </article>
          );
        })}
        {!left.length && <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" /><path d="m21 33 8 8 15-17" /></svg>}
      </div>
      {top && <footer><button type="button" onClick={() => answer(false)}>Decline</button><button type="button" className="ph-main" onClick={() => answer(true)}>Approve</button></footer>}
    </section>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.ph{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#686d74,#9ca1a8);--line:light-dark(#0000000f,#ffffff14);--card:light-dark(#fff,#1b1c1e);--soft:light-dark(#f1f2f4,#2a2c2f);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;color:var(--ink);font:14px/1.45 Inter,system-ui,sans-serif;display:flex;flex-direction:column;height:100%;min-height:600px;padding:64px 20px 30px;background:light-dark(#f4f5f7,#101113);font-size:16px;overflow:hidden}
.ph *{box-sizing:border-box}:where(.ph) button{padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.ph button:disabled{cursor:default}.ph :focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.ph>h1{margin:0;font-size:32px;line-height:1.1;font-weight:650;letter-spacing:-.03em}.ph>p{margin:6px 0 0;color:var(--mut)}
.ph-stack{position:relative;display:grid;flex:1;align-items:center;margin:20px 0}
.ph article{background:var(--card);border-radius:var(--kit-radius,16px);box-shadow:0 0 0 1px var(--line),0 1px 2px #0000000a,0 8px 24px -12px #0000001f;grid-area:1/1;min-height:270px;padding:22px;touch-action:pan-y;cursor:grab;user-select:none;transition:transform .26s cubic-bezier(.2,.8,.2,1),opacity .2s}
.ph article[data-live=true]{transition:none;cursor:grabbing}
.ph article span{color:var(--acc);font-size:14px;font-weight:550}.ph h2{margin:10px 0 8px;font-size:23px;line-height:1.2;font-weight:600;letter-spacing:-.02em}
.ph article p{margin:0;color:var(--mut);line-height:1.45}.ph strong{display:block;margin-top:18px;font-size:30px;font-weight:600;letter-spacing:-.03em}
.ph-stack svg{width:96px;margin:auto;fill:none;stroke:var(--acc);stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}.ph circle{fill:color-mix(in srgb,var(--acc) 13%,transparent);stroke:none}
.ph footer{display:grid;grid-template-columns:1fr 1.5fr;gap:10px}.ph footer button{height:54px;border-radius:27px;background:light-dark(#e3e6e9,#2b2d31);font-weight:600}.ph footer .ph-main{background:var(--acc);color:#fff}
@media (prefers-reduced-motion:reduce){.ph *{animation:none!important;transition:none!important}}
`;
