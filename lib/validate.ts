import type { Lesson, Segment } from "./types";

/** A lesson from the studio, checked before it is saved: the shape the player needs, and nothing it can't play. */
export function checkLesson(x: unknown): { lesson: Lesson } | { error: string } {
  const l = x as Lesson;
  if (!l || typeof l !== "object") return { error: "Not a lesson" };
  if (!/^[a-z0-9-]{1,20}$/.test(String(l.id))) return { error: "id: lowercase letters, numbers and dashes" };
  // Labs and checks sit outside the numbered modules (module 0).
  const loose = l.track === "lab" || l.track === "check" || l.track === "pack" || l.track === "rescue" || l.track === "intro" || l.track === "tip";
  if (!Number.isInteger(l.module) || l.module < (loose ? 0 : 1) || l.module > 50) return { error: "module: a number from 1" };
  if (l.track !== undefined && !["core", "grammar", "lab", "check", "pack", "rescue", "intro", "tip"].includes(l.track)) return { error: "track: core, grammar, lab, check, pack, rescue, intro or tip" };
  if (l.episode && (!l.episode.beforeEs?.trim() || !l.episode.afterEs?.trim())) return { error: "episode needs beforeEs and afterEs" };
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
    if (s.kind === "decode" && (!s.fast?.trim() || !Array.isArray(s.answers) || !s.answers.length || !s.es?.trim() || !Array.isArray(s.tags))) return { error: `${at}: decode needs fast, answers, es and tags` };
    if (s.kind === "prompt" && s.grow && (!Array.isArray(s.grow) || s.grow.some((g) => !g.es?.trim() || !Array.isArray(g.answers) || !g.answers.length))) return { error: `${at}: each grow step needs es and answers` };
    if (s.kind === "prompt" && s.twist && (!s.twist.es?.trim() || !Array.isArray(s.twist.answers) || !s.twist.answers.length)) return { error: `${at}: twist needs es and answers` };
    if (s.kind === "prompt" && s.mistakes && (!Array.isArray(s.mistakes) || s.mistakes.some((m) => !m.said?.trim() || !m.fix?.trim()))) return { error: `${at}: each mistake needs said and fix` };
    if (s.kind === "prompt" && s.tune && !["fall", "rise", "fall-rise"].includes(s.tune)) return { error: `${at}: tune is fall, rise or fall-rise` };
    if (s.kind === "peel" && (!s.fast?.trim() || !s.full?.trim() || !s.slow?.trim() || !s.es?.trim() || !s.askEs?.trim() || !Array.isArray(s.anchors) || !s.anchors.length)) return { error: `${at}: peel needs fast, full, slow, es, askEs and anchors` };
    if (s.kind === "pair" && (!s.a?.en?.trim() || !s.b?.en?.trim() || !s.a.es || !s.b.es)) return { error: `${at}: pair needs a and b, each with en and es` };
    if (s.kind === "subtext" && (!s.line?.trim() || !s.saidEs?.trim() || !s.meantEs?.trim())) return { error: `${at}: subtext needs line, saidEs and meantEs` };
    if (s.kind === "shadow" && (!s.chunk?.trim() || !(s.bpm >= 50 && s.bpm <= 140))) return { error: `${at}: shadow needs chunk and bpm 50–140` };
    if (s.kind === "sfx" && !["espresso", "doors", "rain", "pub", "bell"].includes(s.sound)) return { error: `${at}: sfx is espresso, doors, rain, pub or bell` };
    if (!["say", "prompt", "rhythm", "xray", "recall", "street", "decode", "peel", "pair", "subtext", "sfx", "shadow"].includes(s.kind)) return { error: `${at}: unknown kind` };
  }
  return { lesson: { ...l, minutes: Number(l.minutes) || 15 } };
}

