/**
 * Good enough to move on, or mastered? (26 Dec, late, Gemini: perfectionists burn out re-trying vowel scores the phone
 * can't really tell apart.) The phone checks words well and vowel detail only roughly, so above the module pass mark
 * more tries add little. Three states, in the screen's language; null below the pass mark (the usual "try again" shows).
 */
import { CALIBRATION } from "@/lib/calibration";

export const MASTERED = 95;

export function goodEnough(score: number, ui: "en" | "es"): string | null {
  if (score >= MASTERED) return ui === "en" ? "🏆 Mastered. Move on: this line will still come back in review now and then." : "🏆 Dominada. Sigue adelante: esta frase volverá de vez en cuando en tu repaso.";
  if (score >= CALIBRATION.modulePass)
    return ui === "en"
      ? "✅ Good enough to move on. More tries won't change much: the phone can't hear small vowel differences, so a few points up or down here are noise, not you."
      : "✅ Con esto basta para seguir. Más intentos no cambian mucho: el móvil no distingue matices pequeños de las vocales, así que unos puntos arriba o abajo son ruido, no tú.";
  return null;
}
