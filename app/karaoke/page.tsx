import type { Metadata } from "next";
import KaraokeHub from "@/components/KaraokeHub";
import { songsFor } from "@/content/karaoke";

export const metadata: Metadata = { title: "Karaoke · Loop Deck" };

const T = {
  en: { h: "🎤 Karaoke Room", p: "Songs written for Loop Deck, to get the rhythm of Spanish into your mouth. Listen first, loop the chorus at learner speed, then sing along and see which words the phone caught." },
  es: { h: "🎤 Sala de karaoke", p: "Canciones escritas para Loop Deck, para coger el ritmo del inglés. Escucha primero, repite el estribillo despacio y luego canta y mira qué palabras ha captado el teléfono." },
};

/** /karaoke: English course; ?c=es: Spanish course; ?school=1: school-safe songs, and no recording of your take. */
export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string; school?: string }> }) {
  const q = await searchParams;
  const c = q.c === "es" ? "es" : "en";
  const school = q.school === "1";
  const t = T[c === "es" ? "en" : "es"];
  return (
    <div className="kar-page">
      <h1>{t.h}</h1>
      <p className="note">{t.p}</p>
      <KaraokeHub c={c} school={school} songs={songsFor(c, school).map((x) => ({ id: x.id, title: x.title, genre: x.genre, level: x.level, blurb: x.blurb }))} />
    </div>
  );
}
