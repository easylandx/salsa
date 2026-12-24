const CACHE='salsa-v2b';
const SHELL=['./','index.html','manifest.webmanifest','icons/favicon.svg','icons/favicon-32.png','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
/* body tracker files, saved after the first use */
const LIBS=['cdn.jsdelivr.net','storage.googleapis.com'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('salsa-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const save=(req,res)=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}return res};
self.addEventListener('fetch',e=>{
  const req=e.request,url=new URL(req.url);
  if(req.method!=='GET')return;
  if(LIBS.includes(url.hostname))e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>save(req,r))));
  else if(url.origin===location.origin)e.respondWith(fetch(req).then(r=>save(req,r)).catch(()=>caches.match(req,{ignoreSearch:true}).then(hit=>hit||caches.match('index.html'))));
});
