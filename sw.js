/* STQX PRO service worker v3 — কোনো ফাইল ক্যাশ করে না; পুরনো ক্যাশ মুছে দেয় */
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){
 e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))
});
self.addEventListener("fetch",function(){});
