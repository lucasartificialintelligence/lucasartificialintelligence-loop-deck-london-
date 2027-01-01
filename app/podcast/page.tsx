/** The podcast feed (1 Jan 2027, the ninth set #24): where to find it, and why it may be empty. */
import type { Metadata } from "next";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Podcast feed · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const en = (await searchParams).c === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🎧 {en ? "Podcast feed" : "Canal de pódcast"}</h1>
      <p className="lead">{en ? "Recorded lesson lines as a podcast feed, for any podcast app that takes a feed address." : "Frases grabadas de las lecciones como canal de pódcast, para cualquier app que acepte una dirección de canal."}</p>
      <p>
        {en ? "Feed address" : "Dirección del canal"}: <a href="/podcast.xml">/podcast.xml</a>
      </p>
      <p className="note">{en ? "It's empty for now. Episodes appear once lesson lines are recorded by real voices and published; device voices aren't put in the feed." : "De momento está vacío. Los episodios aparecerán cuando las frases se graben con voces reales y se publiquen; las voces del móvil no van al canal."}</p>
    </section>
  );
}
