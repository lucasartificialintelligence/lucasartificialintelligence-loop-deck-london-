import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLesson } from "@/lib/lessons";
import { esLesson } from "@/content/spanish";
import { rolePlay } from "@/content/roleplays";
import { deckFromEnLesson, deckFromEsLesson, deckFromRolePlay, type DeckData } from "@/lib/deck";
import { tipLook } from "@/lib/tip-look";
import ResumenDeck from "@/components/ResumenDeck";

export const dynamic = "force-dynamic";

async function deckFor(id: string): Promise<DeckData | null> {
  const r = rolePlay(id);
  if (r) return deckFromRolePlay(r);
  const es = esLesson(id);
  if (es) return deckFromEsLesson(es, tipLook(id));
  const en = await getLesson(id);
  return en ? deckFromEnLesson(en.lesson, tipLook(id)) : null;
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const d = await deckFor((await params).id);
  return d ? { title: `${d.ui === "es" ? "Resumen" : "Summary"}: ${d.title} · Loop Deck`, robots: { index: false } } : {};
}

/** The one-click summary deck of a lesson or roleplay: the learner's own, or the teacher's (?para=profes). */
export default async function Resumen({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ para?: string }> }) {
  const d = await deckFor((await params).id);
  if (!d) notFound();
  return <ResumenDeck d={d} teacher={(await searchParams).para === "profes"} />;
}
