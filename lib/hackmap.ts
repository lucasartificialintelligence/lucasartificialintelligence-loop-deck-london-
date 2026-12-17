/**
 * A one-page map of a hack (the owner, 17 Dec: a printable one-page map per hack, in our own style). Built only from the
 * hack's own content: the card's phrases and rules, its sound tips, the slips it catches, the opening of its scene, and
 * three of its drills as a quick check. Works for both courses.
 */
import { EN_TIPS } from "@/content/english-tips";
import { ES_TIPS } from "@/content/spanish-tips";
import { sceneFor } from "@/content/roleplays";
import { tipLook } from "./tip-look";

export type HackMap = {
  id: string;
  course: "en" | "es";
  ui: "en" | "es";
  n: number;
  title: string;
  goal: string;
  icon: string;
  color: string;
  chapter: string;
  phrases: { say: string; means: string; then?: string }[];
  how: string[];
  sounds: { say: string; tip: string }[];
  ojo: { said: string; fix: string }[];
  dialogue: { who: string; line: string; means: string }[];
  check: { cue: string; answer: string }[];
  scene?: string;
  lessonHref: string;
};

const uniq = <T,>(xs: T[], key: (x: T) => string) => {
  const seen = new Set<string>();
  return xs.filter((x) => (seen.has(key(x)) ? false : (seen.add(key(x)), true)));
};

export function hackMap(id: string): HackMap | null {
  const en = EN_TIPS.find((l) => l.id === id);
  const es = ES_TIPS.find((l) => l.id === id);
  const l = en ?? es;
  if (!l || !l.card) return null;
  const course: "en" | "es" = en ? "en" : "es";
  const ui: "en" | "es" = course === "en" ? "es" : "en";
  const look = tipLook(id);
  const rows = [...l.card.rows, ...(l.card2?.rows ?? [])];
  const prompts = l.segments.filter((s) => s.kind === "prompt") as unknown as {
    es?: string;
    cue?: string;
    answers: ({ text: string } | string)[];
    mistakes?: { said: string; fix: string }[];
    watch?: { said: string; fix: string }[];
  }[];
  const answer = (a: { text: string } | string) => (typeof a === "string" ? a : a.text);
  const ojo = uniq(
    prompts.flatMap((p) => [...(p.mistakes ?? []), ...(p.watch ?? [])]),
    (x) => x.fix,
  )
    .slice(0, 3)
    .map((x) => ({ said: x.said, fix: x.fix }));
  // Sound tips: from the card's rows, then the cheat sheet's "sound natural" line.
  const sounds = rows.filter((r) => r.sound).map((r) => ({ say: r.say, tip: r.sound! }));
  if (l.recap?.natural) sounds.push({ say: "", tip: l.recap.natural });
  // Phrases: the card's rows, topped up from the drills when the card is short.
  const phrases = rows.slice(0, 5).map((r) => ({ say: r.say, means: r.means, then: r.then }));
  for (const p of prompts) {
    if (phrases.length >= 4) break;
    const say = answer(p.answers[0]!);
    if (!phrases.some((x) => x.say === say)) phrases.push({ say, means: (p.es ?? p.cue ?? "").trim(), then: undefined });
  }
  // How it works: the card's rules, else its swap table, note or lead, else the cheat sheet's formula.
  const how = (l.card.rules ?? []).slice(0, 3);
  if (!how.length) for (const r of l.card.rule ?? []) how.push(`${r.from} → ${r.to}: ${r.ex}`);
  if (!how.length && l.card.note) how.push(l.card.note);
  if (!how.length && l.card.lead) how.push(l.card.lead);
  if (!how.length && l.recap?.formula) how.push(l.recap.formula);
  if (!how.length) for (const r of rows.slice(0, 3)) how.push(r.then ? `${r.say}: ${r.then}` : `${r.say} = ${r.means}`);
  if (!ojo.length && l.recap?.ojo) ojo.push({ said: "", fix: l.recap.ojo });
  const scene = sceneFor(id);
  const dialogue = (scene?.turns.slice(0, 2) ?? []).flatMap((t) => [
    { who: t.by === "companion" ? (ui === "es" ? "Tu acompañante" : "Your companion") : ui === "es" ? "Camarero" : "Waiter", line: t.say, means: t.means },
    { who: ui === "es" ? "Tú" : "You", line: t.answers[0]!, means: "" },
  ]);
  // A quick check: three drills from across the hack, spread out (first, middle, last).
  const pick = prompts.length >= 3 ? [prompts[0]!, prompts[Math.floor(prompts.length / 2)]!, prompts[prompts.length - 1]!] : prompts;
  const check = pick.map((p) => ({ cue: (p.es ?? p.cue ?? "").trim(), answer: answer(p.answers[0]!) }));
  return {
    id,
    course,
    ui,
    n: (course === "en" ? EN_TIPS : ES_TIPS).indexOf(l as never) + 1,
    title: en ? en.titleEs : l.title,
    goal: en ? en.goalEs : (es as { goal: string }).goal,
    icon: look?.icon ?? "🗺️",
    color: look?.color ?? "#8b7bff",
    chapter: look?.chapter ?? "",
    phrases,
    how,
    sounds: sounds.slice(0, 3),
    ojo,
    dialogue,
    check,
    scene: scene?.id,
    lessonHref: course === "en" ? `/lesson/${id}` : `/spanish/${id}`,
  };
}
