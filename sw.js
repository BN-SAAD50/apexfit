const C='apexfit-v5',A=['./','index.html','manifest.webmanifest','4-icon-192.png','5-icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
/* cache-first: opens instantly with no signal; refreshes cache in background when online */
self.addEventListener('fetch',e=>{
  const rq=e.request;if(rq.method!=='GET')return;
  const u=new URL(rq.url);if(u.origin!==location.origin)return;
  e.respondWith(caches.match(rq,{ignoreSearch:true}).then(hit=>{
    const net=fetch(rq).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(rq,cp))}return r}).catch(()=>null);
    if(hit){e.waitUntil(net);return hit}
    return net.then(r=>r||caches.match('./')||caches.match('index.html'));
  }));
});
