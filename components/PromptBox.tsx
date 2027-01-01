"use client";

import * as React from "react";

export type PromptBoxProps = {
  placeholder?: string;
  suggestions?: string[];
  /** Shows Stop in place of Send */
  busy?: boolean;
  onSend: (text: string) => void;
  onStop?: () => void;
};

export function PromptBox({ placeholder = "Ask for anything", suggestions = [], busy, onSend, onStop }: PromptBoxProps) {
  const [text, setText] = React.useState("");
  const box = React.useRef<HTMLTextAreaElement>(null);
  React.useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 180) + "px";
  }, [text]);
  const send = () => {
    if (!text.trim() || busy) return;
    onSend(text.trim());
    setText("");
  };

  return (
    <form className="pb" onSubmit={(e) => { e.preventDefault(); send(); }}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <textarea
        ref={box}
        rows={1}
        value={text}
        placeholder={placeholder}
        aria-label={placeholder}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(); }
        }}
      />
      <div className="pb-row">
        <div className="pb-tips">
          {!text && !busy && suggestions.map((s) => (
            <button key={s} type="button" onClick={() => { setText(s); box.current?.focus(); }}>{s}</button>
          ))}
          {busy && <span role="status">Working on it</span>}
        </div>
        {busy ? (
          <button type="button" className="pb-go" aria-label="Stop" onClick={onStop}>
            <svg viewBox="0 0 16 16"><rect x="4.5" y="4.5" width="7" height="7" rx="1.5" fill="currentColor" stroke="none" /></svg>
          </button>
        ) : (
          <button type="submit" className="pb-go" aria-label="Send" disabled={!text.trim()}>
            <svg viewBox="0 0 16 16"><path d="M8 12.5v-9M4 7.2 8 3.3l4 3.9" /></svg>
          </button>
        )}
      </div>
    </form>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.pb{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#686d74,#9ca1a8);--line:light-dark(#0000000f,#ffffff14);--card:light-dark(#fff,#1b1c1e);--soft:light-dark(#f1f2f4,#2a2c2f);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;color:var(--ink);font:14px/1.45 Inter,system-ui,sans-serif;background:var(--card);border-radius:var(--kit-radius,16px);box-shadow:0 0 0 1px var(--line),0 1px 2px #0000000a,0 8px 24px -12px #0000001f;width:100%;max-width:480px;padding:14px 12px 10px 18px;transition:box-shadow .2s}
.pb:focus-within{box-shadow:0 0 0 1.5px var(--acc),0 8px 24px -12px #0000001f}
.pb *{box-sizing:border-box}:where(.pb) button{padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.pb button:disabled{cursor:default}.pb :focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.pb textarea{display:block;width:100%;padding:4px 6px 4px 0;border:0;background:none;color:inherit;font:inherit;font-size:16px;resize:none;outline:0}
.pb textarea::placeholder{color:var(--mut);opacity:1}
.pb-row{display:flex;align-items:end;gap:10px;margin-top:12px}
.pb-tips{display:flex;flex:1;flex-wrap:wrap;gap:6px;min-width:0;margin-left:-6px}
.pb-tips button,.pb-tips span{padding:6px 11px;border-radius:16px;color:var(--mut);font-size:13px;text-align:left}
.pb-tips button{background:var(--soft)}.pb-tips button:hover{color:var(--ink)}
.pb .pb-go{display:grid;place-items:center;flex:none;width:36px;height:36px;border-radius:50%;background:var(--ink);color:var(--card);transition:background .2s,transform .12s}
.pb .pb-go:active{transform:scale(.93)}.pb .pb-go:disabled{background:var(--soft);color:var(--mut)}
.pb svg{width:17px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
@media (prefers-reduced-motion:reduce){.pb *{animation:none!important;transition:none!important}}
`;
