// Srba: minimalni service worker da telefon prepozna aplikaciju (instalacija).
// Ne kešira ništa: uvek se učitava najnovija verzija.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
