import type { Metadata } from "next";
import { EXTENSIONS } from "@/content/roleplays";
import PlanMatcher from "@/components/PlanMatcher";
import type { SceneIndex } from "@/lib/sow";

export const metadata: Metadata = { title: "From your scheme of work · Loop Deck", robots: { index: false } };

/** Scheme of work → class work (19 Dec): paste your plan's rows; each is matched to scenes by topic. */
export default function Page() {
  const scenes: SceneIndex[] = EXTENSIONS.filter((r) => r.hack).map((r) => ({
    hack: r.hack!,
    lang: r.lang,
    title: r.title.replace(/^(In scene|En escena): /, ""),
    goal: r.goal,
    body: r.turns.map((t) => `${t.say} ${t.means} ${t.answers.join(" ")}`).join(" "),
  }));
  return <PlanMatcher scenes={scenes} />;
}
