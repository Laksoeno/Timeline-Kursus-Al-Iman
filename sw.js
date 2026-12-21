// Service worker Timeline Kursus al-Iman: membuat aplikasi bisa dipasang dan tetap
// terbuka saat koneksi putus. Selalu mengambil versi terbaru dari jaringan dulu;
// salinan tersimpan hanya dipakai saat offline. Data Google Sheets tidak disimpan di sini.
const CACHE = 'timeline-al-iman-v1';
const SHELL = ['./', 'index.html', 'config.js', 'logo.png', 'icon.png', 'manifest.webmanifest', 'icon-192.png'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).catch(() => {}));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok && !url.search) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
  );
});
