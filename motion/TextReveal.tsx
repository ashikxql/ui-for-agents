"use client";

import * as React from "react";

type Props = { children: string; /** Seconds between words */ step?: number };

/** Change the key to play it again. */
export function TextReveal({ children, step = 0.06 }: Props) {
  return (
    <span className="tr">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <span className="tr-all">{children}</span>
      <span aria-hidden="true">
        {children.split(" ").map((w, i) => (
          <React.Fragment key={i}><span className="tr-w" style={{ animationDelay: i * step + "s" }}>{w}</span> </React.Fragment>
        ))}
      </span>
    </span>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.tr{position:relative}
.tr-all{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.tr-w{display:inline-block;animation:tr-in .6s cubic-bezier(.2,.8,.2,1) both}
@keyframes tr-in{from{opacity:0;filter:blur(8px);transform:translateY(.45em)}}
@media (prefers-reduced-motion:reduce){.tr-w{animation:none}}
`;
