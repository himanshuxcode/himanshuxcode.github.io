// Retires the service worker installed by the previous Flutter build of this site.
// Browsers re-check this URL on each visit; this version clears the old caches,
// unregisters itself and reloads open tabs so they load the static site.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((key) => caches.delete(key)));
    await self.registration.unregister();
    const tabs = await self.clients.matchAll({ type: 'window' });
    tabs.forEach((tab) => tab.navigate(tab.url));
  })());
});
