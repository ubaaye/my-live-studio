// Minimal service worker for the MY LIVE STUDIO 3D sample app —
// present only so the browser offers "Install app" / "Add to Home
// screen". It caches NOTHING: every request goes straight to the
// network, so game code can never be served stale. (Same pattern as
// battle-sw.js, its own registration scope.)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { e.respondWith(fetch(e.request)); });
