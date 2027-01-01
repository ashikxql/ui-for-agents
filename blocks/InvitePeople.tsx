"use client";

import * as React from "react";

export type Role = "Viewer" | "Editor" | "Admin";
export type Invite = { email: string; role: Role };

type Props = { team: Invite[]; onInvite?: (invite: Invite) => void; onChange?: (team: Invite[]) => void };

const roles: Role[] = ["Viewer", "Editor", "Admin"];

export function InvitePeople({ team, onInvite, onChange }: Props) {
  const id = React.useId();
  const [list, setList] = React.useState(team);
  const [email, setEmail] = React.useState("");
  const [role, setRole] = React.useState<Role>("Editor");
  const [error, setError] = React.useState("");
  const save = (next: Invite[]) => { setList(next); onChange?.(next); };
  const add = (e: React.FormEvent) => {
    e.preventDefault();
    const v = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return setError("Enter a full email address.");
    if (list.some((p) => p.email === v)) return setError("This person is already on the team.");
    save([{ email: v, role }, ...list]);
    onInvite?.({ email: v, role });
    setEmail("");
  };
  const picker = (value: Role, set: (r: Role) => void, label: string) => (
    <select value={value} aria-label={label} onChange={(e) => set(e.target.value as Role)}>
      {roles.map((r) => <option key={r}>{r}</option>)}
    </select>
  );

  return (
    <section className="ip" aria-label="Invite people">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <b>Invite people</b>
      <form onSubmit={add} noValidate>
        <div>
          <input id={id} type="email" value={email} placeholder="name@company.com" aria-label="Email" aria-invalid={!!error} aria-describedby={id + "e"}
            onChange={(e) => { setEmail(e.target.value); setError(""); }} />
          {picker(role, setRole, "Role for the new person")}
        </div>
        <button type="submit">Invite</button>
      </form>
      <p id={id + "e"} aria-live="polite">{error}</p>
      <ul>
        {list.map((p) => (
          <li key={p.email}>
            <i aria-hidden="true">{p.email[0].toUpperCase()}</i>
            <span>{p.email}</span>
            {picker(p.role, (r) => save(list.map((x) => (x.email === p.email ? { ...x, role: r } : x))), "Role for " + p.email)}
            <button type="button" aria-label={"Remove " + p.email} onClick={() => save(list.filter((x) => x.email !== p.email))}>
              <svg viewBox="0 0 16 16"><path d="m4.5 4.5 7 7m0-7-7 7" /></svg>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.ip{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#686d74,#9ca1a8);--line:light-dark(#0000000f,#ffffff14);--card:light-dark(#fff,#1b1c1e);--soft:light-dark(#f1f2f4,#2a2c2f);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;color:var(--ink);font:14px/1.45 Inter,system-ui,sans-serif;background:var(--card);border-radius:var(--kit-radius,16px);box-shadow:0 0 0 1px var(--line),0 1px 2px #0000000a,0 8px 24px -12px #0000001f;width:100%;max-width:480px;padding:18px 20px 12px}
.ip *{box-sizing:border-box}:where(.ip) button{padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.ip button:disabled{cursor:default}.ip :focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.ip b{font-size:16px;font-weight:600}
.ip form{display:flex;gap:8px;margin-top:14px}
.ip form div{display:flex;flex:1;min-width:0;border-radius:11px;background:var(--soft)}
.ip form div:focus-within{box-shadow:0 0 0 2px var(--acc)}
.ip input{flex:1;min-width:0;height:42px;padding:0 0 0 13px;border:0;background:none;color:inherit;font:inherit;font-size:16px;outline:0!important}
.ip input::placeholder{color:var(--mut);opacity:1}
.ip select{height:42px;padding:0 6px;border:0;border-radius:9px;background:transparent;color:var(--mut);font:inherit;cursor:pointer}.ip option{color:#16181b;background:#fff}
.ip form button{height:42px;padding:0 16px;border-radius:11px;background:var(--ink);color:var(--card);font-weight:550}
.ip p{min-height:20px;margin:6px 0 4px;color:light-dark(#b3382c,#ff9a8f);font-size:13px}
.ip ul{margin:0;padding:0;list-style:none}.ip li{display:flex;align-items:center;gap:10px;min-height:46px}
.ip li i{display:grid;place-items:center;flex:none;width:28px;height:28px;border-radius:50%;background:color-mix(in srgb,var(--acc) 18%,var(--card));font-style:normal;font-size:13px;font-weight:600}
.ip li span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ip li button{display:grid;place-items:center;width:34px;height:34px;margin-right:-8px;border-radius:9px;color:var(--mut)}.ip li button:hover{background:var(--soft);color:var(--ink)}
.ip svg{width:16px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round}
@media (prefers-reduced-motion:reduce){.ip *{animation:none!important;transition:none!important}}
`;
