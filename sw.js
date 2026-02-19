const CACHE_NAME = 'fvv-smart-hub-v1';
const ASSETS = [
    '/',
    '/index.html',
    '/style.css',
    '/app.js',
    '/manifest.json'
];

// O'rnatish bosqichi
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(ASSETS))
    );
});

// Faollashtirish
self.addEventListener('activate', (event) => {
    console.log('SW faollashtirildi');
});

// So'rovlarni tutib qolish (Offline ishlash uchun)
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then(response => response || fetch(event.request))
    );
});
