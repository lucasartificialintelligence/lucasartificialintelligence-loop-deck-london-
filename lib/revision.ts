/**
 * Revision timetable (19 Dec, the owner: "revision timetables for exams… and then create the speaking and listening
 * practice in preparation"). Pure planning: from the exam date, the minutes a day and the free days, a day-by-day plan
 * made of Loop Deck's own practice (listening: dictations, podcasts, the street; speaking: calls, the hot seat, the
 * passport desk, 60 seconds; plus the learner's path and, for citizenship, the practice questions). The last two
 * sessions are a mock and a light day. No exam-board rules are built in: exam names and topics are the learner's (or
 * teacher's) own words. Everything stays on the device.
 */
import { pathFor, type Level, type Step } from "@/lib/profile";

export type Kind = "speaking" | "citizenship" | "other";
export type Settings = { c: "es" | "en"; kind: Kind; name: string; date: string; mins: number; days: number[]; topics: string[]; time: string; level: Level };
export type Block = { key: string; type: "listen" | "speak" | "learn" | "facts"; mins: number; title: string; href: string };
export type Session = { date: string; blocks: Block[]; mock?: boolean; light?: boolean };
export type Pools = { calls: { hack: string; title: string }[]; podcasts: { id: string; title: string }[]; path: Pick<Step, "title" | "href">[] };

export const MINUTES = [10, 15, 20, 30, 45];
export const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0];
const MAX_SESSIONS = 150;

/** A local date as YYYY-MM-DD (no time zones: the learner's own calendar day). */
export const ymd = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const fromYmd = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y!, (m ?? 1) - 1, d ?? 1);
};
export const daysBetween = (a: string, b: string) => Math.round((fromYmd(b).getTime() - fromYmd(a).getTime()) / 86_400_000);

/** The study days: from today up to the day before the exam, on the chosen weekdays. */
export function studyDays(today: string, exam: string, days: number[]): string[] {
  const out: string[] = [];
  const d = fromYmd(today);
  const end = fromYmd(exam);
  while (d < end && out.length < MAX_SESSIONS) {
    if (days.includes(d.getDay())) out.push(ymd(d));
    d.setDate(d.getDate() + 1);
  }
  return out;
}

const T = {
  en: {
    dict: (t: string) => `Listen and write: ${t}`,
    pod: (t: string) => `Podcast: ${t}`,
    street: "The street: three short chats",
    call: (t: string) => `Call from memory: ${t}`,
    hot: "60-second hot seat",
    hotOn: (t: string) => `60 seconds on your topic: ${t}`,
    sixty: "60 seconds, no prep: quick sentences",
    passport: "Passport control: answer the officer",
    learn: (t: string) => `Your path: ${t}`,
    civics: "Practice questions (practise mode)",
    mock: "Timed practice test",
    examTalk: "Speaking practice with the examiner",
  },
  es: {
    dict: (t: string) => `Escucha y escribe: ${t}`,
    pod: (t: string) => `Pódcast: ${t}`,
    street: "La calle: tres charlas cortas",
    call: (t: string) => `Llamada de memoria: ${t}`,
    hot: "Reto de 60 segundos",
    hotOn: (t: string) => `60 segundos sobre tu tema: ${t}`,
    sixty: "60 segundos sin preparar: frases rápidas",
    passport: "Control de pasaportes: contesta al agente",
    learn: (t: string) => `Tu camino: ${t}`,
    civics: "Preguntas de práctica (modo práctica)",
    mock: "Examen de práctica cronometrado",
    examTalk: "Práctica oral con el examinador",
  },
};

