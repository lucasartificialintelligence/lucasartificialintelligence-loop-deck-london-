/**
 * The picture for each foundation step (18 Dec, the owner: "the boxes at the top on the foundation… the same treatment
 * of animated boxes"): sounds steps show a face saying that session's words, the alphabet shows its letter blocks, the
 * building blocks show a face saying the step's key phrases, and the first conversation is a scene in a café.
 */
import { ALPHABET, type AlphaLang } from "./alphabet";
import { SOUNDS, coverMouth } from "./sounds";
import type { MouthKind } from "./mouth";
import type { FStep } from "./foundation";

export type FoundationLook = { kind: "sound"; words: string[]; mouth?: MouthKind } | { kind: "letters"; letters: string[] } | { kind: "scene" };

export function foundationLook(s: FStep, lang: AlphaLang): FoundationLook {
  const m = /^\/sounds\/(en|es)\/(\d+)/.exec(s.href);
  if (m) return { kind: "sound", words: (SOUNDS[lang].find((g) => g.n === Number(m[2]))?.letters ?? []).map((l) => l.ch).slice(0, 3), mouth: coverMouth(lang, Number(m[2])) };
  if (s.href.startsWith("/alphabet/")) return { kind: "letters", letters: ALPHABET[lang][0]!.letters.map((l) => l.ch).slice(0, 6) };
  if (s.stage === "talk") return { kind: "scene" };
  // Building blocks: the step's key phrases ("Quiero, necesito, tengo." / "Sí, no, gracias; más despacio…").
  const words = s.note
    .split(/[,;.:]/)
    .map((w) => w.trim())
    .filter((w) => w && w.length <= 14)
    .slice(0, 3);
  return { kind: "sound", words };
}
