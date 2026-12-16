/* Breathe Easy — admin console as a phone app: service worker, "Install app", phone alerts (push).
   Adds a "Phone alerts" card to the Account tab. Loaded after admin.js (needs window.BE_ADMIN). */
(function () {
  'use strict';
  var A = window.BE_ADMIN;
  var $ = function (q, el) { return (el || document).querySelector(q); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var T = {
    en: {
      h: 'Phone alerts', p: 'Get an alert on this phone or computer when a patient books, moves or cancels a visit. Doctors get alerts for their own visits; owners and admins get all of them. Alerts show the time and the patient\'s first name only.',
      on: 'Turn on alerts', off: 'Turn off', test: 'Send test alert', install: 'Install app',
      st_on: 'Alerts are on for this device.', st_off: 'Alerts are off for this device.',
      ios: 'On iPhone, add the app to your Home Screen first: tap Share, then “Add to Home Screen”. Then open the app from the Home Screen and turn alerts on here.',
      nosupport: 'This browser can\'t show alerts. Use Chrome on Android or a computer, or Safari on iPhone (iOS 16.4 or newer) after adding the app to the Home Screen.',
      denied: 'Alerts are blocked for this site. Allow notifications for this app in your phone or browser settings, then try again.',
      install_p: 'Install the console as an app on this device for one-tap access.',
      working: 'Please wait…', turned_on: 'Alerts turned on', turned_off: 'Alerts turned off',
      test_sent: 'Test alert sent to %d device(s).', test_none: 'No device has alerts on yet.', err: 'Something went wrong: '
    },
    ar: {
      h: 'تنبيهات الهاتف', p: 'استلم تنبيهًا على هذا الهاتف أو الكمبيوتر عندما يحجز مريض موعدًا أو يغيّره أو يلغيه. يستلم كل طبيب تنبيهات مواعيده فقط، ويستلم المالك والمسؤول كل التنبيهات. يظهر في التنبيه الموعد والاسم الأول للمريض فقط.',
      on: 'تشغيل التنبيهات', off: 'إيقاف', test: 'إرسال تنبيه تجريبي', install: 'تثبيت التطبيق',
      st_on: 'التنبيهات مفعّلة على هذا الجهاز.', st_off: 'التنبيهات متوقفة على هذا الجهاز.',
      ios: 'على الآيفون أضف التطبيق إلى الشاشة الرئيسية أولًا: اضغط زر المشاركة ثم «إضافة إلى الشاشة الرئيسية». بعدها افتح التطبيق من الشاشة الرئيسية وفعّل التنبيهات من هنا.',
      nosupport: 'هذا المتصفح لا يدعم التنبيهات. استخدم Chrome على أندرويد أو الكمبيوتر، أو Safari على الآيفون (iOS 16.4 أو أحدث) بعد إضافة التطبيق إلى الشاشة الرئيسية.',
      denied: 'التنبيهات محظورة لهذا الموقع. اسمح بالإشعارات لهذا التطبيق من إعدادات الهاتف أو المتصفح ثم حاول مرة أخرى.',
      install_p: 'ثبّت لوحة التحكم كتطبيق على هذا الجهاز لتفتحها بضغطة واحدة.',
      working: 'لحظة من فضلك…', turned_on: 'تم تشغيل التنبيهات', turned_off: 'تم إيقاف التنبيهات',
      test_sent: 'تم إرسال تنبيه تجريبي إلى %d جهاز.', test_none: 'لا يوجد جهاز مفعّل عليه التنبيهات بعد.', err: 'حدث خطأ: '
    }
  };
  var t = function (k) { var l = document.documentElement.lang === 'ar' ? 'ar' : 'en'; return T[l][k] || T.en[k]; };

  /* ---------- service worker (no caching; push only) ---------- */
  var hasSW = 'serviceWorker' in navigator;
  if (hasSW) navigator.serviceWorker.register('/admin/sw.js', { scope: '/admin/' }).catch(function (e) { console.warn('sw', e && e.message); });

  /* ---------- links: shortcuts (#today, #schedule), alert taps (#visit=123) ---------- */
  function clickTab(name) { var b = $('.tabs button[data-tab=' + name + ']'); if (b && !$('#app').hidden) { b.click(); return true; } return false; }
  function followHash() {
    var h = location.hash;
    if (/^#(today|schedule)$/.test(h)) {
      if (clickTab(h.slice(1))) { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }
    } else if (/^#visit=\d+$/.test(h)) location.reload();   // schedule.js opens #visit=N on load
  }
  document.addEventListener('be:role', function () { if (/^#(today|schedule)$/.test(location.hash)) followHash(); });
  window.addEventListener('hashchange', followHash);
  if (hasSW) navigator.serviceWorker.addEventListener('message', function (e) {
    var d = e.data || {};
    if (d.type !== 'be-open' || !d.url) return;
    try {
      var u = new URL(d.url, location.origin);
      if (u.origin !== location.origin) return;
      if (u.pathname === location.pathname && u.hash) { if (u.hash === location.hash) followHash(); else location.hash = u.hash; }
      else location.href = u.href;
    } catch (x) {}
  });

  /* ---------- install ---------- */
  var ua = navigator.userAgent || '';
  var isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var standalone = function () { return navigator.standalone === true || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches); };
  var installEvt = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); installEvt = e; render(); });
  window.addEventListener('appinstalled', function () { installEvt = null; render(); });

  if (!A || !A.sb) return;

  /* ---------- push function ---------- */
  function api(body) {
    return A.sb.auth.getSession().then(function (r) {
      var at = r.data && r.data.session && r.data.session.access_token;
      return fetch(A.url + '/functions/v1/push', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: A.key, Authorization: 'Bearer ' + (at || A.key) }, body: JSON.stringify(body) });
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || j.error) throw new Error(j.error || ('HTTP ' + r.status)); return j; });
    });
  }
  var keyP = null;
  function vapidKey() { if (!keyP) keyP = api({ action: 'key' }).then(function (j) { return j.publicKey; }).catch(function (e) { keyP = null; throw e; }); return keyP; }
  function b64ToBytes(s) {
    s = s.replace(/-/g, '+').replace(/_/g, '/'); s += '==='.slice((s.length + 3) % 4);
    var raw = atob(s), out = new Uint8Array(raw.length);
    for (var i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
    return out;
  }
  function askPermission() {
    return new Promise(function (res) {
      var p = Notification.requestPermission(function (x) { res(x); });   // old Safari: callback only
      if (p && p.then) p.then(res);
    });
  }
  var canPush = function () { return hasSW && 'PushManager' in window && 'Notification' in window; };
  function reg() { return navigator.serviceWorker.ready; }
  function currentSub() { return canPush() ? reg().then(function (r) { return r.pushManager.getSubscription(); }) : Promise.resolve(null); }
  function device() { return (isIOS ? 'iPhone/iPad' : /Android/.test(ua) ? 'Android' : 'Computer') + ' · ' + ua.slice(0, 160); }

  function turnOn() {
    var perm = askPermission();          // must start inside the tap (iPhone)
    var key = vapidKey();
    return perm.then(function (p) {
      if (p !== 'granted') throw new Error(p === 'denied' ? t('denied') : t('st_off'));
      return Promise.all([key, reg()]);
    }).then(function (x) {
      var k = b64ToBytes(x[0]), pm = x[1].pushManager;
      var sub = function () { return pm.subscribe({ userVisibleOnly: true, applicationServerKey: k }); };
      return sub().catch(function () {   // an old subscription with another key: replace it
        return pm.getSubscription().then(function (old) { return old ? old.unsubscribe().then(sub) : sub(); });
      });
    }).then(function (s) { return api({ action: 'subscribe', sub: s.toJSON(), ua: device() }); });
  }
  function turnOff() {
    return currentSub().then(function (s) {
      if (!s) return null;
      return api({ action: 'unsubscribe', endpoint: s.endpoint }).catch(function () {}).then(function () { return s.unsubscribe(); });
    });
  }

  /* ---------- the card ---------- */
  var card = null, subbed = false, busy = false, synced = false;
  function ensureCard() {
    if (card) return card;
    var panel = $('#tab-account'); if (!panel) return null;
    card = document.createElement('div'); card.className = 'card'; card.id = 'pushCard';
    panel.insertBefore(card, $('#pwForm', panel) || null);
    card.addEventListener('click', onClick);
    return card;
  }
  function render() {
    var c = ensureCard(); if (!c) return;
    var html = '<h2>' + esc(t('h')) + '</h2><p class="muted small">' + esc(t('p')) + '</p>', acts = '', status = '';
    if (isIOS && !standalone()) status = t('ios');
    else if (!canPush()) status = t('nosupport');
    else if (Notification.permission === 'denied') status = t('denied');
    else if (subbed) {
      status = t('st_on');
      acts = '<button class="btn" type="button" data-push="test">' + esc(t('test')) + '</button><button class="btn ghost" type="button" data-push="off">' + esc(t('off')) + '</button>';
    } else {
      status = t('st_off');
      acts = '<button class="btn" type="button" data-push="on">' + esc(t('on')) + '</button>';
    }
    html += '<p class="small"><b>' + esc(status) + '</b></p>';
    if (installEvt && !standalone() && !isIOS) {
      html += '<p class="muted small">' + esc(t('install_p')) + '</p>';
      acts += '<button class="btn ghost" type="button" data-push="install">' + esc(t('install')) + '</button>';
    }
    if (acts) html += '<div class="actions">' + acts + '<span class="form-msg" id="pushMsg" role="status"></span></div>';
    c.innerHTML = html;
    if (busy) Array.prototype.forEach.call(c.querySelectorAll('button'), function (b) { b.disabled = true; });
  }
  function msg(text, bad) { var el = $('#pushMsg'); if (el) { el.className = 'form-msg' + (bad ? ' err' : ''); el.textContent = text || ''; } else if (bad) A.toast(text, true); }
  function run(p, okText) {
    busy = true; render(); msg(t('working'));
    return p.then(function (j) { busy = false; return refresh().then(function () { if (okText) A.toast(typeof okText === 'function' ? okText(j) : okText); }); },
      function (e) { busy = false; return refresh().then(function () { msg(t('err') + ((e && e.message) || e), true); }); });
  }
  function onClick(e) {
    var b = e.target.closest ? e.target.closest('[data-push]') : null;
    if (!b || busy) return;
    var what = b.getAttribute('data-push');
    if (what === 'on') run(turnOn(), t('turned_on'));
    else if (what === 'off') run(turnOff(), t('turned_off'));
    else if (what === 'test') run(api({ action: 'test' }), function (j) { return j && j.sent ? t('test_sent').replace('%d', j.sent) : t('test_none'); });
    else if (what === 'install' && installEvt) {
      var ev = installEvt; installEvt = null;
      ev.prompt(); (ev.userChoice || Promise.resolve()).then(render, render);
    }
  }
  function refresh() {
    return currentSub().then(function (s) {
      subbed = !!s && canPush() && Notification.permission === 'granted';
      // once per page load, re-send this device's subscription (it may belong to another sign-in, or the server dropped it)
      if (subbed && !synced) { synced = true; api({ action: 'subscribe', sub: s.toJSON(), ua: device() }).catch(function () {}); }
      render();
    }, function () { subbed = false; render(); });
  }

  document.addEventListener('be:role', function () { refresh(); if (canPush() && !(isIOS && !standalone())) vapidKey().catch(function () {}); });
  var langNow = document.documentElement.lang;
  new MutationObserver(function () {
    if (document.documentElement.lang === langNow) return;
    langNow = document.documentElement.lang; render();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
