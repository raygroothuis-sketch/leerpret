const CACHE='leerpret-pwa-2.14.52';
const ASSETS=['./index.html','./manifest.json','./icon-192-v51.png','./icon-512-v51.png','./logo.png'];
const scope=new URL(self.registration.scope);
async function network(req,ms=8000){const c=new AbortController();const t=setTimeout(()=>c.abort(),ms);try{return await fetch(req,{cache:'no-store',signal:c.signal})}finally{clearTimeout(t)}}
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);try{const entries=await Promise.all(ASSETS.map(async p=>{const r=await network(new URL(p,scope));if(!r.ok)throw Error(p);return [p,r]}));for(const [p,r] of entries)await c.put(p,r);await self.skipWaiting()}catch(err){await caches.delete(CACHE);throw err}})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;if(u.pathname.endsWith('/version.json')){e.respondWith(network(e.request,5000));return;}e.respondWith((async()=>{const c=await caches.open(CACHE);if(e.request.mode==='navigate'){const r=await c.match('./index.html');return r||await network(e.request)}return await c.match(e.request)||await network(e.request)})())});
