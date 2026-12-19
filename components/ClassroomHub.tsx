"use client";
/** The classroom page's three tabs (19 Dec), so the list never feels like a wall: lessons done on this device get a tick. */
import { useEffect, useState } from "react";
import type { Group, Lesson } from "@/content/classroom";

const TABS: Record<"en" | "es", Record<Group, string>> = {
  en: { foundations: "🧱 Foundations", past: "⏪ Past & contrast", local: "🗣️ Speak like a local" },
  es: { foundations: "🧱 Lo básico", past: "⏪ Pasado y contrastes", local: "🗣️ Habla como un nativo" },
};

export default function ClassroomHub({ lessons, c }: { lessons: { id: string; title: string; level: string; group: Group; peek: string }[]; c: "en" | "es" }) {
  const ui = c === "es" ? "en" : "es";
  const [tab, setTab] = useState<Group>("foundations");
  const [done, setDone] = useState<Record<string, string>>({});
  useEffect(() => {
    try {
      setDone(JSON.parse(localStorage.getItem("loopdeck.classroom") ?? "{}") as Record<string, string>);
    } catch {
      /* private mode */
    }
  }, []);
  const shown = lessons.filter((l) => l.group === tab);
  return (
    <>
      <div className="dg-chips cls-tabs" role="tablist">
        {(Object.keys(TABS[ui]) as Group[]).map((g) => (
          <button key={g} role="tab" aria-selected={tab === g} className={tab === g ? "on" : ""} onClick={() => setTab(g)}>
            {TABS[ui][g]} <small>{lessons.filter((l) => l.group === g).length}</small>
          </button>
        ))}
      </div>
      <div className="cine-list" role="tabpanel">
        {shown.map((l) => (
          <a key={l.id} className="cine-card card" href={`/classroom/${l.id}`}>
            <span className="cls-thumb" lang={c} aria-hidden>
              {l.peek.split(" · ").slice(0, 2).map((x, k) => (k ? <i key={k}>{x}</i> : <span key={k}>{x}</span>))}
            </span>
            <b lang={c}>
              {done[l.id] ? "✓ " : ""}
              {l.title}
            </b>
            <small>{l.level}</small>
            <span className="note" lang={c}>
              {l.peek}
            </span>
            <span className="btn">{ui === "en" ? "▶ Go to class" : "▶ Ir a clase"}</span>
          </a>
        ))}
      </div>
    </>
  );
}
export type { Lesson };
