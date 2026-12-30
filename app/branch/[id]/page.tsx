/** One branching conversation. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BRANCHES } from "@/content/more-2";
import { BranchRun } from "@/components/More2";
import "@/styles/feat-make.css";

const find = (id: string) => [...BRANCHES.es, ...BRANCHES.en].find((b) => b.id === id);
export function generateStaticParams() {
  return [...BRANCHES.es, ...BRANCHES.en].map((b) => ({ id: b.id }));
}
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const b = find((await params).id);
  return b ? { title: `${b.title[b.id.startsWith("es-") ? "en" : "es"]} · Loop Deck` } : {};
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const b = find((await params).id);
  if (!b) notFound();
  const course = b.id.startsWith("es-") ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <p>
        <a href={`/branch${course === "es" ? "?c=es" : ""}`}>← {en ? "All conversations" : "Todas las conversaciones"}</a>
      </p>
      <h1>
        {b.icon} {b.title[en ? "en" : "es"]}
      </h1>
      <section className="card">
        <BranchRun b={b} course={course} />
      </section>
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
