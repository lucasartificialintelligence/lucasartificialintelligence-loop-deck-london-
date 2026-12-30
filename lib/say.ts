import { PRINTABLES } from "@/content/printables";

/** The phrase a take-home card points to, or a short phrase from the link itself. */
export function homePhrase(course: "en" | "es", k?: string, t?: string): string | null {
  if (k !== undefined) {
    const p = PRINTABLES[course].find((x) => x.id === `${course}-grid-home`);
    const c = p && p.kind === "grid" ? p.cards[Number(k)] : undefined;
    if (c?.say) return c.say;
  }
  const s = (t ?? "").replace(/[<>]/g, "").trim().slice(0, 160);
  return s || null;
}

