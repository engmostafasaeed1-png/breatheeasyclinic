/* Breathe Easy — admin service worker. Only for phone alerts (push).
   No caching and no fetch handler: the console always loads fresh from the network. */
'use strict';

self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

/* same-origin links only; anything else opens the console */
function safeUrl(u) {
  try {
    var x = new URL(u || '/admin/', self.location.origin);
    return x.origin === self.location.origin ? x.href : self.location.origin + '/admin/';
  } catch (e) { return self.location.origin + '/admin/'; }
}

self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : '' }; }
  var opts = {
    body: d.body || '',
    icon: '/admin/icon-192.png',
    badge: '/admin/icon-192.png',
    dir: 'auto',
    data: { url: safeUrl(d.url) }
  };
  if (d.tag) { opts.tag = String(d.tag); opts.renotify = true; }
  e.waitUntil(self.registration.showNotification(d.title || 'Breathe Easy Clinic', opts));
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = safeUrl(e.notification.data && e.notification.data.url);
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    var c = null, i;
    for (i = 0; i < list.length; i++) {
      try { if (new URL(list[i].url).pathname.indexOf('/admin/') === 0) { c = list[i]; break; } } catch (x) {}
    }
    if (!c) return self.clients.openWindow(url);
    // the open console (app.js) moves itself to the link; a hash-only change would not reload the page
    return c.focus().then(function (fc) { (fc || c).postMessage({ type: 'be-open', url: url }); })
      .catch(function () { return self.clients.openWindow(url); });
  }));
});
