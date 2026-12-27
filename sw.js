// Garde l'application sur l'appareil : réseau d'abord (mises à jour), copie locale sans internet
const C='boutique-v2';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.add('./')).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.location.origin)||r.url.includes('licence.json'))return;
  const key=r.mode==='navigate'?'./':r;
  const net=fetch(r).then(async x=>{if(x.ok)await(await caches.open(C)).put(key,x.clone());return x});
  const slow=new Promise((_,ko)=>setTimeout(ko,4000));
  e.respondWith(Promise.race([net,slow]).catch(async()=>(await caches.match(key))||net));
  e.waitUntil(net.catch(()=>{}))});