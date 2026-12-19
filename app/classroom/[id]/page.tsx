import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Classroom from "@/components/Classroom";
import { LESSONS, groupOf, lesson } from "@/content/classroom";

export function generateStaticParams() {
  return LESSONS.map((l) => ({ id: l.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const l = lesson((await params).id);
  return { title: l ? `${l.title} · Loop Deck` : "Classroom · Loop Deck" };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const l = lesson((await params).id);
  if (!l) notFound();
  return (
    <div className="cls-page">
      <a className="note" href={l.lang === "es" ? "/classroom?c=es" : "/classroom"}>
        ← {l.lang === "es" ? "All lessons" : "Todas las clases"}
      </a>
      <h1 lang={l.lang}>🧑‍🏫 {l.title}</h1>
      <div className="cls-layout">
        <Classroom l={l} />
        <aside className="cls-aside" aria-label={l.lang === "es" ? "More lessons" : "Más clases"}>
          {LESSONS.filter((x) => x.lang === l.lang && groupOf(x) === groupOf(l)).map((x) => (
            <a key={x.id} href={`/classroom/${x.id}`} className={x.id === l.id ? "now" : ""} lang={x.lang}>
              <b>{x.title}</b>
              <small>
                {x.level} · {x.board.map((c) => c.rows[0]!.t).join(" · ")}
              </small>
            </a>
          ))}
        </aside>
      </div>
    </div>
  );
}
