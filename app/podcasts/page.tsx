import type { Metadata } from "next";
import PodcastList from "@/components/PodcastList";

export const metadata: Metadata = { title: "Podcasts · Loop Deck" };

const T = {
  en: { h: "🎧 Spanish podcasts", p: "Short conversations between two friends about real life: money, home, family. Listen with the transcript, check you caught it, then talk about it yourself for a minute." },
  es: { h: "🎧 Pódcasts en inglés", p: "Conversaciones cortas entre dos amigos sobre la vida real: el dinero, la casa, la familia. Escucha con la transcripción, comprueba que lo has pillado y luego habla tú un minuto." },
};

/** /podcasts: English course; ?c=es: Spanish course; ?school=1: school-safe episodes only. */
export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string; school?: string }> }) {
  const sp = await searchParams;
  const c = sp.c === "es" ? "es" : "en";
  const t = T[c === "es" ? "en" : "es"];
  return (
    <div className="podcasts">
      <h1>{t.h}</h1>
      <p className="note">{t.p}</p>
      <PodcastList c={c} school={sp.school === "1"} />
    </div>
  );
}
