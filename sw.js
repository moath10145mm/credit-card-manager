const CACHE='ccm-pwa-v2.1.3-'+self.registration.scope;
const ROOT=new URL('./',self.registration.scope).href;
const ASSETS=['./','./index.html','./manifest.json','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(url=>new Request(url,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('ccm-pwa-')&&k.endsWith(self.registration.scope)&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(ROOT))return;if(r.mode==='navigate'){e.respondWith((async()=>{try{const res=await fetch(r,{cache:"no-store"});if(res.ok)return res;return (await caches.match(ROOT+'index.html',{cacheName:CACHE}))||res;}catch{return (await caches.match(ROOT+'index.html',{cacheName:CACHE}))||Response.error();}})());}else if(ASSETS.includes(r.url)){e.respondWith(caches.match(r,{cacheName:CACHE}).then(x=>x||fetch(r)));}});
