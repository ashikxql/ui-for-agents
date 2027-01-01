"use client";

import * as React from "react";

type Props = {
  question: string;
  /** Pass the text as it grows. Separate paragraphs with an empty line. */
  text: string;
  streaming: boolean;
  onStop?: () => void;
  onAgain?: () => void;
};

export function StreamedAnswer({ question, text, streaming, onStop, onAgain }: Props) {
  return (
    <section className="sa" aria-label="Answer" aria-busy={streaming}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <p className="sa-q">{question}</p>
      <div className="sa-a">
        {text.split("\n\n").map((para, i, all) => <p key={i}>{para}{streaming && i === all.length - 1 && <i aria-hidden="true" />}</p>)}
      </div>
      <footer>
        <span role="status">{streaming ? "Writing" : "Done"}</span>
        {streaming ? <button type="button" onClick={onStop}>Stop</button> : <button type="button" onClick={onAgain}>Ask again</button>}
      </footer>
    </section>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.sa{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#686d74,#9ca1a8);--line:light-dark(#0000000f,#ffffff14);--card:light-dark(#fff,#1b1c1e);--soft:light-dark(#f1f2f4,#2a2c2f);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;color:var(--ink);font:14px/1.45 Inter,system-ui,sans-serif;background:var(--card);border-radius:var(--kit-radius,16px);box-shadow:0 0 0 1px var(--line),0 1px 2px #0000000a,0 8px 24px -12px #0000001f;width:100%;max-width:480px;padding:16px 18px 10px}
.sa *{box-sizing:border-box}:where(.sa) button{padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.sa button:disabled{cursor:default}.sa :focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.sa p{margin:0;color:var(--ink);font-size:15px;line-height:1.6}.sa .sa-q{width:fit-content;max-width:85%;margin-left:auto;padding:9px 14px;border-radius:16px 16px 5px 16px;background:color-mix(in srgb,var(--acc) 15%,var(--card));line-height:1.4}
.sa-a{display:grid;align-content:start;gap:12px;min-height:150px;margin-top:18px}
.sa i{display:inline-block;width:9px;height:9px;margin-left:5px;border-radius:50%;background:var(--acc);animation:sa-beat .9s ease-in-out infinite alternate}
.sa footer{display:flex;align-items:center;justify-content:space-between;margin-top:10px;color:var(--mut)}.sa button{height:38px;margin-right:-6px;padding:0 13px;border-radius:10px;color:var(--ink);font-weight:500}.sa button:hover{background:var(--soft)}
@keyframes sa-beat{to{opacity:.35;transform:scale(.7)}}
@media (prefers-reduced-motion:reduce){.sa *{animation:none!important;transition:none!important}}
`;
