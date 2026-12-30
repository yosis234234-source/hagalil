// הגליל – service worker מינימלי: מאפשר התקנה כאפליקציה (ובהמשך התראות).
// לא שומר עותקים של האתר, כדי שהאירועים תמיד יהיו מעודכנים.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><body dir="rtl" style="font-family:sans-serif;background:#3F2C20;color:#fff;display:grid;place-items:center;height:100vh;margin:0;text-align:center"><div><h1>אין חיבור לאינטרנט</h1><p>הגליל צריך חיבור כדי להציג את האירועים המעודכנים.</p></div>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
