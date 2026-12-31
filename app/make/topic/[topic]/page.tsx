/** A whole topic in one print (28 Dec, #40): every piece of the topic, then (with the button) every teacher's key. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HOW, PRINTABLES, TOPICS, type TopicId } from "@/content/printables";
import MakeSheet, { MakeKey } from "@/components/MakeSheet";
import { MakePrint } from "@/components/MakePlay";
import "@/styles/feat-make.css";

export function generateStaticParams() {
  return TOPICS.map((t) => ({ topic: t.id }));
}
export const metadata: Metadata = { title: "Cut and make: a whole topic · Loop Deck" };

export default async function MakeTopic({ params, searchParams }: { params: Promise<{ topic: string }>; searchParams: Promise<{ c?: string }> }) {
  const id = (await params).topic as TopicId;
  const t = TOPICS.find((x) => x.id === id);
  if (!t) notFound();
  const course = (await searchParams).c === "es" ? "es" : "en";
  const ui = course === "es" ? "en" : "es";
  const en = ui === "en";
  const q = course === "es" ? "?c=es" : "";
  const items = PRINTABLES[course].filter((p) => p.topic === id);
  if (!items.length) notFound();
  return (
    <section className="mk">
      <div className="no-print mk-top">
        <p>
          <a href={`/make${q}#${id}`}>{en ? "← Cut and make" : "← Recorta y monta"}</a>
        </p>
        <h1>
          {t.icon} {t.title[ui]}: {en ? "the whole topic" : "todo el tema"}
        </h1>
        <p className="no-print">
          <a className="btn small" href={`/make/topic/${t.id}/print${course === "es" ? "?c=es" : ""}`}>
            🖨️ {en ? "Print every piece as one PDF" : "Imprime todas las piezas en un PDF"}
          </a>
        </p>
        <ul className="mk-contents">
          {items.map((p) => (
            <li key={p.id}>
              <a href={`/make/${p.id}${q}`}>
                {p.icon} {p.title[ui]}
              </a>{" "}
              <span className="mk-level">{p.level}</span>
            </li>
          ))}
        </ul>
        <MakePrint ui={ui} />
      </div>
      <div className="mk-pages">
        {items.map((p) => (
          <MakeSheet key={p.id} p={p} ui={ui} />
        ))}
      </div>
      <div className="mk-keypage mk-keys-all">
        {items.map((p) => (
          <MakeKey key={p.id} p={p} ui={ui} how={HOW[p.kind]} />
        ))}
      </div>
    </section>
  );
}
