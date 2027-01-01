"use client";

import * as React from "react";

type Props = {
  name: string;
  /** Only pass the full key when it is safe to show */
  value: string;
  lastUsed: string;
  onRevoke: () => void;
};

export function ApiKeyRow({ name, value, lastUsed, onRevoke }: Props) {
  const [shown, setShown] = React.useState(false);
  const [asking, setAsking] = React.useState(false);
  const [note, setNote] = React.useState("");
  const copy = async () => {
    try { await navigator.clipboard.writeText(value); setNote("Copied"); }
    catch { setShown(true); setNote("Select to copy"); }
    setTimeout(() => setNote(""), 1600);
  };

  return (
    <div className="ak">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <p><b>{name}</b><span>{lastUsed}</span></p>
      {asking ? (
        <div className="ak-ask" role="group" aria-label={"Revoke " + name}>
          <span>Apps using this key will stop working.</span>
          <button type="button" autoFocus onClick={() => setAsking(false)}>Keep</button>
          <button type="button" className="ak-bad" onClick={onRevoke}>Revoke</button>
        </div>
      ) : (
        <div className="ak-key">
          <code>{shown ? value : value.slice(0, 7) + "•".repeat(10) + value.slice(-4)}</code>
          <button type="button" aria-pressed={shown} onClick={() => setShown(!shown)}>{shown ? "Hide" : "Show"}</button>
          <button type="button" onClick={copy}>{note || "Copy"}</button>
          <button type="button" className="ak-red" onClick={() => setAsking(true)}>Revoke</button>
        </div>
      )}
    </div>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.ak{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#686d74,#9ca1a8);--line:light-dark(#0000000f,#ffffff14);--card:light-dark(#fff,#1b1c1e);--soft:light-dark(#f1f2f4,#2a2c2f);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;color:var(--ink);font:14px/1.45 Inter,system-ui,sans-serif;background:var(--card);border-radius:var(--kit-radius,16px);box-shadow:0 0 0 1px var(--line),0 1px 2px #0000000a,0 8px 24px -12px #0000001f;width:100%;max-width:500px;padding:16px 12px 10px 18px}
.ak *{box-sizing:border-box}:where(.ak) button{padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.ak button:disabled{cursor:default}.ak :focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.ak p{color:var(--ink);display:flex;justify-content:space-between;gap:12px;margin:0 6px 8px 0}.ak b{font-weight:550}.ak p span{color:var(--mut);font-size:13px}
.ak-key,.ak-ask{display:flex;flex-wrap:wrap;align-items:center;gap:2px;min-height:40px}
.ak code{flex:1 1 200px;min-width:0;font:13px ui-monospace,SFMono-Regular,Menlo,monospace;overflow-wrap:anywhere}
.ak button{height:36px;padding:0 11px;border-radius:9px;font-weight:500;color:var(--mut)}
.ak button:hover{background:var(--soft);color:var(--ink)}
.ak .ak-red:hover{color:light-dark(#b3382c,#ff9a8f)}
.ak-ask span{flex:1 1 200px;color:light-dark(#b3382c,#ff9a8f);font-size:13px}
.ak .ak-bad,.ak .ak-bad:hover{background:#c93f34;color:#fff}
@media (prefers-reduced-motion:reduce){.ak *{animation:none!important;transition:none!important}}
`;
