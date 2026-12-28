const C="rihlah-v1",HOST=["cdn.tailwindcss.com","cdnjs.cloudflare.com","fonts.googleapis.com","fonts.gstatic.com"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","manifest.webmanifest","icons/icon-192.png"])))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET"||r.headers.has("range")||/\.(mp3|mp4)$/.test(u.pathname))return;
const luar=HOST.includes(u.host);if(!luar&&u.origin!==location.origin)return;
const ambil=()=>fetch(r).then(s=>{if(s.ok||s.type==="opaque"){const k=s.clone();caches.open(C).then(c=>c.put(r,k))}return s});
e.respondWith(luar?caches.match(r).then(h=>h||ambil()):ambil().catch(()=>caches.match(r).then(h=>h||caches.match("./"))))});
