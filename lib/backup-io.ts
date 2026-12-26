"use client";
/**
 * Making and opening a .loopdeck file on the phone (26 Dec, late: one place, used by /capsule and /backup). Pure
 * merging and version checks are in lib/backup.ts.
 */
import { capsuleKeys, getCapsule, putCapsule, type Capsule, type CapsuleKey } from "@/lib/store";
import { mergeLocal, readBackup, type BackupFile } from "@/lib/backup";
import { isSealed, seal, unseal } from "@/lib/crypto";

/** Everything this app keeps on the phone, in one file, downloaded. With a passphrase it's sealed first. */
export async function downloadBackup(pass: string): Promise<void> {
  const local: Record<string, unknown> = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)!;
    if (!k.startsWith("loopdeck.")) continue;
    try {
      local[k] = JSON.parse(localStorage.getItem(k) || "null");
    } catch {
      /* not ours */
    }
  }
  const asData = (b: Blob) =>
    new Promise<string>((res) => {
      const r = new FileReader();
      r.onload = () => res(String(r.result));
      r.readAsDataURL(b);
    });
  const capsules: BackupFile["capsules"] = {};
  for (const k of await capsuleKeys()) {
    const c = await getCapsule(k);
    if (c) capsules[k] = { at: c.at, scores: c.scores, target: c.target, data: await asData(c.blob) };
  }
  const file: BackupFile = { app: "loopdeck-london", v: 1, at: new Date().toISOString(), local, capsules };
  const body = pass ? JSON.stringify(await seal(JSON.stringify(file), pass)) : JSON.stringify(file);
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([body], { type: "application/json" }));
  a.download = `loopdeck-${file.at.slice(0, 10)}.loopdeck`;
  a.click();
}

export type OpenResult = "ok" | "needs-pass" | "newer" | "not" | "unreadable";

/** Open a backup: scores, reviews and recall merged with what's here; recordings only where this phone has none. */
export async function openBackup(f: File, pass: string): Promise<OpenResult> {
  try {
    let raw: unknown = JSON.parse(await f.text());
    if (isSealed(raw)) {
      const open = await unseal(raw, pass);
      if (open === null) return "needs-pass";
      raw = JSON.parse(open);
    }
    const r = readBackup(raw);
    if (!r.ok) return r.why;
    const b = r.file;
    const mine: Record<string, unknown> = {};
    for (const k of Object.keys(b.local)) {
      const v = localStorage.getItem(k);
      if (v !== null) mine[k] = JSON.parse(v);
    }
    for (const [k, v] of Object.entries(mergeLocal(mine, b.local))) if (k.startsWith("loopdeck.")) localStorage.setItem(k, JSON.stringify(v));
    // A first take keeps the earlier one; a latest take keeps the newer one.
    for (const [key, c] of Object.entries(b.capsules)) {
      if (!/^(day1|latest|first:[\w.-]+|last:[\w.-]+)$/.test(key)) continue;
      const k = key as CapsuleKey;
      const here = await getCapsule(k);
      const earliest = k === "day1" || k.startsWith("first:");
      if (here && (earliest ? here.at <= c.at : here.at >= c.at)) continue;
      await putCapsule(k, { at: c.at, scores: c.scores as Capsule["scores"], target: c.target, blob: await (await fetch(c.data)).blob() });
    }
    return "ok";
  } catch {
    return "unreadable";
  }
}
