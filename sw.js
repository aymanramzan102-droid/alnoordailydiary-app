const CACHE_NAME='alnoor-diary-v9-professional';
const FILES=['./','./index.html','./style.css','./app.js','./manifest.json','./icons/icon-192.png','./icons/icon-512.png','./assets/school-logo.jpg','./assets/fonts/baloo-2-latin-700-normal.woff2','./assets/fonts/baloo-2-latin-800-normal.woff2','./assets/fonts/caveat-latin-700-normal.woff2','./assets/fonts/patrick-hand-latin-400-normal.woff2','./assets/fonts/playfair-display-latin-700-italic.woff2','./assets/fonts/playfair-display-latin-700-normal.woff2','./assets/fonts/poppins-latin-400-normal.woff2','./assets/fonts/poppins-latin-500-normal.woff2','./assets/fonts/poppins-latin-600-normal.woff2','./assets/fonts/poppins-latin-700-normal.woff2'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(FILES))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k))))));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{
  const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(event.request,copy));return response;
 }).catch(()=>caches.match('./index.html'))));
});
