// Minimal Service Worker required for iOS/iPadOS PWA installation
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Pass network requests through normally
  event.respondWith(fetch(event.request));
});
