import { ALL_LESSONS } from "./lessons-list";
import { CURRICULUM } from "@/content/curriculum";
import type { Lesson } from "./types";
import { admin, STEMS_BUCKET, within } from "./supabase";

/** The lessons written into the app. A lesson published from /studio with the same id replaces it. */
export const BUILT_IN: Record<string, Lesson> = Object.fromEntries(ALL_LESSONS.map((l) => [l.id, l]));

export type Stems = Record<string, string>;

/** A lesson and its recorded stems (segment id → public URL). Server only. */
export async function getLesson(id: string): Promise<{ lesson: Lesson; stems: Stems } | null> {
  const db = admin();
  let lesson: Lesson | null = BUILT_IN[id] || null;
  const stems: Stems = {};
  if (db) {
    // If the database is slow or down, the built-in lesson and device voices carry on after 1.5 s.
    const [one, st] = await Promise.all([within(db.from("lessons").select("script").eq("id", id).eq("published", true).maybeSingle()), within(db.from("stems").select("segment_id,path").eq("lesson_id", id))]);
    if (one?.data?.script) lesson = one.data.script as Lesson;
    for (const s of st?.data || []) stems[s.segment_id as string] = db.storage.from(STEMS_BUCKET).getPublicUrl(s.path as string).data.publicUrl;
  }
  return lesson ? { lesson, stems } : null;
}

/** Every lesson there is: written, published, or still an outline. */
export async function listLessons(): Promise<{ module: number; id: string | null; title: string; titleEs: string; ready: boolean; street?: boolean }[]> {
  const db = admin();
  const published = new Map<number, Lesson>();
  if (db) {
    const res = await within(db.from("lessons").select("script").eq("published", true));
    for (const r of res?.data || []) published.set((r.script as Lesson).module, r.script as Lesson);
  }
  for (const l of Object.values(BUILT_IN)) if ((!l.track || l.track === "core") && !published.has(l.module)) published.set(l.module, l);
  return CURRICULUM.map((m) => {
    const l = published.get(m.n);
    return { module: m.n, id: l?.id ?? null, title: l?.title ?? m.title, titleEs: l?.titleEs ?? m.titleEs, ready: !!l, street: m.street };
  });
}
