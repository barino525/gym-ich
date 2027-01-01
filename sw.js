// Bei jeder Aktualisierung die Nummer erhöhen
const NAME = "gym-ich-51", FILES = ["./", "index.html", "app.css", "kern.js", "extra.js", "figuren.js", "muskeln.js", "uebungen.js", "gewicht.js", "training.js", "analyse.js", "bonus.js", "bosse.js", "arena.js", "erfolg.js", "tipps.js", "speicher.js", "claude.js", "duell.js", "zaehler.js", "app.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("gym-ich-") && x !== NAME).map(x => caches.delete(x)))).then(() => self.clients.claim())));
// Immer die gespeicherte Fassung zuerst: startet sofort, auch bei schlechtem Netz. Neues kommt als ganzes Paket über die Nummer oben
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(NAME).then(async c => await c.match(e.request, { ignoreSearch: true }) ?? (e.request.mode === "navigate" ? await c.match("./") : null) ?? fetch(e.request)));
});
