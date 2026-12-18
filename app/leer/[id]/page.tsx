import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReadAlong from "@/components/ReadAlong";
import { READINGS } from "@/content/readings";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const id = (await params).id;
  const r = READINGS.find((x) => x.id === id);
  return r ? { title: `${r.title.es} · ${r.title.en} · Loop Deck` } : {};
}

/** One story to read along (18 Dec). ?c=es: the Spanish course (Spanish on top); otherwise English on top. */
export default async function ReadPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ c?: string }> }) {
  const id = (await params).id;
  const r = READINGS.find((x) => x.id === id);
  if (!r) notFound();
  const learn = (await searchParams).c === "es" ? "es" : "en";
  return (
    <div lang={learn === "es" ? "en" : "es"}>
      <p className="note noprint">
        <a href={`/leer${learn === "es" ? "?c=es" : ""}`}>{learn === "es" ? "← All stories" : "← Todas las historias"}</a>
      </p>
      <ReadAlong r={r} learn={learn} />
    </div>
  );
}
