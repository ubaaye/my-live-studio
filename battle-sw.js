// Minimal service worker for the standalone Battle app — present only
// so the browser offers "Install app". It caches NOTHING: every
// request goes straight to the network, so game code can never be
// served stale.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { e.respondWith(fetch(e.request)); });
