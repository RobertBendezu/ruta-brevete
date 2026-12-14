const prefix='rutaAI:'+self.registration.scope+':', name=prefix+'81a3b7c51a78';
const files=['index.html','app.webmanifest','icon-192.png','icon-512.png'].map(x=>new URL(x,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==name)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
 u.search='';u.hash='';
 const k=u.href===self.registration.scope?files[0]:u.href;
 if(!files.includes(k))return;
 e.respondWith((async()=>{const c=await caches.open(name);try{const res=await fetch(e.request);if(res.ok&&!u.search&&e.request.url===u.href)await c.put(k,res.clone());if(res.ok)return res;return await c.match(k)||res}catch{return await c.match(k)||Response.error()}})())
});