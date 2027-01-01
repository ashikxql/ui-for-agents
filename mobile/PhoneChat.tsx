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
  onBack?: () => void;
};

export function PhoneChat({ title, messages, replies = [], typing, onSend, onBack }: Props) {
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
      <header>
        {onBack && <button type="button" aria-label="Back" onClick={onBack}><svg viewBox="0 0 16 16"><path d="M9.800 3.500 5.300 8l4.500 4.500" /></svg></button>}
        <p><b>{title}</b><span>{typing ? "Typing" : "Online"}</span></p>
      </header>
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
.pt{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#6c7178,#979ca4);--line:light-dark(#0000000d,#ffffff12);--soft:light-dark(#f4f5f6,#1f2123);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;height:100%;min-height:600px;background:light-dark(#fff,#111213);color:var(--ink);font:15px/1.4 Inter,system-ui,sans-serif;display:flex;flex-direction:column}
.pt *{box-sizing:border-box}:where(.pt) button{padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.pt button:disabled{cursor:default}.pt :focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.pt svg{width:17px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.pt header{display:flex;align-items:center;gap:12px;padding:56px 18px 10px}.pt header button{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;box-shadow:0 0 0 1px var(--line),0 4px 14px light-dark(#0000000f,#0006)}.pt header p{margin:0;color:var(--ink)}.pt b{display:block;font-weight:600;line-height:1.3}.pt header span{color:var(--mut);font-size:13px}
.pt-log{display:flex;flex:1;flex-direction:column;gap:12px;min-height:0;padding:14px 18px;overflow-y:auto;scrollbar-width:none}
.pt-log p{color:var(--ink);max-width:88%;margin:0;line-height:1.5;animation:pt-in .3s cubic-bezier(.2,.8,.2,1)}.pt-log [data-from=me]{align-self:end;padding:9px 15px;border-radius:19px;background:color-mix(in srgb,var(--acc) 13%,light-dark(#fff,#111213));color:color-mix(in srgb,var(--acc) 72%,var(--ink))}
.pt .pt-dots{display:flex;gap:5px;padding:9px 0}.pt i{width:6px;height:6px;border-radius:50%;background:var(--mut);animation:pt-dot 1.1s infinite}.pt i:nth-child(2){animation-delay:.15s}.pt i:nth-child(3){animation-delay:.3s}
.pt-fast{margin:0 14px 10px;padding:4px 16px;border-radius:20px;background:light-dark(#fff,#1a1b1d);box-shadow:0 0 0 1px var(--line),0 10px 30px light-dark(#00000012,#0006)}.pt-fast button{display:block;width:100%;min-height:46px;text-align:left;font-weight:500}.pt-fast button+button{border-top:1px solid var(--line)}
.pt form{display:flex;gap:8px;margin:0 14px 32px;padding:4px 4px 4px 17px;border-radius:23px;background:var(--soft)}.pt input{flex:1;min-width:0;border:0;background:none;color:inherit;font:inherit;outline:0!important}.pt input::placeholder{color:var(--mut);opacity:1}.pt form:focus-within{box-shadow:0 0 0 2px var(--acc)}
.pt form button{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:var(--acc);color:#fff}.pt form button:disabled{background:none;color:var(--mut)}
@keyframes pt-in{from{opacity:0;transform:translateY(8px)}}@keyframes pt-dot{40%{transform:translateY(-4px)}}
@media (prefers-reduced-motion:reduce){.pt *{animation:none!important;transition:none!important}}
`;
