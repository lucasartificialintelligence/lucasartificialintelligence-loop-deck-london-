"use client";
/**
 * The class wall (28 Dec, #44): every «I can now…» from the cut-and-make pieces, ticked by the class as a whole. Kept on
 * this device only, with the date ticked; nothing about any pupil. Prints as a poster: "We can now…".
 */
import { useEffect, useState } from "react";
import { PRINTABLES, TOPICS } from "@/content/printables";

export default function ClassWall({ course }: { course: "en" | "es" }) {
  const ui = course === "es" ? "en" : "es";
  const en = ui === "en";
  const KEY = `loopdeck.classwall.${course}`;
  const [done, setDone] = useState<Record<string, string>>({});
  useEffect(() => {
    try {
      setDone(JSON.parse(localStorage.getItem(KEY) || "{}"));
    } catch {
      /* private mode */
    }
  }, [KEY]);
  const toggle = (k: string) =>
    setDone((d) => {
      const n = { ...d };
      if (n[k]) delete n[k];
      else n[k] = new Date().toISOString().slice(0, 10);
      try {
        localStorage.setItem(KEY, JSON.stringify(n));
      } catch {
        /* private mode */
      }
      return n;
    });
  const groups = TOPICS.map((t) => ({ t, items: [...new Set(PRINTABLES[course].filter((p) => p.topic === t.id && p.topic !== "classroom").map((p) => p.canNow))] })).filter((g) => g.items.length);
  const count = Object.keys(done).length;
  return (
    <div className="wall">
      <p className="lead no-print">
        {en ? `${count} ticked. Tick a line when the class can say it without looking.` : `${count} marcadas. Marca una frase cuando la clase sepa decirlo sin mirar.`}{" "}
        <button className="btn ghost small" onClick={() => window.print()}>
          🖨️ {en ? "Print our wall" : "Imprimir nuestro mural"}
        </button>
      </p>
      <h2 className="print-only">{en ? "We can now…" : "Ya sabemos…"}</h2>
      <div className="wall-grid">
        {groups.map(({ t, items }) => (
          <section key={t.id} className="card">
            <h3>
              {t.icon} {t.title[ui]}
            </h3>
            <ul>
              {items.map((it) => (
                <li key={it} className={done[it] ? "got" : "no-print-if-empty"}>
                  <label>
                    <input type="checkbox" checked={!!done[it]} onChange={() => toggle(it)} /> {en ? "We can" : "Sabemos"} {it}
                    {done[it] && <small className="muted"> · {done[it]}</small>}
                  </label>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
