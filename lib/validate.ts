import type { Lesson, Segment } from "./types";

/** A lesson from the studio, checked before it is saved: the shape the player needs, and nothing it can't play. */
export function checkLesson(x: unknown): { lesson: Lesson } | { error: string } {
  const l = x as Lesson;
  if (!l || typeof l !== "object") return { error: "Not a lesson" };
  if (!/^[a-z0-9-]{1,20}$/.test(String(l.id))) return { error: "id: lowercase letters, numbers and dashes" };
  if (!Number.isInteger(l.module) || l.module < 1 || l.module > 50) return { error: "module: a number from 1" };
  for (const k of ["title", "titleEs", "goalEs"] as const) if (typeof l[k] !== "string" || !l[k].trim()) return { error: `${k} is missing` };
  if (!Array.isArray(l.segments) || !l.segments.length || l.segments.length > 200) return { error: "segments: 1 to 200" };
  const ids = new Set<string>();
  for (const [i, s] of (l.segments as Segment[]).entries()) {
    const at = `segment ${i + 1}`;
    if (!/^[a-z0-9.-]{1,30}$/i.test(String(s.id)) || ids.has(s.id)) return { error: `${at}: a unique id` };
    ids.add(s.id);
    if (s.kind === "say" && (!["guide", "a", "b", "local"].includes(s.voice) || !["en", "es"].includes(s.lang) || !s.text?.trim())) return { error: `${at}: say needs voice, lang and text` };
    if (s.kind === "prompt" && (!s.es?.trim() || !Array.isArray(s.answers) || !s.answers.length || !Array.isArray(s.tags))) return { error: `${at}: prompt needs es, answers and tags` };
    if (s.kind === "rhythm" && (!s.chunk?.trim() || !(s.bpm >= 50 && s.bpm <= 140))) return { error: `${at}: rhythm needs chunk and bpm 50–140` };
    if (s.kind === "xray" && (!s.fast || !s.slow || !s.full || !s.es)) return { error: `${at}: xray needs fast, slow, full and es` };
    if (s.kind === "recall" && !(s.count >= 1 && s.count <= 6)) return { error: `${at}: recall count 1–6` };
    if (s.kind === "street" && (!s.line?.trim() || !s.hintEs?.trim() || !s.answers?.length || !Array.isArray(s.keys) || !s.good?.trim() || !s.retry?.trim())) return { error: `${at}: street needs line, hintEs, answers, keys, good and retry` };
    if (!["say", "prompt", "rhythm", "xray", "recall", "street"].includes(s.kind)) return { error: `${at}: unknown kind` };
  }
  return { lesson: { ...l, minutes: Number(l.minutes) || 15 } };
}

/** Every line a studio can record for a lesson: the id the player looks a stem up by, who says it, and what. */
export function recordable(l: Lesson): { id: string; voice: string; lang: string; text: string }[] {
  const out: { id: string; voice: string; lang: string; text: string }[] = [];
  for (const s of l.segments) {
    if (s.kind === "say") out.push({ id: s.id, voice: s.voice, lang: s.lang, text: s.text });
    if (s.kind === "prompt") {
      out.push({ id: `${s.id}.q`, voice: "guide", lang: "es", text: s.es });
      if (s.mistake) out.push({ id: `${s.id}.b`, voice: "b", lang: "en", text: s.mistake.said }, { id: `${s.id}.fix`, voice: "guide", lang: "es", text: s.mistake.fix });
      const clear = s.answers.find((a) => !a.street) || s.answers[0]!;
      out.push({ id: s.id, voice: "a", lang: "en", text: clear.text });
      const street = s.answers.find((a) => a.street);
      if (street) out.push({ id: `${s.id}.lon`, voice: "a", lang: "en", text: street.text });
    }
    if (s.kind === "rhythm") out.push({ id: s.id, voice: "a", lang: "en", text: s.chunk.toLowerCase() });
    if (s.kind === "xray") out.push({ id: `${s.id}.fast`, voice: "a", lang: "en", text: s.full });
    if (s.kind === "street") out.push({ id: s.id, voice: "local", lang: "en", text: s.line }, { id: `${s.id}.retry`, voice: "local", lang: "en", text: s.retry }, { id: `${s.id}.good`, voice: "local", lang: "en", text: s.good });
  }
  return out;
}
