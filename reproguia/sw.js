// Red primero (para recibir siempre la última versión de las fichas); si no hay conexión, copia guardada.
// Solo borra sus propias cachés (comparte dominio con GineGuía).
const C='reproguia-v18';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','fichas/index.json','fichas/areas.json','manifest.webmanifest','icon-192.png','icon-180.png'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('reproguia-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  const same=new URL(r.url).origin===location.origin;
  e.respondWith(fetch(r,same?{cache:'no-cache'}:{}).then(res=>{if(res.ok&&(new URL(r.url).origin===location.origin||r.url.includes('fonts.')))caches.open(C).then(c=>c.put(r,res.clone()));return res}).catch(()=>caches.open(C).then(c=>c.match(r,{ignoreSearch:true}).then(m=>m||c.match('index.html')))))});
