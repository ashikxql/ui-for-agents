"use client";

import * as React from "react";

export type QuestionOption = { label: string; detail?: string };

type Props = {
  question: string;
  /** Why the agent is asking */
  context?: string;
  options: QuestionOption[];
  /** Placeholder for a written answer. Leave out to allow only the options. */
  other?: string;
  /** Called with the answer, or null when the person changes their mind */
  onAnswer?: (answer: string | null) => void;
};

export function QuestionCard({ question, context, options, other, onAnswer }: Props) {
  const name = React.useId();
  const [picked, setPicked] = React.useState<number | null>(null);
  const [text, setText] = React.useState("");
  const [sent, setSent] = React.useState(false);
  const custom = picked === options.length;
  const answer = picked === null ? "" : custom ? text.trim() : options[picked].label;

  return (
    <form
      className="qc"
      aria-label="Question from the agent"
      onSubmit={(e) => {
        e.preventDefault();
        if (!answer) return;
        setSent(true);
        onAnswer?.(answer);
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <b>{question}</b>
      {context && <p>{context}</p>}

      <div className="qc-fold" data-open={!sent} aria-hidden={sent}>
        <fieldset disabled={sent}>
          <legend>{question}</legend>
          {options.map((o, i) => (
            <label key={o.label}>
              <input type="radio" name={name} checked={picked === i} onChange={() => setPicked(i)} />
              <span>
                {o.label}
                {o.detail && <small>{o.detail}</small>}
              </span>
            </label>
          ))}
          {other && (
            <label>
              <input type="radio" name={name} checked={custom} aria-label="Another answer" onChange={() => setPicked(options.length)} />
              <input
                type="text"
                value={text}
                placeholder={other}
                aria-label="Your answer"
                onFocus={() => setPicked(options.length)}
                onChange={(e) => setText(e.target.value)}
              />
            </label>
          )}
        </fieldset>
      </div>

      <footer>
        {sent ? (
          <>
            <span role="status">
              <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="8" /><path d="M5 8.2 7.2 10.4 11 6" /></svg>
              {answer}
            </span>
            <button type="button" onClick={() => { setSent(false); onAnswer?.(null); }}>Change</button>
          </>
        ) : (
          <>
            <span className="qc-wait">Waiting for your answer</span>
            <button type="submit" className="qc-main" disabled={!answer}>Send</button>
          </>
        )}
      </footer>
    </form>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.qc{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#686d74,#9ca1a8);--line:light-dark(#0000000f,#ffffff14);--card:light-dark(#fff,#1b1c1e);--soft:light-dark(#f1f2f4,#2a2c2f);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;width:100%;max-width:440px;padding:18px 20px 12px;border-radius:var(--kit-radius,16px);background:var(--card);color:var(--ink);
  font:14px/1.45 Inter,system-ui,sans-serif;box-shadow:0 0 0 1px var(--line),0 1px 2px #0000000a,0 8px 24px -12px #0000001f}
.qc *{box-sizing:border-box}
.qc b{display:block;font-size:16px;line-height:1.35;font-weight:550;letter-spacing:-.01em;text-wrap:balance}
.qc p{margin:4px 0 0;color:var(--mut);text-wrap:pretty}
.qc-fold{display:grid;grid-template-rows:0fr;opacity:0;visibility:hidden;transition:grid-template-rows .34s cubic-bezier(.2,.8,.2,1),opacity .22s,visibility .34s}
.qc-fold[data-open=true]{grid-template-rows:1fr;opacity:1;visibility:visible}
.qc fieldset{min-width:0;min-height:0;margin:0 -10px;padding:0;border:0;overflow:hidden}
.qc legend{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.qc label{display:flex;align-items:center;gap:11px;min-height:44px;margin-top:2px;padding:7px 10px;border-radius:10px;cursor:pointer;transition:background .15s}
.qc label:first-of-type{margin-top:12px}
.qc label:hover{background:light-dark(#00000008,#ffffff0a)}
.qc label:has(:checked){background:color-mix(in srgb,var(--acc) 10%,transparent)}
.qc label span{flex:1;min-width:0}
.qc small{display:block;font-size:13px;color:var(--mut)}
.qc input[type=radio]{appearance:none;flex:none;width:18px;height:18px;margin:0;border-radius:50%;border:1.6px solid light-dark(#c3c7cc,#5a5e64);transition:border .15s;cursor:pointer}
.qc input[type=radio]:checked{border:5.5px solid var(--acc);background:#fff}
.qc :focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.qc input[type=text]{flex:1;min-width:0;height:30px;padding:0;border:0;background:none;color:inherit;font:inherit;outline:0}
.qc input::placeholder{color:var(--mut);opacity:1}
.qc footer{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:44px;margin:8px -8px 0 0}
.qc footer span{display:flex;align-items:center;gap:9px;min-width:0;overflow-wrap:anywhere}
.qc .qc-wait{color:var(--mut);font-size:13px}
.qc svg{flex:none;width:18px;fill:var(--acc)}.qc path{fill:none;stroke:#fff;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.qc button{height:36px;padding:0 14px;border:0;border-radius:9px;font:inherit;font-weight:500;cursor:pointer;background:none;color:var(--ink);transition:transform .12s}
.qc button:hover{background:light-dark(#0000000d,#ffffff14)}.qc button:active{transform:scale(.97)}
.qc .qc-main,.qc .qc-main:hover{background:var(--ink);color:var(--card)}
.qc .qc-main:disabled{background:var(--soft);color:var(--mut);cursor:default;transform:none}
@media (pointer:coarse){.qc input[type=text]{font-size:16px}}
@media (prefers-reduced-motion:reduce){.qc *{transition:none!important}}
`;
