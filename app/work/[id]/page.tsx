/** Workplace packs (30 Dec, the third 30 #26): hospitality and front-desk phrases. No medical advice. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WORK } from "@/content/more-3";
import { SayLine } from "@/components/More2";
import PrintNow from "@/components/PrintNow";
import "@/styles/feat-make.css";

export function generateStaticParams() {
  return WORK.es.map((w) => ({ id: w.id }));
}
export const metadata: Metadata = { title: "Workplace pack · Loop Deck" };

export default async function Page({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  const { id } = await params;
  const w = WORK[course].find((x) => x.id === id);
  if (!w) notFound();
  const q = en ? "?c=es" : "";
  return (
    <section className="mk-index">
      <h1>
        {w.icon} {w.title}
      </h1>
      <p className="lead">{w.note}</p>
      <div className="mk-grid">
        {w.groups.map((g) => (
          <section key={g.head} className="card">
            <h2>{g.head}</h2>
            <ul lang={course}>
              {g.lines.map(([say, means]) => (
                <li key={say}>
                  <SayLine text={say} course={course} /> <span className="muted small">· {means}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="row noprint">
        <a className="btn ghost" href={`/real-life/${course}-work-${w.id === "reception" ? "care" : "hospitality"}${q}`}>🌍 {en ? "Practise it as a scene" : "Practícalo como escena"}</a>
        {WORK[course]
          .filter((x) => x.id !== w.id)
          .map((x) => (
            <a key={x.id} className="btn ghost" href={`/work/${x.id}${q}`}>
              {x.icon} {x.title}
            </a>
          ))}
        <PrintNow label={en ? "Print the phrase sheet" : "Imprime la hoja de frases"} />
      </p>
    </section>
  );
}
