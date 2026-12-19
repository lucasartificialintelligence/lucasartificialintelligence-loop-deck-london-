import type { Metadata } from "next";
import { EXTENSIONS } from "@/content/roleplays";
import ClassSlides, { type SlideTask } from "@/components/ClassSlides";
import { decodeWork, hackOf, isDictation } from "@/lib/class-work";
import { starter } from "@/lib/call";
import { dictationLines } from "@/lib/dictation";

export const metadata: Metadata = { title: "Class slides · Loop Deck", robots: { index: false } };

/**
 * Slides for a piece of class work (19 Dec, Gemini: "decks teachers can attach to Classroom"): built from the class
 * link, to project from the browser or print to PDF. A teacher view (T) shows the answers.
 */
export default async function Page({ searchParams }: { searchParams: Promise<{ w?: string }> }) {
  const code = (await searchParams).w ?? "";
  const w = decodeWork(code);
  if (!w) return <p className="flag">This class link doesn't work. / Este enlace de clase no funciona.</p>;
  const tasks: SlideTask[] = w.s.flatMap((h): SlideTask[] => {
    const play = EXTENSIONS.find((r) => r.hack === hackOf(h));
    if (!play) return [];
    const title = play.title.replace(/^(In scene|En escena): /, "");
    if (isDictation(h)) return [{ kind: "dictation", title, lines: dictationLines(play.turns) }];
    return [{ kind: "call", title, goal: play.goal, lines: play.turns.slice(0, 4).map((tu) => ({ say: tu.say, means: tu.means, start: starter(tu.answers[0]!), answer: tu.answers[0]! })) }];
  });
  // The teacher's own dictation lines (19 Dec), after the scene tasks.
  if (w.d?.length) tasks.push({ kind: "dictation", title: w.c === "es" ? "Your teacher's sentences" : "Las frases de tu profesor", lines: w.d });
  return <ClassSlides work={w} code={code} tasks={tasks} />;
}
