const CACHE = 'studymark-libs-v1';
const LIBS = [
 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js',
 'https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js',
 'https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.8.0/mammoth.browser.min.js'
];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    for (const url of LIBS) {
      try {
        const response = await fetch(url, {mode:'cors', cache:'reload'});
        if (response.ok) await cache.put(url, response.clone());
      } catch (e) {
        // If a CDN is temporarily unavailable, keep installing; online use can retry.
      }
    }
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('studymark-') && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const url = event.request.url;
  if (LIBS.includes(url)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(url);
      if (cached) return cached;
      try {
        const fresh = await fetch(event.request);
        if (fresh.ok) await cache.put(url, fresh.clone());
        return fresh;
      } catch (e) {
        return new Response('Thư viện chưa được tải về. Hãy kết nối Internet và tải lại StudyMark.', {status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
      }
    })());
  }
});
