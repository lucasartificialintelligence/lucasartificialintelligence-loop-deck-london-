import { LESSON_01 } from "@/content/lesson-01";
import { LESSON_02 } from "@/content/lesson-02";
import { LESSON_03 } from "@/content/lesson-03";
import { LESSON_04 } from "@/content/lesson-04";
import { CURRICULUM } from "@/content/curriculum";
import type { Lesson } from "./types";
import { admin, STEMS_BUCKET } from "./supabase";

/** The lessons written into the app. A lesson published from /studio with the same id replaces it. */
export const BUILT_IN: Record<string, Lesson> = Object.fromEntries([LESSON_01, LESSON_02, LESSON_03, LESSON_04].map((l) => [l.id, l]));

export type Stems = Record<string, string>;

/** A lesson and its recorded stems (segment id → public URL). Server only. */
export async function getLesson(id: string): Promise<{ lesson: Lesson; stems: Stems } | null> {
  const db = admin();
  let lesson: Lesson | null = BUILT_IN[id] || null;
  const stems: Stems = {};
  if (db) {
    const { data } = await db.from("lessons").select("script").eq("id", id).eq("published", true).maybeSingle();
    if (data?.script) lesson = data.script as Lesson;
    const { data: st } = await db.from("stems").select("segment_id,path").eq("lesson_id", id);
    for (const s of st || []) stems[s.segment_id as string] = db.storage.from(STEMS_BUCKET).getPublicUrl(s.path as string).data.publicUrl;
  }
  return lesson ? { lesson, stems } : null;
}

/** Every lesson there is: written, published, or still an outline. */
export async function listLessons(): Promise<{ module: number; id: string | null; title: string; titleEs: string; ready: boolean; street?: boolean }[]> {
  const db = admin();
  const published = new Map<number, Lesson>();
  if (db) {
    const { data } = await db.from("lessons").select("script").eq("published", true);
    for (const r of data || []) published.set((r.script as Lesson).module, r.script as Lesson);
  }
  for (const l of Object.values(BUILT_IN)) if (!published.has(l.module)) published.set(l.module, l);
  return CURRICULUM.map((m) => {
    const l = published.get(m.n);
    return { module: m.n, id: l?.id ?? null, title: l?.title ?? m.title, titleEs: l?.titleEs ?? m.titleEs, ready: !!l, street: m.street };
  });
}
