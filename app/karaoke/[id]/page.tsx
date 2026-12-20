import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Karaoke from "@/components/Karaoke";
import { SONGS, song } from "@/content/karaoke";

import PracticeLinks from "@/components/PracticeLinks";
export function generateStaticParams() {
  return SONGS.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const s = song((await params).id);
  return { title: s ? `${s.title} · Karaoke · Loop Deck` : "Karaoke · Loop Deck" };
}

/** /karaoke/<song>. ?school=1 (from teacher mode): school-safe songs only, and your take is never recorded. */
export default async function Page({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ school?: string }> }) {
  const s = song((await params).id);
  const school = (await searchParams).school === "1";
  if (!s || (school && s.audience !== "school_safe")) notFound();
  return (
    <div className="kar-page">
      <a className="note" href={`/karaoke${s.lang === "es" ? "?c=es" : ""}${school ? `${s.lang === "es" ? "&" : "?"}school=1` : ""}`}>
        ← {s.lang === "es" ? "All songs" : "Todas las canciones"}
      </a>
      <h1 lang={s.lang}>🎤 {s.title}</h1>
      <Karaoke s={s} school={school} />
      <PracticeLinks id={s.id} />
    </div>
  );
}
