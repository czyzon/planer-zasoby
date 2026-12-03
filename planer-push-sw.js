self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener('push', function (e) {
  var d = {};
  try { d = (e.data.json() || {}).data || {}; } catch (x) {}
  var opcje = { body: String(d.tresc || ''), icon: 'planer-ikona-192.png' };
  if (d.id) opcje.tag = String(d.rodzaj || '') + '|' + String(d.id);
  e.waitUntil(self.registration.showNotification(String(d.tytul || 'Planner'), opcje));
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.openWindow(new URL('iphone.html', self.registration.scope).href));
});
