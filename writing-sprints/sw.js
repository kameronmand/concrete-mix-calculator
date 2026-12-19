const name='writing-sprints-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon.svg','banks/index.json','banks/ielts-barrier-retrieval-01.json'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{
 const c=await caches.open(name);
 try{const res=await fetch(e.request);if(res.ok)await c.put(e.request,res.clone()).catch(()=>{});return res}
 catch{return (await c.match(e.request))||(e.request.mode==='navigate'&&await c.match('./'))||Response.error()}
 })())
});
