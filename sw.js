const F={
"app.js": "c3a11b89e4ce",
"audio-l0.mp3": "2175167cc60b",
"audio-l1.mp3": "8faf98ef1765",
"audio-l2.mp3": "5d96bf3ce295",
"audio-l3.mp3": "17ef241f54f5",
"audio-l4.mp3": "4c2af1442e2a",
"audio-l5.mp3": "e0877e8185e9",
"audio-l6.mp3": "1d6f076d282f",
"audio-l7.mp3": "b91b98de2b35",
"audio-l8.mp3": "76bc1f19b210",
"audio-l9.mp3": "59ef9e7d26c9",
"audio-p0.mp3": "68e1c4cccbaa",
"audio-p1.mp3": "a80eddeeddd2",
"audio-p2.mp3": "6c0325e6e9b2",
"audio-p3.mp3": "f83b85be4b03",
"audio-p4.mp3": "309985c4d282",
"audio-p5.mp3": "01883990beb0",
"audio-p6.mp3": "74f93bce761e",
"audio-p7.mp3": "72ecc0b897c4",
"audio-p8.mp3": "6e46167bdc2c",
"audio-r.mp3": "5a6ae9778875",
"audio-s.mp3": "47db90be802e",
"audio-w.mp3": "4451e99c1bc0",
"audio-x.mp3": "966210d646f4",
"audios.json": "922aa7b7bdbd",
"escenas.js": "f569b89dedce",
"icono-192.png": "dd4f0466f523",
"icono-512.png": "11583978f73f",
"icono-lleno.png": "db5bf8e44c0a",
"iconos.json": "a66c090f7513",
"index.html": "d81946283d00",
"instala.js": "bc6ea6ee3e3f",
"lecciones.js": "e0b1bc8cb6c3",
"lecturas.js": "38b065e95ccd",
"manifest.json": "6d66ab81d2d9",
"overpass-400.woff2": "f835f9c7e126",
"overpass-600.woff2": "34c3c4df94ee",
"overpass-700.woff2": "6a855eb539e6",
"overpass-900.woff2": "faf77643cad6",
"palabras-reto.js": "97dd71797e84",
"palabras.js": "96293d441296",
"videos.js": "84311bd17422"
};
const C='app-ingles',base=new URL('./',self.location).href,llave=f=>base+f+'?h='+F[f];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C),q=Object.keys(F);
  const uno=async()=>{for(let f;f=q.shift();){const k=llave(f);if(await c.match(k))continue;const r=await fetch(k,{cache:'no-store'});if(!r.ok)throw Error(f);await c.put(k,r)}};
  await Promise.all([uno(),uno(),uno(),uno()]);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const c=await caches.open(C),v=new Set(Object.keys(F).map(llave));for(const r of await c.keys())if(!v.has(r.url))await c.delete(r);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||!u.href.startsWith(base)||u.search.startsWith('?h='))return;const f=u.href.slice(base.length).split(/[?#]/)[0]||'index.html';if(!F[f])return;
  e.respondWith(caches.open(C).then(c=>c.match(llave(f))).then(r=>r||fetch(e.request)))});
