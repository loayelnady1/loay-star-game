self.addEventListener('install',e=>{e.waitUntil(caches.open('bus-pro-v1').then(c=>c.addAll(['bus-pro.html','manifest.json','icon.svg'])));self.skipWaiting();});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});
