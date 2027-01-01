"use client";
/** What the app keeps on the phone: settings and scores (localStorage), the Day 1 recording (IndexedDB). */
import type { Attempt, Flavour, Tag } from "./types";
import type { Bed } from "./audio";

export type Settings = {
  flavour: Flavour;
  pause: "short" | "normal" | "long";
  speed: 0.7 | 0.85 | 1 | 1.15;
  bed: Bed;
  autoListen: boolean;
  /** Step by step: the learner taps to speak and to move on (default on computers; unset = by device). */
  stepMode?: boolean;
  showText: boolean;
  keepTake: boolean;
  share: boolean;
  /** Thinking time, adapted to the learner (lib/smart-coach.ts adaptPace): 0.8 to 1.6. */
  pace: number;
  /** Show the coach's face on screen (off by default: the course is for the pocket). */
  face: boolean;
  /** Shadow mode: no mic; the learner says it in the pause, hears the model and taps how it went. */
  shadow: boolean;
  /** How loud the background is (0 to 0.3). */
  bedLevel: number;
  /** Diego: full (his mistake and the fix), quick (just the fix), solo (no Diego, once past the nerves). */
  diego: "full" | "quick" | "solo";
  /** On screen while listening: nothing (the default), the key words only, or everything. */
  textMode: "off" | "keys" | "full";
  /** Spoken feedback: the score and one tip, or just the score (fast drills). */
  feedback: "full" | "rapid";
  /** 1 Jan: commute mode (big controls) and a noisy place (slower, longer pauses). */
  commute?: boolean;
  noisy?: boolean;
  /** Voices and the chime/beat, each 0–1. */
  voiceVol: number;
  fxVol: number;
  /** A gentle vibration on the strong beats (phone in hand). */
  haptics: boolean;
  /** Stop cleanly after this many minutes (0: no limit), at the next natural break. */
  sessionMin: number;
  /** Look: the usual dark, high contrast for sunlight, and an easier-to-read font. */
  sunlight: boolean;
  readable: boolean;
};
export const DEFAULTS: Settings = { flavour: "neutral", pause: "normal", speed: 1, bed: "studio", autoListen: true, showText: false, keepTake: true, share: false, pace: 1, face: false, shadow: false, bedLevel: 0.12, diego: "full", textMode: "off", feedback: "full", voiceVol: 1, fxVol: 1, haptics: false, sessionMin: 0, sunlight: false, readable: false };
export const PAUSE_X: Record<Settings["pause"], number> = { short: 0.6, normal: 1, long: 1.45 };

const get = <T,>(k: string, d: T): T => {
  try {
    const v = localStorage.getItem(k);
    return v ? (JSON.parse(v) as T) : d;
  } catch {
    return d;
  }
};
const set = (k: string, v: unknown) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* full or private: carry on without */
  }
};

export const loadSettings = (): Settings => {
  const s = { ...DEFAULTS, ...get<Partial<Settings>>("loopdeck.settings", {}) };
  // Older settings had a single "show the text" switch.
  if (s.showText && s.textMode === "off") s.textMode = "full";
  return s;
};
export const saveSettings = (s: Settings) => set("loopdeck.settings", s);

export type Kept = Attempt & { tags: Tag[] };
export const loadAttempts = (): Kept[] => get<Kept[]>("loopdeck.attempts", []);
export const saveAttempt = (a: Kept) => set("loopdeck.attempts", [...loadAttempts(), a].slice(-500));

/** A random id for this phone, made once, only used if the learner shares scores. Never linked to a person. */
export function deviceId(): string {
  let id = get<string>("loopdeck.device", "");
  if (!id) {
    id = crypto.randomUUID();
    set("loopdeck.device", id);
  }
  return id;
}

/* The time capsule (Day 1 vs today): two recordings, on this phone only. */
const DB = "loopdeck";
/*
 * The on-phone database, versioned: each step upgrades it once, in order, and never touches what's already stored, so a
 * new version of the app can add stores without ever wiping someone's Day 1 recording.
 */
const MIGRATIONS: ((d: IDBDatabase) => void)[] = [
  (d) => {
    if (!d.objectStoreNames.contains("capsule")) d.createObjectStore("capsule");
  },
];
function db(): Promise<IDBDatabase> {
  return new Promise((res, rej) => {
    const r = indexedDB.open(DB, MIGRATIONS.length);
    r.onupgradeneeded = (e) => {
      for (let v = (e as IDBVersionChangeEvent).oldVersion; v < MIGRATIONS.length; v++) MIGRATIONS[v]!(r.result);
    };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
export type Capsule = { at: string; blob: Blob; scores?: Attempt["scores"]; target?: string };
/** Keys: "day1" and "latest" (the capsule phrase), and "first:<line>" / "last:<line>" for each Lesson 1 phrase. */
export type CapsuleKey = "day1" | "latest" | `first:${string}` | `last:${string}`;
export async function putCapsule(key: CapsuleKey, c: Capsule) {
  // Recordings are precious: ask the browser not to clear them when the phone runs low on space.
  void navigator.storage?.persist?.().catch(() => false);
  const d = await db();
  await new Promise<void>((res, rej) => {
    const t = d.transaction("capsule", "readwrite");
    t.objectStore("capsule").put(c, key);
    t.oncomplete = () => res();
    t.onerror = () => rej(t.error);
  });
}
export async function getCapsule(key: CapsuleKey): Promise<Capsule | null> {
  const d = await db();
  return new Promise((res) => {
    const r = d.transaction("capsule").objectStore("capsule").get(key);
    r.onsuccess = () => res((r.result as Capsule) || null);
    r.onerror = () => res(null);
  });
}

/** Every recording kept on this phone. */
export async function capsuleKeys(): Promise<CapsuleKey[]> {
  const d = await db();
  return new Promise((res) => {
    const r = d.transaction("capsule").objectStore("capsule").getAllKeys();
    r.onsuccess = () => res((r.result as IDBValidKey[]).map(String) as CapsuleKey[]);
    r.onerror = () => res([]);
  });
}

/** Every Lesson 1 phrase with both a first and a latest take: [line id, first, last]. */
export async function firstAndLast(): Promise<{ id: string; first: Capsule; last: Capsule }[]> {
  const keys = await capsuleKeys();
  const out: { id: string; first: Capsule; last: Capsule }[] = [];
  for (const k of keys.filter((x) => x.startsWith("first:"))) {
    const id = k.slice(6);
    const first = await getCapsule(`first:${id}`);
    const last = await getCapsule(`last:${id}`);
    if (first && last && last.at !== first.at) out.push({ id, first, last });
  }
  return out;
}

/** A new random id for this phone (for learners who share scores and want a fresh start). */
export function newDeviceId(): string {
  const id = crypto.randomUUID();
  set("loopdeck.device", id);
  return id;
}

/** Delete everything this app keeps on the phone: settings, scores, review, recordings, offline lessons. */
export async function wipeEverything(): Promise<void> {
  try {
    for (const k of Object.keys(localStorage)) if (k.startsWith("loopdeck.")) localStorage.removeItem(k);
  } catch {
    /* private mode */
  }
  await new Promise<void>((res) => {
    const r = indexedDB.deleteDatabase(DB);
    r.onsuccess = r.onerror = r.onblocked = () => res();
  });
  if (typeof caches !== "undefined") for (const k of await caches.keys()) if (k.startsWith("loopdeck")) await caches.delete(k);
}
