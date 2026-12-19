// Cache only the application shell, never imported logs or backups.
// The prefix includes the scope so that separate projects on the same origin stay independent.
const PREFIX = 'ccfolia-log-viewer:' + self.registration.scope + ':';
const CACHE = PREFIX + '2026-12-19-drive-deploy-5';
const base = new URL(self.registration.scope);
const files = ['index.html', 'drive-config.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const urls = files.map(file => new URL(file, base).href);
const entry = urls[0];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache =>
    cache.addAll(urls.map(url => new Request(url, {cache: 'reload'})))
  ));
  // Keep an existing tab on its version until it is closed.
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key))
  )));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== base.origin) return;
  const appPage = request.mode === 'navigate' &&
    (url.pathname === base.pathname || url.pathname === new URL(entry).pathname);
  if (appPage) {
    event.respondWith((async () => {
      // Use one consistent release until the new service worker is activated.
      const cache = await caches.open(CACHE);
      return (await cache.match(entry)) || fetch(request);
    })());
  } else if (url.href === new URL('drive-config.js', base).href) {
    // A public OAuth client ID can be set after the initial deployment. Refresh its config online.
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(request, {cache: 'no-cache'});
        if (response.ok && !response.redirected) await cache.put(request, response.clone());
        return response;
      } catch { return (await cache.match(request)) || Response.error(); }
    })());
  } else if (urls.includes(url.href)) {
    event.respondWith(caches.open(CACHE).then(async cache =>
      (await cache.match(request)) || fetch(request)
    ));
  }
});
