// La build sostituisce i due segnaposto con la versione e l'elenco dei file.
const CACHE = 'cooking-vault-2983079c5611'
const FILES = ["./","assets/index-B0Ea3PJb.js","assets/amatic-sc-latin-700-normal-CWCT83D-.woff2","assets/andika-latin-400-normal-CHUi-VR_.woff2","assets/andika-latin-700-normal-C99mtYFp.woff2","assets/index-Dins0zCn.css","assets/shantell-sans-latin-wght-normal-C_5QLSX6.woff2","favicon.svg","icona-180.png","icona-192.png","icona-512.png","manifest.webmanifest"]
// I file sono uguali per tutti: un "Vary" del server non deve nascondere la copia salvata.
const ANY = { ignoreVary: true, cacheName: CACHE }

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' })))).then(() => self.skipWaiting()))
})
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((key) => key.startsWith('cooking-vault-') && key !== CACHE).map((key) => caches.delete(key))))
    .then(() => self.clients.claim()))
})
self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== location.origin || url.pathname.includes('/api/')) return
  // La pagina arriva dalla rete, mai da una copia vecchia del browser, così si aggiorna; senza rete si usa la copia.
  if (request.mode === 'navigate') event.respondWith(fetch(request.url, { cache: 'no-cache' }).then((r) => (r.ok ? r : Promise.reject(r))).catch(() => caches.match('./', ANY)))
  else event.respondWith(caches.match(request, ANY).then((hit) => hit ?? fetch(request)))
})
