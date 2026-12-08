const CACHE='theguardian-v3';
const FILES=['./','./index.html','./manifest.webmanifest','./patches/patcher.js','./patches/manifest.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);
 // El catálogo y los capítulos remotos nunca se guardan en caché HTTP:
 // así cada conexión puede detectar publicaciones nuevas de GitHub.
 if(url.hostname==='raw.githubusercontent.com')return;
 if(url.origin!==self.location.origin)return;
 e.respondWith(caches.match(e.request).then(cached=>cached||fetch(e.request).then(response=>{
  if(response.ok){const copy=response.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}
  return response;
 }).catch(()=>caches.match('./index.html'))));
});
