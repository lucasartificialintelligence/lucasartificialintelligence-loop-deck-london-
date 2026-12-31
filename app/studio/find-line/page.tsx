"use client";
/**
 * Find any line and where it lives (31 Dec, the sixth set #19). Lessons are edited without code in the studio's lesson
 * editor (with every version kept); every other line lives in a content file, named here so a change is one edit.
 */
import { useEffect, useState } from "react";

type Hit = { t: string; where: string; href: string };
const SOURCE: [RegExp, string][] = [
  [/^\/(lesson|spanish)\//, "Studio → lesson editor (no code; every version kept)"],
  [/^\/real-life/, "content/real-life.ts"],
  [/^\/make/, "content/printables-*.ts"],
  [/^\/work/, "content/more-3.ts or content/more-6.ts"],
  [/^\/spanish-world/, "content/countries.ts, countries-new.ts or countries-extra.ts"],
  [/^\/(teen|newcomer)/, "content/more-4.ts"],
  [/^\/(offices|parents-abroad|teach\/cross)/, "content/more-5.ts"],
  [/^\/messages/, "content/more-3.ts"],
];
const sourceOf = (href: string) => SOURCE.find(([re]) => re.test(href))?.[1] ?? "content/";

export default function Page() {
  const [course, setCourse] = useState<"es" | "en">("es");
  const [all, setAll] = useState<Hit[]>([]);
  const [q, setQ] = useState("");
  useEffect(() => {
    void fetch(`/phrases-${course}.json`).then((r) => r.json()).then(setAll).catch(() => setAll([]));
  }, [course]);
  const hits = q.length < 2 ? [] : all.filter((h) => h.t.toLowerCase().includes(q.toLowerCase())).slice(0, 40);
  return (
    <section className="mk">
      <h1>🔎 Find a line to change</h1>
      <p className="lead">Type part of any line to see where it is and where to change it.</p>
      <p className="row">
        <button className={`rp-chip ${course === "es" ? "on" : ""}`} onClick={() => setCourse("es")}>Spanish course</button>
        <button className={`rp-chip ${course === "en" ? "on" : ""}`} onClick={() => setCourse("en")}>English course</button>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="¿Dónde está…" aria-label="Search lines" />
      </p>
      <table className="log">
        <tbody>
          {hits.map((h) => (
            <tr key={h.t + h.href}><td>{h.t}</td><td className="small">{h.where}</td><td className="small"><a href={h.href}>{h.href}</a><br /><code>{sourceOf(h.href)}</code></td></tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
