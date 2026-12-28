/**
 * The phone's data version (28 Dec, Gemini: "a version key and migration path so lesson ID renames or rubric changes don't
 * silently wipe a learner's badges"). `loopdeck.schema` holds the version the phone's data is at; on each visit, any newer
 * steps below run once, in order. A step only moves or renames data, never deletes progress. See docs/STORAGE.md.
 */
export const SCHEMA_KEY = "loopdeck.schema";

/** Lesson ids renamed after release: old → new. Scores and review cards under the old id move to the new one. */
export const ID_RENAMES: Record<string, string> = {};

type Store = Pick<Storage, "getItem" | "setItem">;

/** Moves scores from renamed lesson ids (both courses), keeping every attempt. */
export function renameIds(store: Store, renames: Record<string, string> = ID_RENAMES): number {
  if (!Object.keys(renames).length) return 0;
  let moved = 0;
  for (const key of ["loopdeck.attempts", "loopdeck.es.attempts"]) {
    try {
      const xs = JSON.parse(store.getItem(key) || "[]") as { lessonId?: string }[];
      if (!Array.isArray(xs)) continue;
      for (const x of xs) {
        const to = x?.lessonId ? renames[x.lessonId] : undefined;
        if (to) {
          x.lessonId = to;
          moved++;
        }
      }
      if (moved) store.setItem(key, JSON.stringify(xs));
    } catch {
      /* broken value: leave it as it is */
    }
  }
  return moved;
}

/** The steps, in order. Version 1 is the data as it was on 28 Dec 2026 (nothing to change). */
const STEPS: ((s: Store) => void)[] = [
  () => {},
  // Version 2 and on: add a step here, e.g. (s) => void renameIds(s), and never edit an earlier one.
];
export const SCHEMA_VERSION = STEPS.length;

/** Brings this phone's data up to SCHEMA_VERSION. Safe to call on every visit; does nothing once up to date. */
export function upgradeStorage(store: Store | null = typeof localStorage === "undefined" ? null : localStorage): number {
  if (!store) return 0;
  try {
    const at = Number(store.getItem(SCHEMA_KEY) || 0);
    if (at >= SCHEMA_VERSION) return at;
    for (let v = at; v < SCHEMA_VERSION; v++) STEPS[v]!(store);
    store.setItem(SCHEMA_KEY, String(SCHEMA_VERSION));
    return SCHEMA_VERSION;
  } catch {
    return 0; // private mode or full storage: try again next visit
  }
}
