const cacheName='km-recall-shell-v2';
const local=p=>new URL(p,self.registration.scope).href;
const files=['./','index.html','manifest.webmanifest','icon.png'].map(local);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 await cache.addAll(files);
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim();
 const names=await caches.keys();
 await Promise.all(names.filter(n=>n==='km-recall-v1'||(n.startsWith('km-recall-shell-')&&n!==cacheName)).map(n=>caches.delete(n)));
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!files.includes(e.request.url))return;
 e.respondWith((async()=>{
  const c=await caches.open(cacheName);
  try{const r=await fetch(e.request);if(r.ok){await c.put(e.request,r.clone());return r}}catch{}
  return await c.match(e.request)||await c.match(local('./'))||new Response('Reconnect to load Recall.',{status:503});
 })());
});
