/**
 * What to do after a miss, by the kind of miss (1 Jan, #36), instead of the same "try again" every time:
 * nothing heard → a mic or noise problem, not the learner's Spanish or English; most words missing → hear the model
 * again slowly first; some words missing → rebuild it from the end; all words there but unclear → one sound at a time.
 * And after several misses in a row, stop and come back later (#37, fatigue): the line goes to the review queue.
 */
export type Retry = "mic" | "hear-slow" | "build" | "sound" | "later" | "ok";
export function retryPlan(o: { heard: string; score: number; missing: number; words: number; missesInRow: number }): Retry {
  if (o.score >= 70) return "ok";
  if (o.missesInRow >= 3) return "later";
  if (!o.heard.trim()) return "mic";
  const share = o.words ? o.missing / o.words : 1;
  if (share >= 0.6) return "hear-slow";
  if (share > 0) return "build";
  return "sound";
}
export const RETRY_TIP: Record<Retry, { en: string; es: string }> = {
  mic: { en: "The phone heard nothing: move the mic closer, or somewhere quieter. It isn't your Spanish.", es: "El móvil no oyó nada: acerca el micro o busca un sitio más tranquilo. No es culpa de tu inglés." },
  "hear-slow": { en: "Hear it once more, slowly, then say it.", es: "Óyela otra vez, despacio, y dila." },
  build: { en: "Some words went missing: build it from the end (below).", es: "Faltaron algunas palabras: constrúyela desde el final (abajo)." },
  sound: { en: "All the words were there; one sound wasn't clear. Say it slower, each syllable.", es: "Estaban todas las palabras; un sonido no quedó claro. Dila más despacio, sílaba a sílaba." },
  later: { en: "Leave this one for now: it's in your review for later. Fresh ears help.", es: "Déjala por ahora: está en tu repaso para luego. Con la cabeza fresca sale mejor." },
  ok: { en: "", es: "" },
};
