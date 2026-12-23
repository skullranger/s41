// Service worker S41: simpan file tampilan agar halaman cepat dibuka.
// Data selalu diambil langsung dari server (Apps Script), tidak pernah disimpan di cache.
// Naikkan nomor versi setiap kali index.html diperbarui.
// Hanya cache milik S41 yang dihapus, karena alamat skullranger.github.io dipakai bersama GERCEP & Lightgo.
const AWAL = 's41-', CACHE = AWAL + 'v4';
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(AWAL) && k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); }
    return r;
  }).catch(() => caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true }).then(r => r || c.match('./index.html')))));
});
