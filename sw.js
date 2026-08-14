const cacheName = "ola-pwa";

var filesToCache = [
    './',
    './manifest.webmanifest',
    './index.html',
    './css/style.css',
    './js/main.js'
]

self.addEventListener('install', event => {
    event.waitUntill(
        caches.open(cacheName)
        .then(cache=>
            cache.addAll(filesToCache)
        )
    );
});

self.addEventListener('fetch',event =>{
    event.respondeWith(
        caches.match(event.resquest)
            .then(response => {
                return response || 
                    fetch(event.resquest);
            }
        )
    );
});