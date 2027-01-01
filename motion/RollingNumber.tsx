"use client";

import * as React from "react";

type Props = { value: number; format?: (value: number) => string };

export function RollingNumber({ value, format = (v) => v.toLocaleString("en-US") }: Props) {
  const text = format(value);
  return (
    <span className="rn" role="img" aria-label={text}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {text.split("").map((c, i) => {
        // Count from the right, so units stay units when the number grows.
        const key = text.length - i;
        return /\d/.test(c) ? (
          <span key={key} className="rn-d" aria-hidden="true">
            <span style={{ transform: `translateY(${-Number(c) * 10}%)` }}>{"0123456789".split("").map((n) => <i key={n}>{n}</i>)}</span>
          </span>
        ) : <span key={key + c} aria-hidden="true">{c}</span>;
      })}
    </span>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.rn{display:inline-flex;line-height:1.15;font-variant-numeric:tabular-nums}
.rn-d{height:1.15em;overflow:hidden;mask:linear-gradient(transparent,#000 14% 86%,transparent)}
.rn-d>span{display:block;transition:transform .7s cubic-bezier(.2,.9,.25,1)}
.rn i{display:block;height:1.15em;font-style:normal}
@media (prefers-reduced-motion:reduce){.rn *{transition:none!important}}
`;
