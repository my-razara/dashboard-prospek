// Alamat ini sudah pindah ke app.izinin.id. Service worker ini hanya membersihkan cache aplikasi lama
// supaya HP/laptop yang sudah memasang aplikasi lama langsung melihat halaman pengalihan.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())await caches.delete(k);
  await self.clients.claim();
  const cs=await self.clients.matchAll({type:"window"});
  cs.forEach(c=>{try{c.navigate(c.url)}catch(_){}});
})()));
