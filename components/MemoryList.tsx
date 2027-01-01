"use client";

import * as React from "react";

export type Memory = { id: string; text: string; from: string };

type Props = { items: Memory[]; onChange: (items: Memory[]) => void };

export function MemoryList({ items, onChange }: Props) {
  const [list, setList] = React.useState(items);
  const [edit, setEdit] = React.useState<string | null>(null);
  const [text, setText] = React.useState("");
  const [gone, setGone] = React.useState<{ item: Memory; at: number } | null>(null);
  const save = (next: Memory[]) => { setList(next); onChange(next); };
  const keep = (id: string) => {
    if (text.trim()) save(list.map((m) => (m.id === id ? { ...m, text: text.trim() } : m)));
    setEdit(null);
  };
  return (
    <section className="ml" aria-label="What the agent remembers">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <header><b>What it remembers</b><span>{list.length}</span></header>
      <ul>
        {list.map((m, at) => (
          <li key={m.id}>
            {edit === m.id ? (
              <form onSubmit={(e) => { e.preventDefault(); keep(m.id); }}>
                <input autoFocus value={text} aria-label="Memory" onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Escape") setEdit(null); }} />
                <button type="submit">Save</button>
              </form>
            ) : (
              <><p>{m.text}<small>{m.from}</small></p>
                <button type="button" onClick={() => { setEdit(m.id); setText(m.text); }}>Edit</button>
                <button type="button" onClick={() => { setGone({ item: m, at }); save(list.filter((x) => x.id !== m.id)); }}>Forget</button></>
            )}
          </li>
        ))}
      </ul>
      <footer role="status">
        {gone ? <><span>Forgotten.</span><button type="button" onClick={() => { const n = [...list]; n.splice(gone.at, 0, gone.item); save(n); setGone(null); }}>Undo</button></> : <span>Used in every new run.</span>}
      </footer>
    </section>
  );
}

/* Light and dark follow the parent's color-scheme.
   Set --kit-accent and --kit-radius on any parent to restyle. */
const css = `
.ml{--ink:light-dark(#16181b,#f1f2f3);--mut:light-dark(#686d74,#9ca1a8);--line:light-dark(#0000000f,#ffffff14);--card:light-dark(#fff,#1b1c1e);--soft:light-dark(#f1f2f4,#2a2c2f);--acc:var(--kit-accent,#1f7aff);
  box-sizing:border-box;color:var(--ink);font:14px/1.45 Inter,system-ui,sans-serif;background:var(--card);border-radius:var(--kit-radius,16px);box-shadow:0 0 0 1px var(--line),0 1px 2px #0000000a,0 8px 24px -12px #0000001f;width:100%;max-width:460px;padding:18px 12px 8px 20px}
.ml *{box-sizing:border-box}:where(.ml) button{padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.ml button:disabled{cursor:default}.ml :focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.ml header{display:flex;justify-content:space-between;margin-right:8px}.ml b{font-weight:550}.ml header span,.ml footer{color:var(--mut)}
.ml ul{margin:8px 0 0;padding:0;list-style:none}.ml li{display:flex;align-items:center;gap:2px;min-height:58px;border-bottom:1px solid var(--line)}
.ml p{flex:1;min-width:0;margin:0;color:var(--ink)}.ml small{display:block;color:var(--mut);font-size:13px}
.ml button{height:36px;padding:0 10px;border-radius:9px;color:var(--mut);font-weight:500}.ml button:hover{background:var(--soft);color:var(--ink)}
.ml form{display:flex;flex:1;gap:6px}.ml input{flex:1;min-width:0;height:38px;padding:0 11px;border:0;border-radius:10px;background:var(--soft);color:inherit;font:inherit;font-size:16px}
.ml footer{display:flex;align-items:center;gap:6px;min-height:44px;font-size:13px}
@media (prefers-reduced-motion:reduce){.ml *{animation:none!important;transition:none!important}}
`;
