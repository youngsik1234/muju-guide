const V='mg-r51-6281130c41';const CORE=["./", "index.html", "base5.css", "app.css", "core5.js", "i18n.js", "ui.js", "icons.svg", "places.json", "manifest.json", "icon-192.png", "img/a-winter.webp", "img/c-winter.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.hostname.includes('script.google')||u.hostname.includes('open-meteo')||u.hostname.includes('tile.openstreetmap'))return;
  // 화면(html)과 장소 데이터는 새것 먼저, 안 되면 저장본
  if(r.mode==='navigate'||u.pathname.endsWith('places.json')){e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r.mode==='navigate'?'index.html':r,c))}return res}).catch(()=>caches.match(r.mode==='navigate'?'index.html':r,{ignoreSearch:true})));return}
  // 나머지(css·js·이미지·글꼴·지도 라이브러리)는 저장본 먼저 + 뒤에서 새로 받기
  if(u.origin===location.origin||u.hostname==='unpkg.com'||u.hostname.includes('fonts.g')||u.hostname==='cdn.jsdelivr.net'){e.respondWith(caches.match(r,{ignoreSearch:u.origin===location.origin}).then(hit=>{const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res}).catch(()=>hit);return hit||net}))}
});
