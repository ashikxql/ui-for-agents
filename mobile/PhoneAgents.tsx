"use client";

import * as React from "react";

const marks = [
  "M12 3c3 0 3.4 3 3.4 5.6C18 8.6 21 9 21 12s-3 3.4-5.6 3.4C15.4 18 15 21 12 21s-3.4-3-3.4-5.6C6 15.400 3 15 3 12s3-3.400 5.600-3.400C8.600 6 9 3 12 3Z",
  "M12 3a9 9 0 0 1 9 9v9h-9a9 9 0 0 1 0-18Z",
  "M4 20V12a8 8 0 0 1 16 0v8h-5v-7a3 3 0 0 0-6 0v7Z",
  "M12 2.500 15 9l6.500 3L15 15l-3 6.500L9 15l-6.500-3L9 9Z",
  "M3 12a5 5 0 0 1 9-3 5 5 0 0 1 9 3 5 5 0 0 1-9 3 5 5 0 0 1-9-3Z",
];

function Mark({ n, hue, size = 38 }: { n: number; hue: number; size?: number }) {
  return (
    <span aria-hidden="true" style={{ display: "grid", placeItems: "center", flex: "none", width: size, height: size, borderRadius: "32%", background: `light-dark(hsl(${hue} 88% 92%), hsl(${hue} 44% 19%))` }}>
      <svg viewBox="0 0 24 24" width={size * 0.56} fill={`light-dark(hsl(${hue} 72% 44%), hsl(${hue} 86% 66%))`}><path d={marks[n % marks.length]} /></svg>
    </span>
  );
}

export type PhoneAgent = { id: string; name: string; hue: number; mark: number; note: string; time: string; /** Quick answers. Agents with answers wait at the top. */ answers?: string[]; progress?: number };

type Props = { agents: PhoneAgent[]; onAnswer: (id: string, answer: string) => void; onOpen?: (id: string) => void };

export function PhoneAgents({ agents, onAnswer, onOpen }: Props) {
  const [said, setSaid] = React.useState<Record<string, string>>({});
  const waiting = agents.filter((a) => a.answers && !said[a.id]);
  const rest = agents.filter((a) => !waiting.includes(a));
  return (
    <section className="pa" aria-label="Agents">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <h1>Today</h1>
      {waiting.map((a) => (
        <article key={a.id} style={{ "--h": a.hue } as React.CSSProperties}>
          <header><Mark n={a.mark} hue={a.hue} size={34} /><b>{a.name}</b><time>{a.time}</time></header>
          <p>{a.note}</p>
          <div>{a.answers!.map((t) => <button key={t} type="button" onClick={() => { setSaid({ ...said, [a.id]: t }); onAnswer(a.id, t); }}>{t}</button>)}</div>
        </article>
      ))}
      <ul>
        {rest.map((a) => (
          <li key={a.id}><button type="button" onClick={() => onOpen?.(a.id)}>
            <Mark n={a.mark} hue={a.hue} />
            <span><b>{a.name}</b><small>{said[a.id] ? "You said: " + said[a.id] : a.note}</small>{a.progress !== undefined && <i><em style={{ width: a.progress + "%", background: `hsl(${a.hue} 75% 55%)` }} /></i>}</span>
            <time>{a.time}</time>
          </button></li>
        ))}
      </ul>
    </section>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.pa{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#686d74,#9ca1a8);--line:light-dark(#0000000f,#ffffff14);--card:light-dark(#fff,#1b1c1e);--soft:light-dark(#f1f2f4,#2a2c2f);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;color:var(--ink);font:14px/1.45 Inter,system-ui,sans-serif;height:100%;min-height:600px;padding:66px 16px 30px;overflow-y:auto;background:light-dark(#fff,#101113);font-size:16px}
.pa *{box-sizing:border-box}:where(.pa) button{padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.pa button:disabled{cursor:default}.pa :focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.pa h1{margin:0 4px 16px;font-size:34px;line-height:1.1;font-weight:650;letter-spacing:-.035em}
.pa article{margin-bottom:10px;padding:14px;border-radius:24px;background:light-dark(hsl(var(--h) 90% 96.500%),hsl(var(--h) 26% 14%))}
.pa header{display:flex;align-items:center;gap:10px}.pa b{font-weight:600}.pa time{margin-left:auto;color:var(--mut);font-size:13px}
.pa p{margin:10px 2px 13px;color:var(--ink);line-height:1.4}.pa article div{display:flex;flex-wrap:wrap;gap:8px}
.pa article button{flex:1;min-height:42px;padding:0 14px;border-radius:21px;background:light-dark(#fff,hsl(var(--h) 22% 23%));font-size:15px;font-weight:550}
.pa ul{margin:8px 0 0;padding:0;list-style:none}.pa li button{display:flex;align-items:center;gap:12px;width:100%;min-height:66px;padding:8px 4px;text-align:left}.pa li+li{border-top:1px solid var(--line)}
.pa li button>span:not([aria-hidden]){flex:1;min-width:0}.pa small{display:block;overflow:hidden;color:var(--mut);font-size:14px;text-overflow:ellipsis;white-space:nowrap}
.pa i{display:block;height:4px;margin-top:7px;border-radius:2px;background:var(--soft);overflow:hidden}.pa em{display:block;height:100%;border-radius:2px;transition:width .5s}
@media (prefers-reduced-motion:reduce){.pa *{animation:none!important;transition:none!important}}
`;
