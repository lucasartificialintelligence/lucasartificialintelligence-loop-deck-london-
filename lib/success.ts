/**
 * What happens when you get a line right (1 Jan, review #8). Silent success stays the default: a ding and green. The
 * learner can choose a short spoken "Nice" (or "Bien"), or nothing at all. No confetti, no streaks, no praise speeches.
 */
import { ding, speak } from "@/lib/audio";

export type Success = "ding" | "nice" | "off";
export const SUCCESS_KEY = "loopdeck.success";
export function readSuccess(): Success {
  try {
    const v = JSON.parse(localStorage.getItem(SUCCESS_KEY) || '"ding"');
    return v === "nice" || v === "off" ? v : "ding";
  } catch {
    return "ding";
  }
}
/** Plays the chosen cue; lang is the language being learnt. */
export function successCue(lang: "en" | "es", choice: Success = readSuccess()): void {
  if (choice === "off") return;
  ding();
  if (choice === "nice") void speak(lang === "en" ? "Nice." : "Bien.", { lang, voice: "a", sex: "f", flavour: "spain", rate: 1, signal: new AbortController().signal }).catch(() => {});
}
