"use client";

import * as React from "react";

export type InboxTask = {
  id: string;
  agent: string;
  title: string;
  time: string;
  /** What the agent wants to do */
  ask: string;
  facts: [label: string, value: string][];
  yes: string;
};

type Props = { tasks: InboxTask[]; onAnswer: (id: string, approved: boolean) => void };

export function AgentInbox({ tasks, onAnswer }: Props) {
  const [open, setOpen] = React.useState(tasks[0]?.id);
  const [answers, setAnswers] = React.useState<Record<string, boolean>>({});
  const task = tasks.find((t) => t.id === open);
  const left = tasks.filter((t) => !(t.id in answers)).length;
  const answer = (ok: boolean) => {
    if (!task) return;
    const next = { ...answers, [task.id]: ok };
    setAnswers(next);
    onAnswer(task.id, ok);
    const after = tasks.find((t) => !(t.id in next));
    if (after) setOpen(after.id);
  };

  return (
    <div className="ai">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <nav aria-label="Requests">
        <h2>Inbox<span>{left ? left + " waiting" : "All answered"}</span></h2>
        {tasks.map((t) => (
          <button key={t.id} type="button" aria-current={t.id === open} data-state={t.id in answers ? "answered" : "new"} onClick={() => setOpen(t.id)}>
            <i /><b>{t.title}</b><time>{t.time}</time>
            <span>{t.id in answers ? (answers[t.id] ? "Approved" : "Declined") : t.agent}</span>
          </button>
        ))}
      </nav>
      {task && (
        <main key={task.id}>
          <p className="ai-from">{task.agent} · {task.time}</p>
          <h1>{task.title}</h1>
          <p>{task.ask}</p>
          <dl>{task.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <footer>
            {task.id in answers ? (
              <p role="status">{answers[task.id] ? "You approved this." : "You declined this."}</p>
            ) : (
              <><button type="button" onClick={() => answer(false)}>Decline</button><button type="button" className="ai-main" onClick={() => answer(true)}>{task.yes}</button></>
            )}
          </footer>
        </main>
      )}
    </div>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.ai{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#686d74,#9ca1a8);--line:light-dark(#0000000f,#ffffff14);--card:light-dark(#fff,#1b1c1e);--soft:light-dark(#f1f2f4,#2a2c2f);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;color:var(--ink);font:14px/1.45 Inter,system-ui,sans-serif;background:var(--card);border-radius:var(--kit-radius,16px);box-shadow:0 0 0 1px var(--line),0 1px 2px #0000000a,0 8px 24px -12px #0000001f;display:grid;grid-template-columns:280px minmax(0,1fr);width:100%;min-height:540px;overflow:hidden;container-type:inline-size;font-size:15px}
.ai *{box-sizing:border-box}:where(.ai) button{padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.ai button:disabled{cursor:default}.ai :focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.ai nav{padding:20px 10px;border-right:1px solid var(--line);background:light-dark(#f8f9fa,#161718)}
.ai h2{display:flex;justify-content:space-between;align-items:baseline;margin:0 10px 14px;font-size:18px;font-weight:600}.ai h2 span{color:var(--mut);font-size:13px;font-weight:400}
.ai nav button{display:grid;grid-template-columns:8px minmax(0,1fr) auto;gap:1px 10px;align-items:center;width:100%;padding:11px 10px;border-radius:12px;text-align:left}
.ai nav button:hover{background:var(--soft)}.ai nav [aria-current=true]{background:var(--card);box-shadow:0 0 0 1px var(--line),0 1px 3px #00000012}
.ai nav i{width:8px;height:8px;border-radius:50%;background:var(--acc)}.ai [data-state=answered] i{background:none}
.ai nav b{overflow:hidden;font-weight:550;text-overflow:ellipsis;white-space:nowrap}.ai [data-state=answered] b{color:var(--mut);font-weight:400}
.ai time{color:var(--mut);font-size:13px}.ai nav button span{grid-column:2;color:var(--mut);font-size:13px}
.ai main{display:flex;flex-direction:column;padding:34px 38px 24px;animation:ai-in .3s}
.ai main p{max-width:56ch;margin:10px 0 0;color:var(--mut);font-size:16px;line-height:1.55}.ai main .ai-from{margin:0;font-size:14px}
.ai h1{margin:8px 0 0;font-size:27px;line-height:1.2;font-weight:600;letter-spacing:-.025em}
.ai dl{margin:26px 0;border-top:1px solid var(--line)}.ai dl div{display:flex;justify-content:space-between;gap:20px;padding:12px 0;border-bottom:1px solid var(--line)}.ai dt{color:var(--mut)}.ai dd{margin:0;text-align:right;font-variant-numeric:tabular-nums}
.ai footer{display:flex;justify-content:flex-end;gap:8px;min-height:44px;margin-top:auto}
.ai footer button{height:44px;padding:0 20px;border-radius:12px;background:var(--soft);font-weight:550}.ai footer .ai-main{background:var(--ink);color:var(--card)}
@keyframes ai-in{from{opacity:0;transform:translateY(6px)}}
@media (max-width:720px){.ai{grid-template-columns:minmax(0,1fr)}.ai nav{border:0;border-bottom:1px solid var(--line)}.ai main{padding:24px 20px 20px}}
@media (prefers-reduced-motion:reduce){.ai *{animation:none!important;transition:none!important}}
`;
