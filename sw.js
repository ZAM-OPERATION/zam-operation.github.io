// Notis tugas ZAM OPERATION. Tiada simpanan luar talian, jadi laman sentiasa versi terbaru.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let m={};try{m=e.data.json()}catch(_){}
 e.waitUntil(self.registration.showNotification(m.t||'ZAM OPERATION',{body:m.b||'Ada tugas untuk anda.',icon:'zam-icon.png',tag:m.tag||'zam',renotify:true,data:{u:m.u||'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();let u=new URL('./',self.registration.scope);try{const x=new URL(e.notification.data.u,self.registration.scope);if(x.origin===self.location.origin)u=x}catch(_){}
 e.waitUntil((async()=>{const w=await self.clients.matchAll({type:'window',includeUncontrolled:true});for(const c of w){try{await c.focus();if(u.search)await c.navigate(u.href);return}catch(_){}}await self.clients.openWindow(u.href)})())});
