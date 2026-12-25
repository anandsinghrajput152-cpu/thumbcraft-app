self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode==='navigate'){
    e.respondWith(fetch(e.request).catch(()=>new Response('You are offline. Please check your internet connection.',{status:503,headers:{'Content-Type':'text/plain'}})));
  }
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c)return c.focus()}return self.clients.openWindow('./')}));
});
self.addEventListener('push',e=>{
  let d={};try{d=e.data?e.data.json():{}}catch(x){}
  const n=d.notification||d;
  e.waitUntil(Promise.all([
    self.registration.showNotification(n.title||'ThumbCraft',{body:n.body||'You have a new update. Tap to open.',icon:'icon-192.png',badge:'icon-192.png',vibrate:[200,100,200],tag:'tc-push',renotify:true}),
    (self.navigator&&self.navigator.setAppBadge)?self.navigator.setAppBadge().catch(()=>{}):null
  ]));
});
