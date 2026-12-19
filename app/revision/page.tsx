import type { Metadata } from "next";
import Revision from "@/components/Revision";
import { classCalls } from "@/lib/class-calls";
import { EPISODES } from "@/lib/podcasts";

export const metadata: Metadata = { title: "Revision timetable · Plan de repaso · Loop Deck" };

/** /revision: English course (in Spanish); ?c=es: Spanish course (in English); &kind=citizenship to start there. */
export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string; kind?: string }> }) {
  const sp = await searchParams;
  const c = sp.c === "es" ? "es" : "en";
  const kind = sp.kind === "citizenship" || sp.kind === "other" || sp.kind === "speaking" ? sp.kind : undefined;
  const calls = classCalls().filter((x) => x.lang === c);
  const podcasts = EPISODES.filter((e) => e.lang === c).map((e) => ({ id: e.episode_id, title: e.title, lang: e.lang }));
  return <Revision key={c} c={c} calls={calls} podcasts={podcasts} kind0={kind} />;
}
