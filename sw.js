self.addEventListener('fetch',function(e){var u=e.request.url;
if(e.request.method!='GET'||!(u.startsWith(self.registration.scope)||u.startsWith('https://www.gstatic.com/firebasejs/')))return;
e.respondWith(caches.open('ds2').then(function(c){return fetch(e.request).then(function(r){c.put(e.request,r.clone());return r}).catch(function(){return c.match(e.request)})}))});
