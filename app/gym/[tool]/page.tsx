/** One gym tool. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GYM, GYM_PAGES } from "@/content/gym";
import GymPick from "@/components/GymPick";
import "@/styles/feat-make.css";

export function generateStaticParams() {
  return GYM_PAGES.map((tool) => ({ tool }));
}
export const metadata: Metadata = { title: "Gym · Loop Deck" };

export default async function GymTool({ params, searchParams }: { params: Promise<{ tool: string }>; searchParams: Promise<{ c?: string }> }) {
  const tool = (await params).tool;
  const g = GYM.find((x) => x.id === tool && !x.href);
  if (!g) notFound();
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <p>
        <a href={`/gym${course === "es" ? "?c=es" : ""}`}>{en ? "← The gym" : "← El gimnasio"}</a>
      </p>
      <h1>
        {g.icon} {g.title[en ? "en" : "es"]}
      </h1>
      <section className="card">
        <GymPick tool={tool} course={course} />
      </section>
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
