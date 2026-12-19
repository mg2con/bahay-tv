// Bahay TV: keeps the app's own files on the iPad so it opens fast. Streams are never cached.
const V = "bahay-v4";
const SHELL = ["index.html", "channels.js", "manifest.webmanifest", "fonts/Lexend-500.ttf", "fonts/Lexend-700.ttf", "icons/icon-180.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== "GET") return;
  // network first (so channel-list updates arrive), cached copy when offline/slow
  e.respondWith(fetch(e.request, { cache: "no-store" }).then(r => { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request)));
});
