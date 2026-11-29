// Kladde offline cache: app shell up front, the OCR files once they are first used.
const V = "kladde-v1";
const SHELL = ["./", "index.html", "datenschutz.html", "manifest.webmanifest", "vendor/fonts.css",
  "icons/icon-192.png", "icons/apple-touch-icon.png", "icons/favicon-32.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  const isPage = e.request.mode === "navigate";
  e.respondWith(isPage
    // pages: network first so updates arrive, cache when offline
    ? fetch(e.request).then(r => { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); return r; })
        .catch(() => caches.match(e.request).then(r => r || caches.match("index.html")))
    // files: cache first
    : caches.match(e.request).then(r => r || fetch(e.request).then(res => {
        if (res.ok) { const c = res.clone(); caches.open(V).then(x => x.put(e.request, c)); }
        return res;
      })));
});
