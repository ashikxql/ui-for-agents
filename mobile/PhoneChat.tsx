"use client";

import * as React from "react";

export type ChatMessage = { from: "agent" | "me"; text: string };

type Props = {
  title: string;
  messages: ChatMessage[];
  /** One-tap answers */
  replies?: string[];
  typing?: boolean;
  onSend: (text: string) => void;
};

export function PhoneChat({ title, messages, replies = [], typing, onSend }: Props) {
  const [text, setText] = React.useState("");
  const log = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages.length, typing]);
  const send = (t: string) => {
    if (!t.trim()) return;
    onSend(t.trim());
    setText("");
  };

  return (
    <section className="pt" aria-label={title}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <header><b>{title}</b><span>{typing ? "Typing" : "Online"}</span></header>
      <div className="pt-log" ref={log} role="log" tabIndex={0}>
        {messages.map((m, i) => <p key={i} data-from={m.from}>{m.text}</p>)}
        {typing && <p data-from="agent" className="pt-dots" aria-label="Typing"><i /><i /><i /></p>}
      </div>
      {!typing && replies.length > 0 && <div className="pt-fast">{replies.map((r) => <button key={r} type="button" onClick={() => send(r)}>{r}</button>)}</div>}
      <form onSubmit={(e) => { e.preventDefault(); send(text); }}>
        <input value={text} aria-label="Message" placeholder="Message" onChange={(e) => setText(e.target.value)} />
        <button type="submit" aria-label="Send" disabled={!text.trim()}><svg viewBox="0 0 16 16"><path d="M8 12.5v-9M4 7.2 8 3.3l4 3.9" /></svg></button>
      </form>
    </section>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.pt{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#686d74,#9ca1a8);--line:light-dark(#0000000f,#ffffff14);--card:light-dark(#fff,#1b1c1e);--soft:light-dark(#f1f2f4,#2a2c2f);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;color:var(--ink);font:14px/1.45 Inter,system-ui,sans-serif;display:flex;flex-direction:column;height:100%;min-height:600px;background:light-dark(#fff,#101113);font-size:16px}
.pt *{box-sizing:border-box}:where(.pt) button{padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.pt button:disabled{cursor:default}.pt :focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.pt header{display:grid;justify-items:center;padding:54px 16px 11px;border-bottom:1px solid var(--line)}.pt b{font-weight:600}.pt header span{color:var(--mut);font-size:13px}
.pt-log{display:flex;flex:1;flex-direction:column;gap:8px;min-height:0;padding:16px;overflow-y:auto}
.pt p{color:var(--ink);max-width:82%;margin:0;padding:10px 15px;border-radius:20px;line-height:1.4;animation:pt-in .3s cubic-bezier(.2,.8,.2,1)}
.pt [data-from=agent]{align-self:start;background:var(--soft);border-bottom-left-radius:6px}.pt [data-from=me]{align-self:end;background:var(--acc);color:#fff;border-bottom-right-radius:6px}
.pt .pt-dots{display:flex;gap:5px;padding:16px}.pt i{width:7px;height:7px;border-radius:50%;background:var(--mut);animation:pt-dot 1.1s infinite}.pt i:nth-child(2){animation-delay:.15s}.pt i:nth-child(3){animation-delay:.3s}
.pt-fast{display:flex;flex-wrap:wrap;gap:8px;padding:0 16px 10px}.pt-fast button{min-height:40px;padding:8px 15px;border-radius:20px;box-shadow:inset 0 0 0 1.5px var(--acc);font-size:15px;font-weight:500}
.pt form{display:flex;gap:8px;margin:0 12px 26px;padding:4px 4px 4px 16px;border-radius:24px;background:var(--soft)}
.pt input{flex:1;min-width:0;border:0;background:none;color:inherit;font:inherit;outline:0!important}.pt input::placeholder{color:var(--mut);opacity:1}.pt form:focus-within{box-shadow:0 0 0 2px var(--acc)}
.pt form button{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:var(--acc);color:#fff}.pt form button:disabled{opacity:.35}
.pt svg{width:17px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
@keyframes pt-in{from{opacity:0;transform:translateY(8px)}}@keyframes pt-dot{40%{transform:translateY(-4px)}}
@media (prefers-reduced-motion:reduce){.pt *{animation:none!important;transition:none!important}}
`;
