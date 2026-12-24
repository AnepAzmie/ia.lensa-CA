/* CA Admin: offline shell only. Data always comes from the network (Apps Script); same-origin GETs are network-first, nothing cross-origin is touched. */
const C='ca-admin-v4';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','app.enc','icon-192.png','../logo-ialensa.png','../logo-intro.webp','../bentuk-intro.webp'])).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('ca-admin')&&k!==C).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||/data\.json/.test(u.pathname)||u.pathname.includes('/lense/'))return;
  if(/-intro\.webp$/.test(u.pathname)){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));return}   // aset intro dari peranti: logo keluar serta-merta (tukar aset = naikkan C)
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp)).catch(()=>{})}return r}).catch(()=>caches.match(e.request)))});
