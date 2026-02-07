const CACHE_NAME = 'sotra-app-cache-v1';
const urlsToCache = [
    'index.html',
    'manifest.json',
    'Lignes.png',
    'Itineraire.png',
    'Carte_SOTRA.png',
    'Favoris.png',
    'Infos_Trafic.png',
    'Profil.png',
    'style.css'  // si tu as un fichier CSS séparé
];

// Installer le service worker et mettre les fichiers en cache
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('Mise en cache des fichiers');
                return cache.addAll(urlsToCache);
            })
    );
});

// Intercepter les requêtes et servir le cache si disponible
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then((response) => {
                return response || fetch(event.request);
            })
    );
});

// Mettre à jour le cache si le service worker change
self.addEventListener('activate', (event) => {
    const cacheWhitelist = [CACHE_NAME];
    event.waitUntil(
        caches.keys().then((cacheNames) => 
            Promise.all(
                cacheNames.map((cacheName) => {
                    if (!cacheWhitelist.includes(cacheName)) {
                        return caches.delete(cacheName);
                    }
                })
            )
        )
    );
});
