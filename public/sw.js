/*
 * Offline for the commute: the app's pages and every lesson and recorded line, kept after the first play. A lesson
 * opened once plays again with no signal; scores shared while offline are simply not sent.
 */
const CACHE = "loopdeck-v2";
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
    e.respondWith(caches.open(CACHE).then(async (c) => (await c.match(req)) || fetch(req).then((r) => (r.ok && c.put(req, r.clone()), r))));
    return;
  }
  if (url.origin !== self.location.origin || url.pathname.startsWith("/api/studio") || url.pathname.startsWith("/studio") || url.pathname.startsWith("/api/spar")) return;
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
