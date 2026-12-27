/**
 * School pilots (27 Dec, growth #4): a free term for a few schools, in return for an end-of-term summary of class-level
 * numbers that Loop Deck may quote. What a request may hold is checked here, so the route and the tests agree.
 * Nothing about a pupil is ever asked for or accepted.
 */
export const PILOT_PLACES = 3;
export const ROLES = ["teacher", "head-of-languages", "senior-leader", "tutor"] as const;
export const SIZES = ["up-to-300", "301-900", "over-900"] as const;
export const COURSES = ["spanish", "english", "both"] as const;
export const TERMS = ["spring-2027", "summer-2027", "autumn-2027"] as const;

export type PilotRequest = { role: string; size: string; course: string; term: string; email: string; note: string | null };

const one = <T extends readonly string[]>(xs: T, v: unknown): T[number] | null => ((xs as readonly string[]).includes(String(v)) ? (String(v) as T[number]) : null);

/** A clean request, or why not. The note loses anything that looks like a phone number or a second email. */
export function checkPilot(b: unknown): PilotRequest | { error: string } {
  const x = (b ?? {}) as Record<string, unknown>;
  const role = one(ROLES, x.role);
  const size = one(SIZES, x.size);
  const course = one(COURSES, x.course);
  const term = one(TERMS, x.term);
  const email = String(x.email ?? "").trim().toLowerCase().slice(0, 120);
  if (!role || !size || !course || !term) return { error: "Choose an answer for each question." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { error: "Type a work email we can reply to." };
  const note =
    String(x.note ?? "")
      .replace(/\S+@\S+\.\S+/g, "[…]")
      .replace(/\+?\d[\d\s-]{7,}\d/g, "[…]")
      .trim()
      .slice(0, 500) || null;
  return { role, size, course, term, email, note };
}
