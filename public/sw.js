// Orarito service worker (PWA, 1 Dec 2026). Small on purpose: it makes the site installable and keeps the
// never-changing files (page code with a fingerprint in its name, which changes with every update) on the phone after the first visit.
// 1 Dec: logo files are NOT kept any more (her worry: every update must reach the app), so nothing here can go stale.
// It does NOT promise offline pages: every page still comes fresh from the internet.
const CACHE = "orarito-static-v2";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith("/_next/static/")) return; // everything else: normal internet
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const hit = await c.match(req);
    if (hit) return hit;
    const res = await fetch(req);
    if (res.ok) c.put(req, res.clone());
    return res;
  }));
});
