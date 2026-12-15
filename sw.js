// Service worker: app utilizzabile anche con connessione scarsa.
// Cambia VERSIONE ogni volta che modifichi i file, così i telefoni scaricano l'aggiornamento.
const VERSIONE = "lubiana-v2";
const FILE_APP = ["./", "index.html", "style.css", "app.js", "data.js", "manifest.webmanifest",
  "icons/icon-192.png", "icons/icon-512.png",
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css", "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"];
const TILES = "lubiana-tiles";

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSIONE).then(c => c.addAll(FILE_APP)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k !== VERSIONE && k !== TILES).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  // Tessere della mappa: prima la cache, poi la rete (così le zone già viste restano offline)
  if (url.hostname.endsWith("tile.openstreetmap.org")) {
    e.respondWith(caches.open(TILES).then(async c => {
      const hit = await c.match(e.request);
      if (hit) return hit;
      const res = await fetch(e.request);
      if (res.ok) c.put(e.request, res.clone());
      return res;
    }));
    return;
  }
  // File dell'app: prima la rete (per avere sempre l'ultima versione), se manca la rete usa la cache
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok && (url.origin === location.origin || url.hostname === "unpkg.com")) {
      const copia = res.clone(); caches.open(VERSIONE).then(c => c.put(e.request, copia));
    }
    return res;
  }).catch(() => caches.match(e.request)));
});
