/* RATESCAPE service worker (phase 7a). The build writes it to dist/sw.js with a new VERSION on every build.
   Offline: the game page, manifest and icons are kept on install. Opening the game: network first (so a new version
   arrives as soon as the device is online), the kept copy when offline. Everything else from the same site, e.g.
   lang/<code>.json of later languages: kept copy first, network otherwise (and then kept). The shared RAXDEV login
   library (/assets/rx-cloud/, outside the game folder): network first, so its updates arrive at once. */
const VERSION='64f0ca924798',CACHE='ratescape-'+VERSION;
const CORE=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('ratescape-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put('index.html',c))}return res}).catch(()=>caches.match('index.html',{ignoreSearch:true}).then(x=>x||caches.match('./'))));return}
 if(!r.url.startsWith(self.registration.scope)){e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res})))});
