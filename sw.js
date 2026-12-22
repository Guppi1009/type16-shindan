const C="type16-1e3e0742f3";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./","icon-192.png"])));self.skipWaiting();});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("type16-")&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  // まずネットの新しい版、4秒つながらなければ保存してある版
  const saved=()=>caches.match(r.mode==="navigate"?"./":r,{ignoreSearch:true});
  const net=fetch(r).then(x=>{if(x.ok&&r.mode==="navigate"){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put("./",y)));}return x;});
  e.respondWith(Promise.race([net,new Promise((_,f)=>setTimeout(f,4000))]).catch(async()=>(await saved())||net));});
