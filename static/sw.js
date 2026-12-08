// Kill switch for the old lurdy.eu website (WordPress, before December 2026). If it left a service worker in a
// visitor's browser, the browser fetches this file when it checks for an update: the old worker is replaced by this
// one, which deletes the old copies, removes itself and reloads the open pages, so they show the new site.
// The new site registers no service worker of its own.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) await caches.delete(key);
    await self.registration.unregister();
    for (const client of await self.clients.matchAll({ type: "window" })) client.navigate(client.url);
  })());
});
