/* Kuyfi Mapu · service worker: offline play + fresh updates when online. */
const CACHE = 'kuyfi-v7';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  /* only this game's caches: Kewün and the other Mapudungun apps share the address (brogers36.github.io) and keep their own (Dec 15: v1 deleted theirs) */
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('kuyfi-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (req.url.indexOf('version.txt') >= 0) return; // always straight to the network
  if (/\.mp4(\?|$)/.test(req.url)) return; // the credits film streams from the network (range requests), never cached
  const nav = req.mode === 'navigate' || req.url.indexOf('/index.html') >= 0;
  if (nav) {
    /* Dec 19 (Brandon: "my app can't run without a connection… with low internet it doesn't load fast or doesn't load at all"):
       the game is one 47 MB page, and it used to be fetched from the network first on every launch, falling back to the saved
       copy only once the network gave up: on a weak connection that meant a long wait, or nothing. Now the saved copy opens at
       once, with or without a connection. A new build is downloaded in the background only when the page asks for it
       (it reads version.txt), and the page switches to it once the whole file is saved, so a cut download never breaks the game. */
    e.respondWith(caches.match('./').then(r => r || caches.match('index.html')).then(r => r || fetch(req).then(f => {
      if (f && f.ok) { const copy = f.clone(); caches.open(CACHE).then(c => { c.put('./', copy.clone()); c.put('index.html', copy); }); }
      return f;
    })));
  } else {
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(f => {
      const copy = f.clone();
      caches.open(CACHE).then(c => c.put(req, copy));
      return f;
    })));
  }
});

/* the page found a newer build in version.txt: download it whole, save it, then tell the page it can switch */
self.addEventListener('message', e => {
  const d = e.data || {};
  if (d.t !== 'kyupd') return;
  const src = e.source;
  e.waitUntil(fetch('index.html', { cache: 'no-store' }).then(r => {
    if (!r.ok) throw 0;
    return r.blob().then(b => {   // read to the end first: a dropped connection fails here, before the saved copy is touched
      const h = { 'Content-Type': 'text/html; charset=utf-8' };
      return caches.open(CACHE).then(c => Promise.all([c.put('./', new Response(b, { headers: h })), c.put('index.html', new Response(b, { headers: h }))]));
    });
  }).then(() => { if (src) src.postMessage({ t: 'kyupd-ok', v: d.v }); }).catch(() => { if (src) src.postMessage({ t: 'kyupd-fail', v: d.v }); }));
});
