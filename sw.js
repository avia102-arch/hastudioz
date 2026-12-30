/* The newest files when there is a connection, the last ones seen when there is none */
const NAME='studio-836012bc35',LIBS=['cdnjs.cloudflare.com','cdn.jsdelivr.net','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('studio-')&&k!==NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
const keep=async(q,r)=>{if(r&&(r.ok||r.type==='opaque')){const c=await caches.open(NAME);await c.put(q,r.clone()).catch(()=>{})}return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||q.headers.has('range'))return;
 if(u.origin===location.origin)e.respondWith(fetch(q).then(r=>{e.waitUntil(keep(q,r.clone()));return r}).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||Response.error())));
 else if(LIBS.includes(u.hostname))e.respondWith(caches.match(q).then(r=>r||fetch(q).then(n=>{e.waitUntil(keep(q,n.clone()));return n})))});
