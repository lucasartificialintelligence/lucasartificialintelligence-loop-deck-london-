/** Coverage map (31 Dec, the sixth set #13): how much practice each can-do statement has, and where it's thin. */
import type { Metadata } from "next";
import { COURSE_MAP } from "@/content/course-map";
import { coverage } from "@/lib/coverage";
import { ENGLISH_COURSE } from "@/lib/brand";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Coverage map · Loop Deck", robots: { index: false } };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🗺️ Coverage map</h1>
      <p className="lead">Every can-do statement in both courses, with how many activities and spoken lines practise it. Thin ones (fewer than two activities, or under six lines) are flagged: that&apos;s where new content helps most.</p>
      {(["es", "en"] as const).map((c) => {
        const rows = coverage(c);
        const thin = rows.filter((r) => r.thin).length;
        return (
          <section key={c}>
            <h2>{c === "es" ? "Spanish course" : `${ENGLISH_COURSE} course`} · {thin} thin of {rows.length}</h2>
            {COURSE_MAP[c].map((s) => (
              <details key={s.id} className="card">
                <summary><b>{s.cefr} · {s.title.en}</b> · {rows.filter((r) => r.stage === s.id && r.thin).length} thin</summary>
                <table className="log">
                  <thead><tr><th>Can do</th><th>Activities</th><th>Lines</th><th /></tr></thead>
                  <tbody>
                    {rows.filter((r) => r.stage === s.id).map((r) => (
                      <tr key={r.id}><td>{r.goal}</td><td>{r.links}</td><td>{r.lines}</td><td>{r.thin ? "⚠️ thin" : "✓"}</td></tr>
                    ))}
                  </tbody>
                </table>
              </details>
            ))}
          </section>
        );
      })}
    </section>
  );
}
