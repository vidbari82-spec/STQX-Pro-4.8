/* STQX PRO service worker — v2 (নতুন লোগো/আপডেট যেন আটকে না থাকে) */
var CACHE="stqx-cache-v2";
self.addEventListener("install",function(e){self.skipWaiting()});
self.addEventListener("activate",function(e){
 e.waitUntil(caches.keys().then(function(ks){
  return Promise.all(ks.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}))
 }).then(function(){return self.clients.claim()}))
});
/* নেটওয়ার্ক-ফার্স্ট: অনলাইনে সবসময় নতুন ফাইল, অফলাইনে সংরক্ষিত কপি। শুধু নিজের সাইটের ফাইল ক্যাশ হয় (মার্কেট ডেটা API নয়) */
self.addEventListener("fetch",function(e){
 var r=e.request;
 if(r.method!=="GET")return;
 var u=new URL(r.url);
 if(u.origin!==location.origin)return;
 e.respondWith(
  fetch(r,{cache:"no-cache"}).then(function(res){
   if(res&&res.ok){var c=res.clone();caches.open(CACHE).then(function(ch){ch.put(r,c)})}
   return res
  }).catch(function(){return caches.match(r).then(function(m){return m||caches.match("./index.html")||caches.match("./")})})
 )
});
