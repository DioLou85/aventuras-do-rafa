// Service worker do "Aventuras do Rafa": abre sempre a versão mais recente quando há internet
// e funciona offline com a última versão guardada.
const V = 'rafa-2026-12-23.1';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './favicon.png'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(V).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate' || r.destination === 'document') {
    e.respondWith(
      fetch(r, { cache: 'no-store' })
        .then((res) => {
          const cp = res.clone();
          caches.open(V).then((c) => c.put('./index.html', cp));
          return res;
        })
        .catch(() => caches.match('./index.html').then((m) => m || caches.match('./')))
    );
    return;
  }
  e.respondWith(
    caches.match(r).then((m) => m || fetch(r).then((res) => {
      const cp = res.clone();
      caches.open(V).then((c) => c.put(r, cp));
      return res;
    }))
  );
});
