"use client";

import * as React from "react";

export type Cycle = "monthly" | "yearly";

type Props = {
  /** People who already use a seat */
  members: string[];
  /** Seats paid for today */
  seats: number;
  cycle?: Cycle;
  max?: number;
  /** Dollars per seat per month */
  price?: Record<Cycle, number>;
  onSave?: (seats: number, cycle: Cycle) => void;
};

const hues = [212, 158, 28, 340, 262, 190, 48, 8];
const initials = (n: string) => n.split(" ").map((w) => w[0]).slice(0, 2).join("");

export function SeatPicker({ members, seats, cycle = "monthly", max = 20, price = { monthly: 12, yearly: 10 }, onSave }: Props) {
  const [saved, setSaved] = React.useState({ seats, cycle });
  const [draft, setDraft] = React.useState({ seats, cycle });
  const min = Math.max(1, members.length);
  const pick = (n: number) => setDraft((d) => ({ ...d, seats: Math.min(max, Math.max(min, n)) }));

  const total = draft.seats * price[draft.cycle];
  const change = draft.seats - saved.seats;
  const switched = draft.cycle !== saved.cycle;
  const dirty = change !== 0 || switched;
  const s = Math.abs(change) === 1 ? "" : "s";
  const action = !dirty
    ? "No changes"
    : change === 0
      ? "Switch to " + draft.cycle
      : (change > 0 ? "Add " : "Remove ") + Math.abs(change) + " seat" + s;

  return (
    <section className="sp" aria-label="Seats">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <header>
        <b>Seats</b>
        <span>{members.length} of {draft.seats} in use</span>
        <div className="sp-cycle" role="group" aria-label="Billing">
          {(["monthly", "yearly"] as const).map((c) => (
            <button key={c} type="button" aria-pressed={draft.cycle === c} onClick={() => setDraft((d) => ({ ...d, cycle: c }))}>
              {c === "monthly" ? "Monthly" : "Yearly"}
            </button>
          ))}
        </div>
      </header>

      <div className="sp-grid">
        {Array.from({ length: max }, (_, i) => {
          const name = members[i];
          const kind = name ? "used" : i < draft.seats ? (i < saved.seats ? "free" : "new") : i < saved.seats ? "cut" : "off";
          return (
            <button
              key={i}
              type="button"
              data-kind={kind}
              disabled={!!name}
              title={name}
              aria-label={name ?? "Set to " + (i + 1) + " seats"}
              style={name ? ({ "--h": hues[i % hues.length] } as React.CSSProperties) : undefined}
              onClick={() => pick(i + 1 === draft.seats ? i : i + 1)}
            >
              {name && initials(name)}
            </button>
          );
        })}
      </div>

      <footer>
        <div className="sp-step">
          <button type="button" aria-label="One seat fewer" disabled={draft.seats <= min} onClick={() => pick(draft.seats - 1)}>
            <svg viewBox="0 0 16 16"><path d="M3.5 8h9" /></svg>
          </button>
          <output>{draft.seats}</output>
          <button type="button" aria-label="One seat more" disabled={draft.seats >= max} onClick={() => pick(draft.seats + 1)}>
            <svg viewBox="0 0 16 16"><path d="M8 3.5v9M3.5 8h9" /></svg>
          </button>
        </div>
        <p><strong>${total}</strong> / month{draft.cycle === "yearly" && <small>Billed ${total * 12} yearly</small>}</p>
        <button
          type="button"
          className="sp-main"
          disabled={!dirty}
          onClick={() => {
            setSaved(draft);
            onSave?.(draft.seats, draft.cycle);
          }}
        >
          {action}
        </button>
      </footer>
    </section>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.sp{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#686d74,#9ca1a8);--line:light-dark(#0000000f,#ffffff14);--card:light-dark(#fff,#1b1c1e);--soft:light-dark(#f1f2f4,#2a2c2f);
  box-sizing:border-box;width:100%;max-width:500px;padding:16px 20px;border-radius:var(--kit-radius,16px);background:var(--card);color:var(--ink);
  font:14px/1.45 Inter,system-ui,sans-serif;font-variant-numeric:tabular-nums;box-shadow:0 0 0 1px var(--line),0 1px 2px #0000000a,0 8px 24px -12px #0000001f}
.sp *{box-sizing:border-box}
.sp header{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.sp b{font-weight:550}.sp header>span{color:var(--mut)}
.sp button{border:0;padding:0;font:inherit;color:inherit;cursor:pointer}
.sp button:disabled{cursor:default}
.sp button:focus-visible{outline:2px solid var(--kit-accent,#1f7aff);outline-offset:2px}
.sp-cycle{display:flex;margin-left:auto;padding:3px;border-radius:10px;background:var(--soft)}
.sp .sp-cycle button{height:30px;padding:0 11px;border-radius:7px;background:none;color:var(--mut);font-size:13px;font-weight:500}
.sp .sp-cycle [aria-pressed=true]{background:light-dark(#fff,#44474c);color:var(--ink);box-shadow:0 1px 2px #0000001f}
.sp-grid{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:8px;margin:16px 0 18px}
.sp .sp-grid button{aspect-ratio:1;border-radius:28%;font-size:13px;font-weight:550;background:none;transition:background .2s,box-shadow .2s,transform .2s}
.sp .sp-grid [data-kind=used]{background:light-dark(hsl(var(--h) 85% 92%),hsl(var(--h) 38% 24%));color:light-dark(hsl(var(--h) 70% 30%),hsl(var(--h) 85% 82%))}
.sp .sp-grid [data-kind=free]{background:light-dark(#e3e6e9,#383b3f)}
.sp .sp-grid [data-kind=new]{background:var(--kit-accent,#1f7aff);animation:sp-pop .28s cubic-bezier(.2,1.5,.4,1)}
.sp-grid [data-kind=cut]{box-shadow:inset 0 0 0 1.5px light-dark(#e98d83,#a8554c)}
.sp-grid [data-kind=off]{box-shadow:inset 0 0 0 1.5px light-dark(#e6e8ea,#34373a)}
.sp-grid [data-kind=off]:hover{box-shadow:inset 0 0 0 1.5px var(--kit-accent,#1f7aff)}
.sp footer{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px}
.sp-step{display:flex;align-items:center;border-radius:10px;background:var(--soft)}
.sp-step button{width:38px;height:40px;background:none;border-radius:10px}
.sp-step button:disabled{opacity:.35}
.sp-step svg{display:block;width:16px;margin:auto;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round}
.sp-step output{width:24px;text-align:center;font-weight:550}
.sp footer p{flex:1 1 100px;margin:0;color:var(--mut)}
.sp footer strong{font-size:20px;font-weight:600;letter-spacing:-.02em;color:var(--ink)}
.sp footer small{display:block;font-size:13px}
.sp .sp-main{min-width:126px;height:40px;padding:0 14px;border-radius:10px;background:var(--ink);color:var(--card);font-weight:500;transition:transform .12s,background .2s}
.sp .sp-main:active{transform:scale(.97)}
.sp .sp-main:disabled{background:var(--soft);color:var(--mut);transform:none}
@media (max-width:440px){.sp-grid{gap:5px}.sp .sp-grid button{font-size:11px}.sp .sp-main{width:100%}}
@keyframes sp-pop{from{transform:scale(.7)}}
@media (prefers-reduced-motion:reduce){.sp *{animation:none!important;transition:none!important}}
`;
