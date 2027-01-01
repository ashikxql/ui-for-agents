"use client";

import * as React from "react";

const marks = [
  "M12 3c3 0 3.4 3 3.4 5.6C18 8.6 21 9 21 12s-3 3.4-5.6 3.4C15.4 18 15 21 12 21s-3.4-3-3.4-5.6C6 15.400 3 15 3 12s3-3.400 5.600-3.400C8.600 6 9 3 12 3Z",
  "M12 3a9 9 0 0 1 9 9v9h-9a9 9 0 0 1 0-18Z",
  "M4 20V12a8 8 0 0 1 16 0v8h-5v-7a3 3 0 0 0-6 0v7Z",
  "M12 2.500 15 9l6.500 3L15 15l-3 6.500L9 15l-6.500-3L9 9Z",
  "M3 12a5 5 0 0 1 9-3 5 5 0 0 1 9 3 5 5 0 0 1-9 3 5 5 0 0 1-9-3Z",
];

function Mark({ n, hue, size = 40 }: { n: number; hue: number; size?: number }) {
  return (
    <span aria-hidden="true" style={{ display: "grid", placeItems: "center", flex: "none", width: size, height: size, borderRadius: "50%", background: `light-dark(hsl(${hue} 90% 95%), hsl(${hue} 44% 19%))` }}>
      <svg viewBox="0 0 24 24" width={size * 0.5} fill={`light-dark(hsl(${hue} 72% 44%), hsl(${hue} 86% 66%))`}><path d={marks[n % marks.length]} /></svg>
    </span>
  );
}

export type PhoneAgent = { id: string; name: string; hue: number; mark: number; note: string; time: string; /** Quick answers. Agents with answers wait at the top. */ answers?: string[]; /** 0 to 100 while it works */ progress?: number };

type Props = { agents: PhoneAgent[]; onAnswer: (id: string, answer: string) => void; onOpen?: (id: string) => void; onNew?: () => void };

export function PhoneAgents({ agents, onAnswer, onOpen, onNew }: Props) {
  const [said, setSaid] = React.useState<Record<string, string>>({});
  const asks = (a: PhoneAgent) => !!a.answers && !said[a.id];
  const busy = (a: PhoneAgent) => a.progress !== undefined && a.progress < 100;
  const groups: [string, PhoneAgent[]][] = [
    ["Needs you", agents.filter(asks)],
    ["Working", agents.filter((a) => !asks(a) && busy(a))],
    ["Done", agents.filter((a) => !asks(a) && !busy(a))],
  ];
  return (
    <section className="pa" aria-label="Agents">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <header>
        <h1>Agents</h1>
        {onNew && <button type="button" aria-label="New agent" onClick={onNew}><svg viewBox="0 0 20 20"><path d="M10 4.500v11M4.500 10h11" /></svg></button>}
      </header>
      {groups.map(([title, list]) => list.length > 0 && (
        <div key={title}>
          <h2>{title} <span>{list.length}</span></h2>
          <ul>
            {list.map((a) => (
              <li key={a.id}>
                <button type="button" className="pa-row" onClick={() => onOpen?.(a.id)}>
                  <Mark n={a.mark} hue={a.hue} />
                  <span><b>{a.name}</b><small data-full={asks(a)}>{said[a.id] ? "You said: " + said[a.id] : a.note}</small></span>
                  <time>{busy(a) ? a.progress + "%" : a.time}</time>
                </button>
                {asks(a) && <div>{a.answers!.map((t) => <button key={t} type="button" onClick={() => { setSaid({ ...said, [a.id]: t }); onAnswer(a.id, t); }}>{t}</button>)}</div>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.pa{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#6c7178,#979ca4);--line:light-dark(#0000000d,#ffffff12);--soft:light-dark(#f4f5f6,#1f2123);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;height:100%;min-height:600px;background:light-dark(#fff,#111213);color:var(--ink);font:15px/1.4 Inter,system-ui,sans-serif;padding:58px 18px 34px;overflow-y:auto;scrollbar-width:none}
.pa *{box-sizing:border-box}:where(.pa) button{padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.pa button:disabled{cursor:default}.pa :focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.pa header{display:flex;align-items:center;justify-content:space-between;min-height:40px}.pa h1{margin:0;font-size:22px;line-height:1.2;font-weight:600;letter-spacing:-.025em}
.pa header button{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;box-shadow:0 0 0 1px var(--line),0 4px 14px light-dark(#0000000f,#0006)}.pa header svg{width:19px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round}
.pa h2{margin:20px 0 4px;color:var(--mut);font-size:13px;font-weight:500}.pa ul{margin:0;padding:0;list-style:none}
.pa-row{display:flex;align-items:flex-start;gap:12px;width:100%;padding:8px 0!important;text-align:left}.pa-row>span:not([aria-hidden]){flex:1;min-width:0}
.pa b{display:block;font-weight:550}.pa small{display:block;overflow:hidden;color:var(--mut);font-size:14px;text-overflow:ellipsis;white-space:nowrap}.pa small[data-full=true]{color:var(--ink);white-space:normal}.pa time{color:var(--mut);font-size:13px;line-height:21px;font-variant-numeric:tabular-nums}
.pa li>div{display:flex;flex-wrap:wrap;gap:8px;padding:2px 0 10px 52px}.pa li>div button{min-height:36px;padding:0 15px;border-radius:18px;background:var(--soft);font-size:14px;font-weight:500}
@media (prefers-reduced-motion:reduce){.pa *{animation:none!important;transition:none!important}}
`;
