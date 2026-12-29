const CACHE_NAME = 'solat-offline-v152'
const APP_ASSETS = [
  './app.bundle.js',
  './index.html',
  './manifest.webmanifest',
  './public/icons/apple-touch-icon-180.png',
  './public/icons/icon-192.png',
  './public/icons/icon-512.png',
  './public/icons/icon.svg',
  './src/HYG-CC-BY-SA-4.0.txt',
  './src/HYG-LICENSE.txt',
  './src/buruj-glyphs.js',
  './src/location.js',
  './src/main.js',
  './src/prayer.js',
  './src/star-astronomy.js',
  './src/star-data.js',
  './src/stars-panel.js',
  './src/styles.css',
  './src/time.js',
  './src/vendor/ADHAN-LICENSE.txt',
  './src/vendor/ASTRONOMY-ENGINE-LICENSE.txt',
  './src/vendor/adhan.esm.min.js',
  './src/vendor/astronomy.esm.js',
  './src/zodiac-zoom.js'
]

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_ASSETS))
      .then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached
      return fetch(request).then(response => {
        if (response.ok) {
          const copy = response.clone()
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy))
        }
        return response
      }).catch(() => {
        if (request.mode === 'navigate') return caches.match('./index.html')
        return new Response('Offline', { status: 503, statusText: 'Offline' })
      })
    })
  )
})