/** Every line a studio can record for a lesson: the id the player looks a stem up by, who says it, and what. */
export function recordable(l: Lesson): { id: string; voice: string; lang: string; text: string }[] {
  const out: { id: string; voice: string; lang: string; text: string }[] = [];
  if (l.episode) out.push({ id: "ep.before", voice: "guide", lang: "es", text: l.episode.beforeEs }, { id: "ep.after", voice: "guide", lang: "es", text: l.episode.afterEs });
  for (const s of l.segments) {
    if (s.kind === "say") out.push({ id: s.id, voice: s.voice, lang: s.lang, text: s.text });
    if (s.kind === "prompt") {
      if (s.reset) out.push({ id: `${s.id}.reset`, voice: "guide", lang: "es", text: s.reset });
      out.push({ id: `${s.id}.q`, voice: "guide", lang: "es", text: s.es });
      if (s.mistake) out.push({ id: `${s.id}.b`, voice: "b", lang: "en", text: s.mistake.said }, { id: `${s.id}.fix`, voice: "guide", lang: "es", text: s.mistake.fix });
      for (const [k, m] of (s.mistakes || []).entries()) out.push({ id: `${s.id}.b${k + 2}`, voice: "b", lang: "en", text: m.said }, { id: `${s.id}.fix${k + 2}`, voice: "guide", lang: "es", text: m.fix });
      const clear = s.answers.find((a) => !a.street) || s.answers[0]!;
      out.push({ id: s.id, voice: "a", lang: "en", text: clear.text });
      const street = s.answers.find((a) => a.street);
      if (street) out.push({ id: `${s.id}.lon`, voice: "a", lang: "en", text: street.text });
      for (const [k, g] of (s.grow || []).entries()) {
        const id = `${s.id}.g${k + 1}`;
        out.push({ id: `${id}.q`, voice: "guide", lang: "es", text: g.es }, { id, voice: "a", lang: "en", text: g.answers[0]!.text });
        const lon = g.answers.find((a) => a.street);
        if (lon) out.push({ id: `${id}.lon`, voice: "a", lang: "en", text: lon.text });
      }
      if (s.twist) {
        out.push({ id: `${s.id}.t.q`, voice: "guide", lang: "es", text: s.twist.es }, { id: `${s.id}.t`, voice: "a", lang: "en", text: s.twist.answers[0]!.text });
        const lon = s.twist.answers.find((a) => a.street);
        if (lon) out.push({ id: `${s.id}.t.lon`, voice: "a", lang: "en", text: lon.text });
      }
    }
    if (s.kind === "peel") {
      out.push({ id: `${s.id}.fast`, voice: "local", lang: "en", text: s.fast }, { id: `${s.id}.ask`, voice: "guide", lang: "es", text: s.askEs });
      s.slow.split(/\s*–\s*/).forEach((part, k) => out.push({ id: `${s.id}.slow${k}`, voice: "a", lang: "en", text: part }));
      out.push({ id: `${s.id}.es`, voice: "guide", lang: "es", text: `Quiere decir: ${s.es}` });
    }
    if (s.kind === "pair") out.push({ id: `${s.id}.a`, voice: "a", lang: "en", text: s.a.en }, { id: `${s.id}.b`, voice: "a", lang: "en", text: s.b.en });
    if (s.kind === "subtext") out.push({ id: s.id, voice: s.voice || "local", lang: "en", text: s.line }, { id: `${s.id}.said`, voice: "guide", lang: "es", text: `Literalmente: ${s.saidEs}` }, { id: `${s.id}.meant`, voice: "guide", lang: "es", text: `Pero quiere decir: ${s.meantEs}` });
    if (s.kind === "decode") out.push({ id: s.id, voice: "local", lang: "en", text: s.fast }, { id: `${s.id}.plain`, voice: "a", lang: "en", text: s.answers[0]!.text }, { id: `${s.id}.es`, voice: "guide", lang: "es", text: `Quiere decir: ${s.es}` });
    if (s.kind === "rhythm" || s.kind === "shadow") out.push({ id: s.id, voice: "a", lang: "en", text: s.chunk.toLowerCase() });
    if (s.kind === "xray") out.push({ id: `${s.id}.fast`, voice: "a", lang: "en", text: s.full });
    if (s.kind === "street") out.push({ id: s.id, voice: "local", lang: "en", text: s.line }, { id: `${s.id}.retry`, voice: "local", lang: "en", text: s.retry }, { id: `${s.id}.good`, voice: "local", lang: "en", text: s.good });
  }
  return out;
}
