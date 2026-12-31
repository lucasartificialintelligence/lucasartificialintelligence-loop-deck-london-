/** One long conversation. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LONG } from "@/content/more-4";
import { LongRun } from "@/components/More4";
import "@/styles/feat-make.css";

const all = () => [...LONG.es, ...LONG.en];
export function generateStaticParams() {
  return all().map((b) => ({ id: b.id }));
}
export const metadata: Metadata = { title: "Long conversation · Loop Deck" };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const b = all().find((x) => x.id === id);
  if (!b) notFound();
  const course = b.id.startsWith("es-") ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <p>
        <a href={`/long${course === "es" ? "?c=es" : ""}`}>← {en ? "All long conversations" : "Todas las conversaciones largas"}</a>
      </p>
      <h1>
        {b.icon} {b.title[en ? "en" : "es"]}
      </h1>
      <section className="card">
        <LongRun b={b} course={course} />
      </section>
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
