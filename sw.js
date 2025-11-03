// ===============================================
// RICH CULTURE - Mera Madhya Pradesh
// Service Worker - Handles offline caching for PWA
// ===============================================

const CACHE_NAME = 'rich-culture-v2';
const urlsToCache = [
  '/',
  '/index.html',
  '/style.css',
  '/script.js',
  '/quizData.js',
  '/monuments.geojson',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png',
  '/monuments/MP_CUISINE_Q1.jpg',
  '/monuments/MP_FESTIVAL_Q2.jpg',
  '/monuments/MP_ARCHITECTURE_Q3.jpg',
  '/monuments/MP_NATURE_Q4.jpg',
  '/monuments/MP_HISTORY_Q5.jpg',
  '/monuments/MP_BUDDHIST_Q6.jpg',
  '/monuments/MP_CULTURE_Q7.jpg',
  '/monuments/MP_RELIGION_Q8.jpg',
  '/monuments/MP_UJJAIN_Q9.jpg',
  '/monuments/MP_OMKAR_Q10.jpg',
  '/monuments/MP_BHIMBETKA_Q11.jpg',
  '/monuments/MP_ORCHHA_Q12.jpg',
  '/monuments/MP_DURGAVATI_Q13.jpg',
  '/monuments/MP_BHOJPUR_Q14.jpg',
  '/monuments/MP_TANSEN_Q15.jpg',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
];

// Install event - cache resources
self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function(cache) {
        console.log('Cache opened successfully');
        return cache.addAll(urlsToCache);
      })
      .catch(function(error) {
        console.error('Cache installation failed:', error);
      })
  );
  self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys().then(function(cacheNames) {
      return Promise.all(
        cacheNames.map(function(cacheName) {
          if (cacheName !== CACHE_NAME) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', function(event) {
  event.respondWith(
    caches.match(event.request)
      .then(function(response) {
        // Cache hit - return cached response
        if (response) {
          return response;
        }

        // Clone the request
        const fetchRequest = event.request.clone();

        return fetch(fetchRequest).then(function(response) {
          // Check if valid response
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }

          // Clone the response
          const responseToCache = response.clone();

          // Cache the fetched response for future use
          caches.open(CACHE_NAME)
            .then(function(cache) {
              // Only cache GET requests
              if (event.request.method === 'GET') {
                cache.put(event.request, responseToCache);
              }
            });

          return response;
        }).catch(function(error) {
          console.log('Fetch failed; returning offline page instead.', error);
          // You can return a custom offline page here if needed
        });
      })
  );
});

// Background sync for future enhancements
self.addEventListener('sync', function(event) {
  if (event.tag === 'sync-scores') {
    event.waitUntil(syncScores());
  }
});

function syncScores() {
  // Placeholder for future score synchronization
  return Promise.resolve();
}

// Push notification support for future enhancements
self.addEventListener('push', function(event) {
  const title = 'Heritage Trail';
  const options = {
    body: event.data ? event.data.text() : 'New heritage site discovered!',
    icon: '/icon-192.png',
    badge: '/icon-192.png'
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});
