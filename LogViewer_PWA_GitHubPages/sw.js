const PREFIX = 'ccfolia-viewer-' + self.registration.scope + '-';
const CACHE = PREFIX + '6c3f10afa381';
const ASSETS = ['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install', event => {
 event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS.map(url => new Request(url,{cache:'reload'})))));
});
self.addEventListener('activate', event => {
 event.waitUntil((async()=>{for(const key of await caches.keys()) if(key.startsWith(PREFIX)&&key!==CACHE) await caches.delete(key); await self.clients.claim();})());
});
self.addEventListener('fetch', event => {
 const req=event.request; const url=new URL(req.url); const scope=new URL(self.registration.scope);
 if(req.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname)) return;
 const relative=url.pathname.slice(scope.pathname.length);
 if(req.mode==='navigate' && (relative===''||relative==='index.html')) {
  event.respondWith(caches.open(CACHE).then(cache=>cache.match('./index.html')).then(hit=>hit||fetch(req))); return;
 }
 if(ASSETS.some(asset=>asset.slice(2)===relative)) event.respondWith(caches.open(CACHE).then(cache=>cache.match(req,{ignoreSearch:true})).then(hit=>hit||fetch(req)));
});
