"use client";
/**
 * "Ready for the Underground": a module's page, its script and every recorded line saved into the offline cache in one
 * tap, with progress, so it plays with no signal. The service worker serves them from there (public/sw.js).
 */
const CACHE = "loopdeck-v2";
const KEY = "loopdeck.offline";

const saved = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]") as string[];
  } catch {
    return [];
  }
};

export const isSavedOffline = (lessonId: string) => saved().includes(lessonId);

/** Save a lesson for offline use. Asks the browser to keep it (persistent storage) so it isn't cleared under pressure. */
export async function saveForOffline(lessonId: string, stemUrls: string[], onProgress?: (done: number, total: number) => void, pages?: string[]): Promise<boolean> {
  if (typeof caches === "undefined") return false;
  void navigator.storage?.persist?.().catch(() => false);
  const c = await caches.open(CACHE);
  // 26 Dec (#23): Spanish lessons pass their own page (/spanish/…); their voices come from the device, so no stems.
  const urls = [...(pages ?? [`/lesson/${lessonId}`, `/api/lessons?id=${encodeURIComponent(lessonId)}`]), ...stemUrls];
  let done = 0;
  let ok = true;
  // A few at a time, so a phone on 4G isn't flooded.
  for (let k = 0; k < urls.length; k += 4) {
    await Promise.all(
      urls.slice(k, k + 4).map(async (u) => {
        try {
          const r = await fetch(u, { cache: "reload" });
          if (r.ok) await c.put(u, r);
          else ok = false;
        } catch {
          ok = false;
        }
        onProgress?.(++done, urls.length);
      }),
    );
  }
  if (ok) {
    try {
      localStorage.setItem(KEY, JSON.stringify(Array.from(new Set([...saved(), lessonId]))));
    } catch {
      /* private mode */
    }
  }
  return ok;
}

/** Warm the cache for the next lines, so moving between voices has no gap. */
export function prefetch(urls: string[]): void {
  for (const u of urls) void fetch(u).catch(() => {});
}
