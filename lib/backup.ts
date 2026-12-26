/**
 * Moving progress to a new phone without an account: one file (.loopdeck) with the settings, scores, recall queue and
 * the Day 1 recording, made on the phone and opened on the other. No email, no password, nothing on a server.
 *
 * Versions (26 Dec, late; docs/STORAGE.md): every file says which version made it (v). This version writes v1 and reads
 * v1, plus older files that had no capsules part. A file from a newer Loop Deck is not half-read: the learner is told
 * to reload the page (which brings the newer version) and open it again. An optional passphrase seals the whole file
 * on the phone (lib/crypto.ts, AES-GCM); without it, nobody else can open the file anyway unless they have the file.
 */
export const BACKUP_VERSION = 1;
export type BackupFile = {
  app: "loopdeck-london";
  v: 1;
  at: string;
  local: Record<string, unknown>;
  /** day1, latest, and first:<line> / last:<line> for Lesson 1's phrases. */
  capsules: Record<string, { at: string; scores?: unknown; target?: string; data: string }>;
};

type Kept = { at: string; segmentId: string };
type Due = { prompt: { id: string } };

/**
 * Merge a backup into what this phone already has. Scores: both, without duplicates, latest 500. Recall: the backup's
 * entry wins for the same phrase. Anything else (settings, the device id): this phone's own, unless it has none.
 */
export function mergeLocal(mine: Record<string, unknown>, theirs: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = { ...theirs, ...mine };
  const A = "loopdeck.attempts";
  const R = "loopdeck.recall.v1";
  if (Array.isArray(theirs[A]) || Array.isArray(mine[A])) {
    const seen = new Map<string, Kept>();
    for (const a of [...((theirs[A] as Kept[]) || []), ...((mine[A] as Kept[]) || [])]) seen.set(`${a.at}|${a.segmentId}`, a);
    out[A] = [...seen.values()].sort((x, y) => x.at.localeCompare(y.at)).slice(-500);
  }
  // The review queue (lib/review.ts): both, by card; this phone's own card wins for the same line.
  const Q = "loopdeck.more-review";
  if (Array.isArray(theirs[Q]) || Array.isArray(mine[Q])) {
    const by = new Map<string, { id: string }>();
    for (const c of [...((theirs[Q] as { id: string }[]) || []), ...((mine[Q] as { id: string }[]) || [])]) by.set(c.id, c);
    out[Q] = [...by.values()];
  }
  if (Array.isArray(theirs[R]) || Array.isArray(mine[R])) {
    const by = new Map<string, Due>();
    for (const d of [...((mine[R] as Due[]) || []), ...((theirs[R] as Due[]) || [])]) by.set(d.prompt.id, d);
    out[R] = [...by.values()];
  }
  return out;
}

/** Is this a Loop Deck backup this version can read? */
export function isBackup(x: unknown): x is BackupFile {
  const b = x as BackupFile;
  return !!b && b.app === "loopdeck-london" && b.v === 1 && typeof b.local === "object" && !!b.local && typeof b.capsules === "object";
}

/**
 * Read any backup: brings an older shape up to this version, and says plainly why not when it can't.
 * "newer": made by a newer Loop Deck. "not": not a Loop Deck backup at all.
 */
export function readBackup(x: unknown): { ok: true; file: BackupFile } | { ok: false; why: "newer" | "not" } {
  const b = x as Partial<BackupFile> & { v?: number };
  if (!b || typeof b !== "object" || b.app !== "loopdeck-london" || typeof b.local !== "object" || !b.local) return { ok: false, why: "not" };
  if (typeof b.v === "number" && b.v > BACKUP_VERSION) return { ok: false, why: "newer" };
  const file: BackupFile = { app: "loopdeck-london", v: 1, at: typeof b.at === "string" ? b.at : new Date(0).toISOString(), local: b.local, capsules: b.capsules && typeof b.capsules === "object" ? b.capsules : {} };
  return { ok: true, file };
}
