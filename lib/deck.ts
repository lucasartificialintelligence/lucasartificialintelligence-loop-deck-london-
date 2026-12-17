/**
 * The summary deck's content (app/resumen/[id]): a lesson's or roleplay's own material, the same for everyone, so it
 * can be built on the server. The learner's own results are added on the phone (components/ResumenDeck.tsx).
 * A teacher's deck uses only this, never a learner's data.
 */
import type { Lesson, PromptSegment, TipCardData } from "./types";
import type { EsLesson, EsPrompt } from "./spanish";
import type { RolePlay } from "@/content/roleplays";

export type DeckData = {
  id: string;
  /** The language being learnt, and the learner's own (the labels). */
  lang: "en" | "es";
  ui: "en" | "es";
  title: string;
  goal: string;
  icon: string;
  color: string;
  back: string;
  card: TipCardData | null;
  prompts: { cue: string; answer: string }[];
  /** Typical slips: what learners say, and the fix. */
  slips: { said: string; fix: string }[];
  roleplay: { turns: { say: string; means: string; answer: string; curve: boolean }[]; toolkit: { say: string; means: string }[] } | null;
};

export function deckFromEnLesson(l: Lesson, look: { icon: string; color: string } | null): DeckData {
  const ps = l.segments.filter((s): s is PromptSegment => s.kind === "prompt");
  return {
    id: l.id,
    lang: "en",
    ui: "es",
    title: l.titleEs || l.title,
    goal: l.goalEs || "",
    icon: look?.icon ?? "🎧",
    color: look?.color ?? "#8d7bff",
    back: `/lesson/${l.id}`,
    card: l.card ?? null,
    prompts: ps.map((p) => ({ cue: p.es, answer: p.answers[0]!.text })),
    slips: ps.flatMap((p) => p.mistakes ?? []).map((m) => ({ said: m.said, fix: m.fix })),
    roleplay: null,
  };
}

export function deckFromEsLesson(l: EsLesson, look: { icon: string; color: string } | null): DeckData {
  const ps = l.segments.filter((s): s is EsPrompt => s.kind === "prompt");
  return {
    id: l.id,
    lang: "es",
    ui: "en",
    title: l.title,
    goal: l.goal,
    icon: look?.icon ?? "🎧",
    color: look?.color ?? "#8d7bff",
    back: `/spanish/${l.id}`,
    card: (l.card as TipCardData | undefined) ?? null,
    prompts: ps.map((p) => ({ cue: p.cue, answer: p.answers[0]! })),
    slips: ps.flatMap((p) => p.watch ?? []).map((w) => ({ said: w.said, fix: w.fix })),
    roleplay: null,
  };
}

export function deckFromRolePlay(r: RolePlay): DeckData {
  return {
    id: r.id,
    lang: r.lang,
    ui: r.ui,
    title: r.title,
    goal: r.goal,
    icon: r.icon,
    color: "#f472b6",
    back: `/roleplay/${r.id}`,
    card: null,
    prompts: r.turns.map((t) => ({ cue: t.means, answer: t.answers[0]! })),
    slips: [],
    roleplay: { turns: r.turns.map((t) => ({ say: t.say, means: t.means, answer: t.answers[0]!, curve: !!t.curve })), toolkit: r.toolkit },
  };
}

/** Where a roleplay's last results are kept on the phone, for the learner's own summary. */
export const rpKey = (id: string) => `loopdeck.rp.${id}`;
export type RpKept = { at: string; firstOk: number; of: number; upgrades: { heard: string; natural: string }[] };
