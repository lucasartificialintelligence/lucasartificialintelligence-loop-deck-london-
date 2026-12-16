import type { Metadata } from "next";
import { getLesson } from "@/lib/lessons";
import Player from "@/components/Player";
import type { Lesson, Segment } from "@/lib/types";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "¿Me ganas? · Loop Deck", description: "Un reto de pronunciación del inglés de Londres: di la frase y compara tu nota." };

const PLAYABLE: Segment["kind"][] = ["prompt", "street", "decode", "pair", "rhythm", "shadow"];

/** A friend's challenge: the same line, played and scored on your phone. Only a lesson, a line and a score in the link. */
export default async function Reto({ searchParams }: { searchParams: Promise<{ l?: string; s?: string; n?: string }> }) {
  const q = await searchParams;
  const found = (q.l && /^[a-z0-9-]{1,20}$/.test(q.l) ? await getLesson(q.l) : null) || (await getLesson("l01"));
  if (!found) return <p>No encontramos el reto.</p>;
  const base = String(q.s || "").split(".")[0];
  const seg = found.lesson.segments.find((x) => x.id === base && PLAYABLE.includes(x.kind)) || found.lesson.segments.find((x) => x.kind === "prompt")!;
  const n = Math.max(0, Math.min(100, Math.round(Number(q.n) || 0)));
  const lesson: Lesson = {
    id: "reto",
    module: 0,
    track: "lab",
    title: "Challenge",
    titleEs: "Reto",
    goalEs: "Una frase, tu nota.",
    minutes: 1,
    segments: [{ id: "i1", kind: "say", voice: "guide", lang: "es", text: n ? `Tu amigo ha sacado un ${n} por ciento. Tu turno: escucha y dilo en voz alta.` : "Tu turno: escucha y dilo en voz alta." }, seg, { id: "i2", kind: "say", voice: "guide", lang: "es", text: "Mira tu nota en la pantalla. Si te ha gustado, el curso entero es gratis." }],
  };
  return (
    <>
      <h1>{n ? `Tu amigo sacó un ${n}%. ¿Le ganas?` : "¿Te atreves?"}</h1>
      <p className="note">Una frase en inglés de Londres. Auriculares, toca empezar y dila en voz alta. Tu voz se comprueba en tu móvil y no sale de él.</p>
      <Player lesson={lesson} stems={found.stems} />
      <p className="note">
        <a href="/">Empieza el curso gratis →</a>
      </p>
    </>
  );
}
