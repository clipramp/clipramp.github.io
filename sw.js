/* ClipRamp: keeps the app working with no internet */
const V='cr-4af39e',CORE=['./','city.js?v=4af39e','world.js?v=4af39e','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','icon.png','icon.svg','icon-192.png','icon-512.png','manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(u=>fetch(new Request(u,u.startsWith('http')?{mode:'cors'}:{cache:'reload'})).then(r=>{if(!r.ok)throw 0;return c.put(u,r)}).catch(x=>{if(u==='./')throw x})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('cr-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;const own=u.origin===location.origin;
 if(q.mode==='navigate'){if(!own||!(u.pathname===new URL(self.registration.scope).pathname||u.pathname.endsWith('/index.html')))return;return e.respondWith(fetch(q).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(V).then(c=>c.put('./',k)))}return r}).catch(()=>caches.match('./')))}
 if(!own&&!/^(cdnjs\.cloudflare|fonts\.(googleapis|gstatic))\.com$/.test(u.hostname))return;
 e.respondWith(caches.match(q).then(m=>m||fetch(q).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();e.waitUntil(caches.open(V).then(c=>c.put(q,k)))}return r})))});
