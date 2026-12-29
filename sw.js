const CACHE="fresh-universal-v2623-library-light-path-171-200-1";
const ASSETS=["./", "index.html", "manifest.json", "icons/icon.svg", "app-0.b64','app-1.b64','app-2.b64','app-3.b64", "fresh-hub-catalog.json"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil((async()=>{
 const keep=await caches.open(CACHE);
 for(const k of await caches.keys()){
  if(k===CACHE)continue;
  const old=await caches.open(k);
  for(const req of await old.keys()){
   const u=new URL(req.url);
   if(u.pathname.includes("/dict2/")||u.pathname.includes("/bible/")){
    const r=await old.match(req);if(r)await keep.put(req,r);
   }
  }
  await caches.delete(k);
 }
 await self.clients.claim();
})())});
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET")return;
 const url=new URL(e.request.url);
 if(url.origin!==location.origin)return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
   const net=fetch(e.request).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return r}).catch(()=>hit);
   return hit||net;
 }));
});
