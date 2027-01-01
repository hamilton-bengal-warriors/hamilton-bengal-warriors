// Always loads the newest page from the internet; the saved copy is only for when there is no signal.
const CACHE="hbw-v1";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
const r=e.request,u=new URL(r.url);
if(r.method!=="GET"||u.origin!==location.origin||/(admin|dashboard)\.html$/.test(u.pathname))return;
e.respondWith(fetch(r).then(res=>{
if(res.ok){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r,copy)));}
return res;
}).catch(()=>caches.match(r).then(x=>x||Response.error())));
});
