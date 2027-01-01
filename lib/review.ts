/**
 * One review queue (26 Dec, #5): Classroom misses, film phrases and subtext-radar replies come back here on a
 * widening schedule (today, 1, 3, 7, 16, 35 days). Each card is a prompt and the line to say. On this phone only.
 * 26 Dec (late, Gemini): scene turns not right first time and 60-second misses come here by themselves too.
 * Lesson prompts keep their own queue (lib/recall.ts); /review shows both.
 */
export const REVIEW_KEY = "loopdeck.more-review";
export type Source = "class" | "film" | "radar" | "scene" | "quick";
export type Card = { id: string; course: "en" | "es"; prompt: string; model: string; from: string; href: string; src: Source; box: number; due: string; added: string; /** 1 Jan (#17): right again at the longest gap: locked for life, checked twice a year. */ life?: string };
export const GAPS = [0, 1, 3, 7, 16, 35];
/** After the longest gap, a locked-for-life line comes back about twice a year, to check it is still there. */
export const LIFE_GAP = 180;
export const lifeCount = (course: "en" | "es", cards: Card[]) => cards.filter((c) => c.course === course && c.life).length;
const DAY = 86_400_000;
const MAX = 400;

const idOf = (course: string, model: string) => `${course}:${model.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()}`;

export function readCards(): Card[] {
  try {
    const v = JSON.parse(localStorage.getItem(REVIEW_KEY) || "[]") as Card[];
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}
function write(cards: Card[]) {
  try {
    localStorage.setItem(REVIEW_KEY, JSON.stringify(cards.slice(-MAX)));
  } catch {
    /* private mode */
  }
}

/** Add cards (a card already there is left alone, unless `again`: then it comes back today). */
export function addCards(list: Omit<Card, "id" | "box" | "due" | "added">[], o: { again?: boolean; now?: number } = {}): void {
  const now = o.now ?? Date.now();
  const cards = readCards();
  for (const c of list) {
    if (!c.model.trim()) continue;
    const id = idOf(c.course, c.model);
    const old = cards.find((x) => x.id === id);
    if (old) {
      if (o.again) Object.assign(old, { box: 0, due: new Date(now).toISOString() });
      continue;
    }
    cards.push({ ...c, id, box: 0, due: new Date(now).toISOString(), added: new Date(now).toISOString() });
  }
  write(cards);
}

/** After a go: right moves it one gap further on; wrong brings it back tomorrow from the start. */
export function grade(id: string, right: boolean, now = Date.now()): void {
  const cards = readCards();
  const c = cards.find((x) => x.id === id);
  if (!c) return;
  if (right && c.box === GAPS.length - 1) {
    c.life = c.life ?? new Date(now).toISOString();
    c.due = new Date(now + LIFE_GAP * DAY).toISOString();
    return write(cards);
  }
  c.box = right ? Math.min(GAPS.length - 1, c.box + 1) : 0;
  if (!right) delete c.life;
  c.due = new Date(now + (right ? GAPS[c.box]! : 1) * DAY).toISOString();
  write(cards);
}

export const dueCards = (course: "en" | "es", now = Date.now(), cards = readCards()) => cards.filter((c) => c.course === course && Date.parse(c.due) <= now).sort((a, b) => a.due.localeCompare(b.due));
export const removeCard = (id: string) => write(readCards().filter((c) => c.id !== id));
