// Généré par tools/release.mjs. Une version de cache = un ensemble cohérent de fichiers.
const RELEASE='7b7460a30937358b';
const PREFIX='mes-recettes-ninja:'+self.registration.scope+':';
const CACHE=PREFIX+RELEASE;
const FILES=['./','./index.html','./app.css','./app.mjs','./storage.mjs','./catalogue.json','./legacy-catalogue.json','./manifest.webmanifest','./icon-192.png','./icon-512.png','./illustration.svg'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 try{await cache.addAll(FILES.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})));}catch(error){await caches.delete(CACHE);throw error;}
 // Attendre le choix de mise à jour, ou la fermeture des onglets précédents.
})()));
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keys=await caches.keys();await Promise.all(keys.filter(key=>(key.startsWith(PREFIX)&&key!==CACHE)||key==='ninja-recettes-v1').map(key=>caches.delete(key)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url),scope=new URL(self.registration.scope);
 if(request.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  // Toutes les ressources de l’application viennent de la même version installée.
  const cached=await cache.match(request,{ignoreSearch:true});if(cached)return cached;
  if(request.mode==='navigate')return await cache.match(new URL('./index.html',scope))||fetch(request);
  // Ne jamais retourner du HTML pour une image, un module ou un JSON manquant.
  try{return await fetch(request);}catch{return new Response('Ressource indisponible hors connexion.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}
 })());
});
