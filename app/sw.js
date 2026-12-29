/* KSSPL app service worker: keeps the screens on the phone; Firebase shows notifications. Data is never cached here. */
const V = 'ksspl-live-d429c12a84s';
const SHELL = ['./', 'index.html', 'mula.js?v=d97bccdc49', 'app.js?v=b44f945be7', 'cuaca.js?v=5cb7054c71', 'laju.js?v=d429c12a84', 'manifest.webmanifest', 'icon-192.png?v=j1', 'apple-touch-icon.png?v=j1'];
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js', 'https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({"apiKey": "AIzaSyD9CNwVdqkGWPeLyossiB8s4mtaX02Y58o", "authDomain": "ksspl-app-667fc.firebaseapp.com", "projectId": "ksspl-app-667fc", "storageBucket": "ksspl-app-667fc.firebasestorage.app", "messagingSenderId": "395508441106", "appId": "1:395508441106:web:b21a27dc2b4926b60fb8cb"});
firebase.messaging();
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.indexOf('ksspl-') === 0 && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.indexOf(self.registration.scope.replace(location.origin, '')) !== 0) return;
  e.respondWith(caches.open(V).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: u.pathname.endsWith('/') || u.pathname.endsWith('index.html') });
    const net = fetch(e.request.mode === 'navigate' ? new Request(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }) : e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit || Response.error());
    return hit || net;
  }));
});
