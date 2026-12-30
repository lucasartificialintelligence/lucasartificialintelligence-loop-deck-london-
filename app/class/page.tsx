/** A class playlist (30 Dec, the third 30 #22): the list is in the link, so there's no account and nothing stored. */
import type { Metadata } from "next";
import { PlaylistView } from "@/components/TeacherMore3";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Class playlist · Loop Deck", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string; p?: string }> }) {
  const sp = await searchParams;
  const course = sp.c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>📋 {en ? "Your class playlist" : "La lista de tu clase"}</h1>
      <p className="lead">{en ? "Your teacher picked these. Do each one out loud and tick it off." : "Tu profesor ha elegido estas. Haz cada una en voz alta y márcala."}</p>
      <PlaylistView course={course} p={sp.p ?? ""} />
      <p className="note">{en ? "Ticks stay on this screen only. Loop Deck keeps no recordings of your voice." : "Las marcas solo se quedan en esta pantalla. Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
