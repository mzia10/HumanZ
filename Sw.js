const CACHE_NAME = "humanz-cache-v1";
const urlsToCache = [
  "index.html",
  "manifest.json",
  "https://i.ibb.co/Q8L9cqN/darkcity-bg.jpg",
  "https://i.ibb.co/4MXMzYs/zombie-icon.png"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(resp => {
      return resp || fetch(e.request);
    })
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keyList =>
      Promise.all(keyList.map(key => {
        if (key !== CACHE_NAME) return caches.delete(key);
      }))
    )
  );
});