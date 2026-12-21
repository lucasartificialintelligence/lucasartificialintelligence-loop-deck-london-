import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClashChapter from "@/components/ClashChapter";
import { CHAPTERS, chapter } from "@/content/chapters";
import { lesson } from "@/content/classroom";

export function generateStaticParams() {
  return CHAPTERS.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const c = chapter((await params).id);
  return { title: c ? `${c.title} · Loop Deck` : "Loop Deck" };
}

/** A clash chapter (21 Dec): a short story read along, built on one Classroom pair. */
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const c = chapter((await params).id);
  if (!c) notFound();
  const l = lesson(c.lesson);
  const ui = c.lang === "es" ? "en" : "es";
  return (
    <div className="chapters">
      <a className="note" href={`/classroom/${c.lesson}`}>
        ← {ui === "en" ? "Classroom" : "Clase"}: {l?.title}
      </a>
      <h1 lang={c.lang}>📖 {c.title}</h1>
      <ClashChapter ch={c} />
    </div>
  );
}
