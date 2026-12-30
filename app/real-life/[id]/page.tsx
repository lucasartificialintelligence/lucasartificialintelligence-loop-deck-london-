/** One real-life scene. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GROUPS, SCENES, sceneById } from "@/content/real-life";
import { ScenePage } from "@/components/RealLifePlay";
import "@/styles/feat-make.css";

export function generateStaticParams() {
  return [...SCENES.es, ...SCENES.en].map((s) => ({ id: s.id }));
}
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const s = sceneById((await params).id);
  return s ? { title: `${s.title[s.id.startsWith("es-") ? "en" : "es"]} · Loop Deck` } : {};
}

export default async function SceneRoute({ params }: { params: Promise<{ id: string }> }) {
  const s = sceneById((await params).id);
  if (!s) notFound();
  const course = s.id.startsWith("es-") ? "es" : "en";
  const en = course === "es";
  const q = course === "es" ? "?c=es" : "";
  return (
    <section className="mk">
      <p>
        <a href={`/real-life${q}#${s.group}`}>← {GROUPS[s.group][en ? "en" : "es"]}</a>
      </p>
      <h1>
        {s.icon} {s.title[en ? "en" : "es"]}
      </h1>
      <section className="card">
        <ScenePage scene={s} course={course} />
      </section>
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
