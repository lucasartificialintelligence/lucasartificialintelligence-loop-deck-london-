import { REVIEWED } from "@/content/reviewed";
import { phraseKey } from "@/lib/phrase-key";
import { phrasesOf, type Printable } from "@/content/printables";

/** True when a native speaker has checked every phrase of this piece. */
export function pieceChecked(p: Printable): boolean {
  const course = p.id.startsWith("es-") ? "es" : "en";
  const lines = phrasesOf(p);
  return lines.length > 0 && lines.every((l) => REVIEWED.includes(phraseKey(course, l)));
}
