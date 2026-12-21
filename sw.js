/* e-SPJ: utamakan versi terbaru dari internet; pakai salinan tersimpan bila internet mati */
const C='espj-2',AWAL=['./','index.html','exceljs.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(AWAL)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;
  if(q.method!='GET'||new URL(q.url).origin!=location.origin)return;
  e.respondWith(fetch(q,{cache:'no-cache',signal:AbortSignal.timeout(8000)})
    .then(r=>{if(r.ok){const s=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,s)))}return r})
    .catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||Response.error())))});
