/**
 * Syntraxel Offline PWA Service Worker
 * Network-first with automatic cache fallback so all 22 tools work offline without Wi-Fi.
 */
const CACHE_NAME = "syntraxel-v14";
const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./guides.html",
  "./about.html",
  "./privacy.html",
  "./terms.html",
  "./contact.html",
  "./404.html",
  "./styles.css",
  "./config.js",
  "./manifest.json",
  "./favicon.svg",
  "./js/site.js",
  "./js/icons.js",
  "./js/tools-extra.js",
  "./js/tools-pro.js",
  "./js/tools-creative.js",
  "./js/tools-pack-1.js",
  "./js/tools-pack-2.js",
  "./js/tools-studio.js",
  "./js/tools-visuals.js",
  "./js/tools-everyday.js",
  "./js/tools-compiler.js",
  "./js/tools-labs.js",
  "./js/tools-wow.js",
  "./js/tools-pack-3.js",
  "./js/app.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || caches.match("./index.html")))
  );
});