/** The plan. Deterministic: the same settings and day give the same timetable, so ticks keep their place. */
export function buildPlan(s: Settings, pools: Pools, today: string): Session[] {
  const ui = s.c === "es" ? "en" : "es";
  const t = T[ui];
  const q = s.c === "es" ? "?c=es" : "";
  const amp = s.c === "es" ? "c=es&" : "";
  const dates = studyDays(today, s.date, s.days);
  const calls = pools.calls.length ? pools.calls : [{ hack: "", title: "" }];
  const pods = pools.podcasts;
  const path = pools.path;
  const topics = s.topics.map((x) => x.trim()).filter(Boolean);
  let li = 0, si = 0, di = 0, ci = 0, pi = 0, ti = 0, pa = 0;

  const listen = (): Omit<Block, "key"> => {
    const kind = ["dict", "pod", "dict", "street"][li++ % 4];
    if (kind === "pod" && pods.length) {
      const p = pods[pi++ % pods.length]!;
      return { type: "listen", mins: 5, title: t.pod(p.title), href: `/podcasts/${p.id}` };
    }
    if (kind === "street") return { type: "listen", mins: 6, title: t.street, href: `/calle${q}` };
    const c = calls[di++ % calls.length]!;
    return c.hack ? { type: "listen", mins: 5, title: t.dict(c.title), href: `/dictado/${c.hack}` } : { type: "listen", mins: 6, title: t.street, href: `/calle${q}` };
  };
  const hot = (): Omit<Block, "key"> => {
    if (topics.length) {
      const topic = topics[ti++ % topics.length]!;
      return { type: "speak", mins: 3, title: t.hotOn(topic), href: `/hotseat?${amp}p=${encodeURIComponent(topic)}` };
    }
    return { type: "speak", mins: 3, title: t.hot, href: `/hotseat${q}` };
  };
  const speak = (): Omit<Block, "key"> => {
    const kind = ["call", "hot", "call", "sixty", "call", s.kind === "citizenship" ? "examTalk" : "passport"][si++ % 6];
    if (kind === "hot") return hot();
    if (kind === "sixty") return { type: "speak", mins: 2, title: t.sixty, href: `/sesenta${q}` };
    if (kind === "passport") return { type: "speak", mins: 5, title: t.passport, href: `/aeropuerto${q}` };
    if (kind === "examTalk") return { type: "speak", mins: 6, title: t.examTalk, href: `/citizenship${q}#talk` };
    const c = calls[ci++ % calls.length]!;
    return c.hack ? { type: "speak", mins: 4, title: t.call(c.title), href: `/llamada/${c.hack}` } : hot();
  };
  const learn = (): Omit<Block, "key"> | null => {
    if (!path.length) return null;
    const p = path[pa++ % path.length]!;
    return { type: "learn", mins: 7, title: t.learn(p.title), href: p.href };
  };
  const civics = (): Omit<Block, "key"> => ({ type: "facts", mins: 8, title: t.civics, href: `/citizenship${q}` });

  return dates.map((date, n) => {
    const left = dates.length - n;
    const raw: Omit<Block, "key">[] = [];
    let session: Session = { date, blocks: [] };
    if (left === 1 && dates.length >= 2) {
      // The day before: keep it light, nothing new.
      raw.push(pods.length ? { type: "listen", mins: 5, title: t.pod(pods[n % pods.length]!.title), href: `/podcasts/${pods[n % pods.length]!.id}` } : listen(), hot());
      session = { date, blocks: [], light: true };
    } else if (left === 2 && dates.length >= 4) {
      // The mock: a run-through, longer than usual.
      if (s.kind === "citizenship") raw.push({ type: "facts", mins: 45, title: t.mock, href: `/citizenship${q}#test` }, { type: "speak", mins: 6, title: t.examTalk, href: `/citizenship${q}#talk` });
      else raw.push(hot(), hot(), speak(), { type: "speak", mins: 5, title: t.passport, href: `/aeropuerto${q}` });
      session = { date, blocks: [], mock: true };
    } else {
      // A normal day: one listening, one speaking, then fill the time.
      // Learn it, hear it, say it: the path step first, then listening and speaking on the same scenes.
      const l = learn();
      if (l && s.mins >= 15) raw.push(l);
      raw.push(listen(), speak());
      if (s.kind === "citizenship" && n % 2 === 0) raw.push(civics());
      const order = [() => speak(), () => listen(), () => speak(), () => (l ? null : learn())];
      for (let k = 0; raw.reduce((a, b) => a + b.mins, 0) < s.mins - 2 && raw.length < 6 && k < 8; k++) {
        const b = order[k % order.length]!();
        if (b) raw.push(b);
      }
    }
    session.blocks = raw.map((b, k) => ({ ...b, key: `${date}:${k}` }));
    return session;
  });
}

