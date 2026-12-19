/**
 * The pair sheet (19 Dec): any scene, street chat or passport desk as one printable A4 page. The pupil's card on the
 * left (the situation and what to do at each step, with the answers taken out), the partner's script on the right
 * (the lines to say, with one possible answer to listen for). For pairs practising face to face, devices away.
 */
import { EXTENSIONS, rolePlay, sceneFor, type RolePlay } from "@/content/roleplays";
import { STREET } from "@/content/street";
import { BORDER, type Card } from "@/content/border";

export type Sheet = { play: RolePlay; card?: Card; city?: string };

export function sheetFor(s: string): Sheet | null {
  if (!s) return null;
  for (const c of ["es", "en"] as const) {
    const trip = BORDER[c].trips.find((t) => t.play.id === s);
    if (trip) return { play: trip.play, card: trip.card, city: `${trip.flag} ${trip.city}` };
    const place = STREET[c].places.find((p) => p.play.id === s);
    if (place) return { play: place.play };
  }
  const play = sceneFor(s) ?? rolePlay(s) ?? EXTENSIONS.find((r) => r.id === s);
  return play ? { play } : null;
}

/** The pupil's task for a step: the hint with its example answer (the last «…» after a colon) taken out, so the card
 *  doesn't give the answer away. A pattern to use («Creo que…») stays. */
export const taskOf = (whisper: string) => whisper.replace(/\s*:\s*«[^«]*$/, "").trim() || "…";
