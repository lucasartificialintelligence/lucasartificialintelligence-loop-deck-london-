/** How a roleplay answer is judged (components/RolePlay.tsx). Forgiving: it's a conversation, not an exam. */
import { spokenMatch } from "./wordbank";
import type { RoleTurn } from "@/content/roleplays";

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** "Sorry?", "slower", "again", "más despacio", "¿cómo?": the learner asking to hear it again. */
export const asksAgain = (heard: string) => /\b(sorry|pardon|slower|again|repeat|what)\b|m[aá]s despacio|otra vez|c[oó]mo\b|perd[oó]n/i.test(heard) && heard.trim().split(/\s+/).length <= 6;

/** 0–1: the best match against the answers; a key word (the dish, the drink, card or cash) is enough on its own. */
export function judge(turn: RoleTurn, heard: string): { score: number; best: string } {
  const h = norm(heard);
  let best = turn.answers[0]!;
  let score = 0;
  for (const a of turn.answers) {
    const m = spokenMatch(heard, a);
    if (m > score) (score = m), (best = a);
  }
  if (turn.keys?.some((k) => new RegExp(`(^|\\s)${norm(k)}(\\s|$)`).test(h.replace(/[^\p{L}\p{N} ]/gu, " ")))) score = Math.max(score, 0.75);
  return { score, best };
}
export const OK = 0.6;
