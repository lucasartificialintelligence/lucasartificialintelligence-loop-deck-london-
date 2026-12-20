import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PodcastPlayer from "@/components/PodcastPlayer";
import { EPISODES, episode } from "@/lib/podcasts";

import PracticeLinks from "@/components/PracticeLinks";
export function generateStaticParams() {
  return EPISODES.map((e) => ({ id: e.episode_id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const e = episode((await params).id);
  return { title: e ? `${e.title} · Loop Deck` : "Podcast · Loop Deck" };
}

/** /podcasts/<episode_id>. ?school=1 (from teacher mode) refuses an episode that isn't school-safe. */
export default async function Page({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ school?: string }> }) {
  const e = episode((await params).id);
  if (!e || ((await searchParams).school === "1" && e.audience !== "school_safe")) notFound();
  const back = e.lang === "es" ? "/podcasts?c=es" : "/podcasts";
  return (
    <div className="podcasts">
      <a className="note" href={back}>
        ← {e.lang === "es" ? "All episodes" : "Todos los episodios"}
      </a>
      <h1 lang={e.lang}>🎧 {e.title}</h1>
      <PodcastPlayer e={e} />
      <PracticeLinks id={e.episode_id} />
    </div>
  );
}
