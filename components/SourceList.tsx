"use client";

import * as React from "react";

export type Source = { title: string; site: string; quote: string; href?: string };

type Props = {
  /** Put [1], [2] in the text where a source supports it */
  answer: string;
  sources: Source[];
};

export function SourceList({ answer, sources }: Props) {
  const [at, setAt] = React.useState<number | null>(null);
  const on = (i: number) => ({ onPointerEnter: () => setAt(i), onPointerLeave: () => setAt(null), onFocus: () => setAt(i), onBlur: () => setAt(null) });
  return (
    <section className="sl" aria-label="Answer with sources">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <p>
        {answer.split(/(\[\d+\])/).map((part, k) => {
          const n = Number(part.match(/^\[(\d+)\]$/)?.[1]);
          return n && sources[n - 1] ? <button key={k} type="button" data-on={at === n - 1} aria-label={"Source " + n + ": " + sources[n - 1].title} {...on(n - 1)}>{n}</button> : part;
        })}
      </p>
      <ol>
        {sources.map((s, i) => (
          <li key={s.title} data-on={at === i} onPointerEnter={() => setAt(i)} onPointerLeave={() => setAt(null)}>
            <i aria-hidden="true">{i + 1}</i>
            <div><b>{s.href ? <a href={s.href}>{s.title}</a> : s.title}</b><span>{s.site}</span><q data-open={at === i}>{s.quote}</q></div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.sl{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#686d74,#9ca1a8);--line:light-dark(#0000000f,#ffffff14);--card:light-dark(#fff,#1b1c1e);--soft:light-dark(#f1f2f4,#2a2c2f);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;color:var(--ink);font:14px/1.45 Inter,system-ui,sans-serif;background:var(--card);border-radius:var(--kit-radius,16px);box-shadow:0 0 0 1px var(--line),0 1px 2px #0000000a,0 8px 24px -12px #0000001f;width:100%;max-width:480px;padding:20px 12px 10px}
.sl *{box-sizing:border-box}:where(.sl) button{padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.sl button:disabled{cursor:default}.sl :focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.sl>p{margin:0 10px 14px;color:var(--ink);font-size:16px;line-height:1.6}
.sl button,.sl i{display:inline-grid;place-items:center;min-width:20px;height:20px;padding:0 5px;border-radius:7px;background:var(--soft);color:var(--mut);font-size:12px;font-style:normal;font-weight:600;transition:background .15s,color .15s}
.sl button{margin-left:3px;vertical-align:2px}.sl [data-on=true]:is(button),.sl [data-on=true] i{background:var(--acc);color:#fff}
.sl ol{margin:0;padding:0;list-style:none}.sl li{display:flex;gap:11px;padding:9px 10px;border-radius:12px;transition:background .15s}.sl li[data-on=true]{background:light-dark(#00000008,#ffffff0a)}
.sl div{min-width:0}.sl b{font-weight:550}.sl a{color:inherit}.sl span{margin-left:8px;color:var(--mut);font-size:13px}
.sl q{display:block;max-height:0;overflow:hidden;color:var(--mut);font-size:13px;transition:max-height .25s}.sl q[data-open=true]{max-height:60px}
@media (prefers-reduced-motion:reduce){.sl *{animation:none!important;transition:none!important}}
`;
