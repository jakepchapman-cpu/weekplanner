/* keeps a copy of the app on the device, so it opens with no connection */
const V='week-planner-fdb149906a',FILES=["./", "./index.html", "./cloud.js", "./config.js", "./manifest.webmanifest", "./fonts/figtree.woff2", "./fonts/bodoni-moda.woff2", "./icons/maskable-512.png", "./icons/icon-192.png", "./icons/apple-touch-icon.png", "./icons/icon-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('week-planner-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
 /* config.js is checked online first, so an edit to it is picked up without a new version */
 if(u.pathname.endsWith('/config.js')){e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{if(!r.ok)throw 0;const c=r.clone();e.waitUntil(caches.open(V).then(k=>k.put('./config.js',c)));return r}).catch(()=>caches.match('./config.js')));return}
 e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./index.html':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
