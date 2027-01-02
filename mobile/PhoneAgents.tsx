"use client";

import * as React from "react";

const marks = [
  "M12 3c3 0 3.4 3 3.4 5.6C18 8.6 21 9 21 12s-3 3.4-5.6 3.4C15.4 18 15 21 12 21s-3.4-3-3.4-5.6C6 15.400 3 15 3 12s3-3.400 5.600-3.400C8.600 6 9 3 12 3Z",
  "M12 3a9 9 0 0 1 9 9v9h-9a9 9 0 0 1 0-18Z",
  "M4 20V12a8 8 0 0 1 16 0v8h-5v-7a3 3 0 0 0-6 0v7Z",
  "M12 2.500 15 9l6.500 3L15 15l-3 6.500L9 15l-6.500-3L9 9Z",
  "M3 12a5 5 0 0 1 9-3 5 5 0 0 1 9 3 5 5 0 0 1-9 3 5 5 0 0 1-9-3Z",
];

function Mark({ n, hue, size = 34 }: { n: number; hue: number; size?: number }) {
  return (
    <span aria-hidden="true" style={{ display: "grid", placeItems: "center", flex: "none", width: size, height: size, borderRadius: "50%", background: `light-dark(hsl(${hue} 90% 95%), hsl(${hue} 44% 19%))` }}>
      <svg viewBox="0 0 24 24" width={size * 0.5} fill={`light-dark(hsl(${hue} 72% 44%), hsl(${hue} 86% 66%))`}><path d={marks[n % marks.length]} /></svg>
    </span>
  );
}

export type PhoneAgent = { id: string; name: string; hue: number; mark: number; note: string; time: string; /** Quick answers. An agent with answers asks its question at the top. */ answers?: string[]; /** 0 to 100 while it works */ progress?: number };

type Props = { agents: PhoneAgent[]; onAnswer: (id: string, answer: string) => void; onOpen?: (id: string) => void };

/** One question at a time, then the day as a timeline. */
export function PhoneAgents({ agents, onAnswer, onOpen }: Props) {
  const [said, setSaid] = React.useState<Record<string, string>>({});
  const asks = agents.filter((a) => a.answers && !said[a.id]);
  const rest = agents.filter((a) => !asks.includes(a));
  const now = asks[0];
  return (
    <section className="pa" aria-label="Today">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <h1 role="status">{now ? (asks.length === 1 ? "One question" : asks.length + " questions") + " for you" : "Nothing needs you"}</h1>
      {now && (
        <article key={now.id} style={{ "--h": now.hue } as React.CSSProperties}>
          <header><Mark n={now.mark} hue={now.hue} /><b>{now.name}</b><time>{now.time}</time></header>
          <p>{now.note}</p>
          <div>{now.answers!.map((t) => <button key={t} type="button" onClick={() => { setSaid({ ...said, [now.id]: t }); onAnswer(now.id, t); }}>{t}</button>)}</div>
        </article>
      )}
      <ol>
        {rest.map((a) => {
          const busy = a.progress !== undefined && a.progress < 100;
          return (
            <li key={a.id} data-busy={busy} style={{ "--h": a.hue } as React.CSSProperties}>
              <button type="button" onClick={() => onOpen?.(a.id)}>
                <time>{a.time}</time><i />
                <span><b>{a.name}</b>{said[a.id] ? "Got your answer: " + said[a.id] : a.note}{busy && <em><s style={{ width: a.progress + "%" }} /></em>}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.pa{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#6c7178,#979ca4);--line:light-dark(#0000000d,#ffffff12);--soft:light-dark(#f4f5f6,#1f2123);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;height:100%;min-height:600px;background:light-dark(#fff,#111213);color:var(--ink);font:15px/1.4 Inter,system-ui,sans-serif;padding:66px 20px 34px;overflow-y:auto;scrollbar-width:none}
.pa *{box-sizing:border-box}:where(.pa) button{padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.pa button:disabled{cursor:default}.pa :focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.pa h1{margin:0 0 16px;font-size:25px;line-height:1.2;font-weight:600;letter-spacing:-.03em}
.pa article{padding:16px;border-radius:24px;background:light-dark(hsl(var(--h) 80% 97%),hsl(var(--h) 26% 15%));animation:pa-in .35s cubic-bezier(.2,.8,.2,1)}
.pa header{display:flex;align-items:center;gap:10px}.pa header b{flex:1;font-weight:550}.pa time{color:var(--mut);font-size:13px;font-variant-numeric:tabular-nums}
.pa article p{margin:12px 2px 16px;color:var(--ink);font-size:18px;line-height:1.35;font-weight:500;letter-spacing:-.015em}
.pa article div{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px}.pa article button{min-height:44px;padding:0 10px;border-radius:14px;background:light-dark(#fff,#ffffff14);font-weight:550}.pa article button:first-child{background:light-dark(hsl(var(--h) 52% 42%),hsl(var(--h) 75% 74%));color:light-dark(#fff,#111213)}
.pa ol{margin:22px 0 0;padding:0;list-style:none}.pa li button{display:grid;grid-template-columns:36px 9px minmax(0,1fr);gap:12px;width:100%;text-align:left}.pa li time{padding-top:1px}
.pa li i{position:relative;width:9px;height:9px;margin-top:6px;border-radius:50%;background:light-dark(hsl(var(--h) 60% 48%),hsl(var(--h) 70% 68%))}.pa li:not(:last-child) i::after{content:"";position:absolute;top:14px;left:4px;width:1px;height:36px;background:light-dark(#0000001a,#ffffff24)}.pa li[data-busy=true] i::after{height:47px}
.pa li span{padding-bottom:16px;color:var(--mut);font-size:14px}.pa li b{display:block;color:var(--ink);font-size:15px;font-weight:550}
.pa em{display:block;width:100%;height:4px;margin-top:8px;border-radius:2px;background:var(--soft);overflow:hidden}.pa s{display:block;height:100%;border-radius:2px;background:light-dark(hsl(var(--h) 60% 48%),hsl(var(--h) 70% 68%));transition:width .6s}
@keyframes pa-in{from{opacity:0;transform:translateY(10px)}}
@media (prefers-reduced-motion:reduce){.pa *{animation:none!important;transition:none!important}}
`;
