/* Keeps the page itself working with no internet. Always tries the live copy first. */
var CACHE = 'jpt-audiobooks-1';
var FILES = ['./', 'app.js', 'tags.js', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png', '../journal/fonts/inter-latin.woff2', '../journal/fonts/outfit-latin.woff2'];
self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }));
});
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) {
    if (r.ok) { var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); }
    return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || Response.error(); }); }));
});
