// Only static site resources can be cached. Never intercept API calls.
const prefix = 'norsu-site-';
const cacheName = prefix + 'v1.0.0';
const files = [
  "./",
  "index.html",
  "install.js",
  "install.css",
  "manifest.webmanifest",
  "icons/icon-180.png",
  "icons/icon-192.png",
  "icons/icon-32.png",
  "icons/icon-512.png",
  "icons/icon.svg",
  "site.js?v=11",
  "style.css?v=11",
  "company-details-en.html",
  "company-details.html",
  "contact-en.html",
  "contact.html",
  "documents-en.html",
  "documents.html",
  "ecology-en.html",
  "ecology.html",
  "en.html",
  "field-en.html",
  "field.html",
  "geodesy-en.html",
  "geodesy.html",
  "geology-en.html",
  "geology.html",
  "hydromet-en.html",
  "hydromet.html",
  "laboratory-en.html",
  "laboratory.html",
  "services-en.html",
  "services.html",
  "sro-en.html",
  "sro.html",
  "work-en.html",
  "work.html",
  "media/concrete.jpg",
  "media/ecology.jpg",
  "media/field.jpg",
  "media/geodesy.jpg",
  "media/geology.jpg",
  "media/hero.jpg",
  "media/hydromet.jpg",
  "media/laboratory.jpg",
  "media/mountain.jpg",
  "media/office.jpg",
  "media/soil.jpg",
  "media/test-balance.svg",
  "media/test-curve.svg",
  "media/test-fill.svg",
  "media/test-house.svg",
  "media/test-pit.svg",
  "media/test-press.svg",
  "media/test-replacement.svg",
  "media/test-ring.svg"
];
const root = new URL(self.registration.scope);
const allowed = new Set(files.map(path => new URL(path, root).pathname));
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache=await caches.open(cacheName);
  await cache.addAll(files.map(path=>new Request(new URL(path,root),{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  const req=event.request, url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==root.origin||!allowed.has(url.pathname)||req.headers.has('Range'))return;
  event.respondWith((async()=>{
    try {
      const response=await fetch(req);
      if(response.status<500)return response;
    } catch {}
    const cached=await (await caches.open(cacheName)).match(req,{ignoreSearch:true});
    return cached||Response.error();
  })());
});
