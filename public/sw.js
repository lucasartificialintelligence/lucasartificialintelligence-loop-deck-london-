/*
 * Offline for the commute: the app's pages and every lesson and recorded line, kept after the first play. A lesson
 * opened once plays again with no signal; scores shared while offline are simply not sent.
 */
const CACHE = "loopdeck-v2";  // keep in step with lib/offline.ts (bump both to clear old caches)
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["/", "/practice", "/capsule", "/manifest.webmanifest", "/icon-192.png"])).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Recorded lines (Supabase storage) and lesson data: cache first, they don't change under the same address.
  const audio = /\/storage\/v1\/object\/public\/stems\//.test(url.pathname);
  if (audio) {
    e.respondWith(
      caches.open(CACHE).then(async (c) => {
        // iPhone's audio player asks for byte ranges: answer from the cached copy with a 206, so offline lines play.
        const range = req.headers.get("range");
        const hit = await c.match(req.url);
        if (hit && range) return partial(hit, range);
        if (hit) return hit;
        const r = await fetch(range ? new Request(req.url) : req);
        if (r.ok && r.status === 200) await c.put(req.url, r.clone());
        return range && r.status === 200 ? partial(r, range) : r;
      }),
    );
    return;
  }
  if (url.origin !== self.location.origin || url.pathname.startsWith("/api/studio") || url.pathname.startsWith("/studio") || url.pathname.startsWith("/preview") || url.pathname.startsWith("/api/spar")) return;
  // Pages and lesson data: the network first, the cached copy when there is no signal.
  e.respondWith(
    fetch(req)
      .then((r) => {
        if (r.ok) caches.open(CACHE).then((c) => c.put(req, r.clone()));
        return r;
      })
      .catch(() => caches.match(req).then((m) => m || caches.match("/"))),
  );
});

/** A 206 Partial Content answer for "Range: bytes=a-b", cut from a full cached response. */
async function partial(res, range) {
  const buf = await res.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(range) || [];
  const size = buf.byteLength;
  const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2] || 0));
  const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: { "Content-Type": res.headers.get("Content-Type") || "audio/wav", "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": String(end - start + 1), "Accept-Ranges": "bytes" },
  });
}