/** The plan as calendar events (.ics), one per study day at the chosen time; the exam day as an all-day event. */
export function icsFor(s: Settings, plan: Session[], origin: string): string {
  const esc = (x: string) => x.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
  const [hh, mm] = (s.time || "18:00").split(":");
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  const page = `${origin}/revision${s.c === "es" ? "?c=es" : ""}`;
  const ui = s.c === "es" ? "en" : "es";
  const title = s.name.trim() || (ui === "es" ? "examen" : "exam");
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Loop Deck//Revision timetable//EN", "CALSCALE:GREGORIAN"];
  for (const p of plan) {
    const mins = p.blocks.reduce((a, b) => a + b.mins, 0);
    const start = `${p.date.replace(/-/g, "")}T${hh}${mm}00`;
    const end = new Date(fromYmd(p.date).setHours(Number(hh), Number(mm) + mins));
    const endS = `${ymd(end).replace(/-/g, "")}T${String(end.getHours()).padStart(2, "0")}${String(end.getMinutes()).padStart(2, "0")}00`;
    lines.push(
      "BEGIN:VEVENT",
      `UID:loopdeck-${s.c}-${p.date}@loopdeck`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${start}`,
      `DTEND:${endS}`,
      `SUMMARY:${esc(`Loop Deck · ${ui === "es" ? "repaso" : "revision"} (${title})${p.mock ? (ui === "es" ? " · simulacro" : " · mock") : ""}`)}`,
      `DESCRIPTION:${esc(p.blocks.map((b) => `• ${b.title} (${b.mins} min)`).join("\n") + `\n\n${page}`)}`,
      `URL:${page}`,
      "END:VEVENT",
    );
  }
  lines.push("BEGIN:VEVENT", `UID:loopdeck-${s.c}-exam-${s.date}@loopdeck`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${s.date.replace(/-/g, "")}`, `SUMMARY:${esc(`🍀 ${title}`)}`, "END:VEVENT", "END:VCALENDAR");
  return lines.join("\r\n") + "\r\n";
}

/** What the plan draws on, for a course and level: the path's own scenes for calls and dictations (the whole list
 *  when the path has few, as the advanced path is made of labs), the course's podcasts, and the path itself. */
export function poolsFor(s: Pick<Settings, "c" | "level">, allCalls: { hack: string; title: string; lang: string }[], podcasts: { id: string; title: string; lang: string }[]): Pools {
  const path = pathFor({ learn: s.c, level: s.level, goal: "conversation" }).map((x) => ({ title: x.title, href: x.href }));
  const mine = allCalls.filter((x) => x.lang === s.c);
  const byHack = new Map(mine.map((x) => [x.hack, x]));
  const onPath = path.map((x) => /\/(?:spanish|lesson)\/(e[ns]h\d+)/.exec(x.href)?.[1]).filter((h): h is string => !!h && byHack.has(h)).map((h) => byHack.get(h)!);
  return { calls: (onPath.length >= 3 ? onPath : mine).map(({ hack, title }) => ({ hack, title })), podcasts: podcasts.filter((p) => p.lang === s.c).map(({ id, title }) => ({ id, title })), path };
}

// This device only.
const KEY = (c: string) => `loopdeck.revision.${c}`;
const DONE = (c: string) => `loopdeck.revision.done.${c}`;
export function loadSettings(c: "es" | "en"): Settings | null {
  try {
    const v = JSON.parse(localStorage.getItem(KEY(c)) ?? "null") as Settings | null;
    return v && v.date && Array.isArray(v.days) ? v : null;
  } catch {
    return null;
  }
}
export function saveSettings(s: Settings | null) {
  try {
    if (s) localStorage.setItem(KEY(s.c), JSON.stringify(s));
  } catch {
    /* private mode */
  }
}
export function clearPlan(c: "es" | "en") {
  try {
    localStorage.removeItem(KEY(c));
    localStorage.removeItem(DONE(c));
  } catch {
    /* private mode */
  }
}
export function loadDone(c: "es" | "en"): Record<string, true> {
  try {
    return (JSON.parse(localStorage.getItem(DONE(c)) ?? "{}") as Record<string, true>) ?? {};
  } catch {
    return {};
  }
}
export function saveDone(c: "es" | "en", d: Record<string, true>) {
  try {
    localStorage.setItem(DONE(c), JSON.stringify(d));
  } catch {
    /* private mode */
  }
}
