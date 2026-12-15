/* Breathe Easy Clinic — video call page (/call/ and /ar/call/).
   Patients open /call/?t=TOKEN (from their email, WhatsApp or booking page).
   Staff open /call/?id=VISIT_ID from the admin Schedule (uses their admin sign-in).
   The call runs inside this page with Daily or Jitsi (8x8); the server picks which. */
(function () {
  'use strict';
  var AR = document.documentElement.lang === 'ar';
  var CFG = window.BE_SUPA || {};
  var FN = CFG.url + '/functions/v1/video-room';
  var T = AR ? {
    title: 'مكالمة الفيديو', with: 'مع %d', wael: 'د. وائل عبد الفتاح', hedya: 'د. هدية سعيد محمد',
    early: 'المكالمة تفتح %t. اترك هذه الصفحة مفتوحة وستبدأ تلقائيًا.', over: 'انتهى وقت هذه المكالمة.', cancelled: 'تم إلغاء هذا الموعد.',
    not_confirmed: 'هذا الموعد لم يتأكد بعد. تواصل مع العيادة.', bad: 'هذا الرابط غير صحيح.', err: 'تعذّر فتح المكالمة. حدّث الصفحة أو اتصل بالعيادة.',
    signin: 'سجّل الدخول إلى لوحة الإدارة أولًا، ثم افتح المكالمة من الجدول.', admin: 'افتح لوحة الإدارة',
    tips: 'استخدم Chrome أو Safari، واسمح بالكاميرا والميكروفون، واجلس في مكان هادئ.',
    ext: 'افتح المكالمة', ext_p: 'تفتح المكالمة في نافذة جديدة.', leave: 'خروج من المكالمة', left: 'خرجت من المكالمة. يمكنك الدخول مرة أخرى.', rejoin: 'ادخل مرة أخرى',
    emerg: 'في الحالات الطارئة (ضيق تنفّس شديد أو ألم بالصدر) اتصل بالإسعاف ١٢٣. مكالمات الفيديو ليست للحالات الطارئة.',
    help: 'مشكلة في الدخول؟ واتساب', loading: 'جارٍ فتح المكالمة…'
  } : {
    title: 'Video call', with: 'with %d', wael: 'Dr. Wael Abdel Fattah', hedya: 'Dr. Hedya Said Mohammed',
    early: 'The call opens %t. Keep this page open and it will start by itself.', over: 'The time for this call has ended.', cancelled: 'This visit was cancelled.',
    not_confirmed: 'This visit is not confirmed yet. Please contact the clinic.', bad: 'This link is not valid.', err: 'We couldn\'t open the call. Refresh the page or call the clinic.',
    signin: 'Sign in to the admin page first, then open the call from the Schedule.', admin: 'Open the admin page',
    tips: 'Use Chrome or Safari, allow the camera and microphone, and sit somewhere quiet.',
    ext: 'Open the call', ext_p: 'The call opens in a new window.', leave: 'Leave the call', left: 'You left the call. You can join again.', rejoin: 'Join again',
    emerg: 'In an emergency (severe breathlessness or chest pain) call the ambulance on 123. Video calls are not for emergencies.',
    help: 'Trouble joining? WhatsApp', loading: 'Opening the call…'
  };
  var app = document.getElementById('cApp'), stage = document.getElementById('cStage');
  var q = new URLSearchParams(location.search), token = q.get('t') || '', id = q.get('id') || '';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var fmt = function (iso, o) { return new Date(iso).toLocaleString(AR ? 'ar-EG' : 'en-GB', Object.assign({ timeZone: 'Africa/Cairo' }, o)); };
  var whenT = function (iso) { return fmt(iso, { weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit', hour12: true }); };

  function card(html) { stage.hidden = true; document.body.classList.remove('c-live'); app.hidden = false; app.innerHTML = html; }
  function head(r) {
    return '<h1>' + esc(T.title) + '</h1>' + (r && r.doctor_id ? '<p class="c-sub">' + esc(T.with.replace('%d', T[r.doctor_id] || '')) + ' · ' + esc(whenT(r.starts_at)) + '</p>' : '');
  }
  function note(r, text, extra) { card(head(r) + '<p class="c-msg">' + esc(text) + '</p>' + (extra || '') + '<p class="c-small">' + esc(T.tips) + '</p><p class="c-small c-emerg">' + esc(T.emerg) + '</p>'); }

  function staffToken() {
    try {
      var ref = (CFG.url || '').replace(/^https:\/\//, '').split('.')[0];
      var s = JSON.parse(localStorage.getItem('sb-' + ref + '-auth-token') || 'null');
      return s && s.access_token ? s.access_token : '';
    } catch (e) { return ''; }
  }

  function load() {
    if (!token && !id) { note(null, T.bad); return; }
    var h = { 'Content-Type': 'application/json', apikey: CFG.key, Authorization: 'Bearer ' + CFG.key };
    if (id) {
      if (!staffToken()) return signin();
      /* let supabase-js refresh the admin sign-in if it has gone stale */
      return script('/admin/vendor/supabase.js?v=2.119.2').then(function () {
        var sb = window.supabase.createClient(CFG.url, CFG.key, { auth: { persistSession: true, autoRefreshToken: false, detectSessionInUrl: false } });
        return sb.auth.getSession();
      }).then(function (s) {
        var at = s && s.data && s.data.session ? s.data.session.access_token : '';
        if (!at) return signin();
        h.Authorization = 'Bearer ' + at; ask(h);
      }).catch(function () { note(null, T.err); });
    }
    ask(h);
  }
  function ask(h) {
    fetch(FN, { method: 'POST', headers: h, body: JSON.stringify(token ? { token: token } : { id: id }) })
      .then(function (res) { return res.json().then(function (j) { return { ok: res.ok, status: res.status, j: j }; }); })
      .then(function (x) {
        var r = x.j || {};
        if (x.status === 401) return signin();
        if (!x.ok) return note(null, r.error || T.err);
        if (r.state === 'early') {
          var wait = Date.parse(r.opens_at) - Date.now();
          note(r, T.early.replace('%t', whenT(r.opens_at)));
          if (wait < 13 * 3600000) setTimeout(load, Math.max(wait, 0) + 1500);
          return;
        }
        if (r.state !== 'open') return note(r, T[r.state] || T.err);
        start(r);
      })
      .catch(function () { note(null, T.err); });
  }
  function signin() {
    note(null, T.signin, '<p><a class="c-btn" href="/admin/">' + esc(T.admin) + '</a></p>');
  }

  function script(src) {
    return new Promise(function (ok, bad) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = bad; document.head.appendChild(s); });
  }
  function live(r) {
    app.hidden = true; stage.hidden = false; document.body.classList.add('c-live');
    document.getElementById('cWho').textContent = T.with.replace('%d', T[r.doctor_id] || '') + ' · ' + fmt(r.starts_at, { hour: 'numeric', minute: '2-digit', hour12: true });
    stage.querySelector('.c-frame').innerHTML = '';
    return stage.querySelector('.c-frame');
  }
  function ended(r) { note(r, T.left, '<p><button class="c-btn" type="button" id="cAgain">' + esc(T.rejoin) + '</button></p>'); document.getElementById('cAgain').onclick = load; }

  function start(r) {
    if (r.provider === 'daily') {
      return script('https://unpkg.com/@daily-co/daily-js').then(function () {
        var el = live(r);
        var call = window.DailyIframe.createFrame(el, { showLeaveButton: true, showFullscreenButton: true, lang: AR ? 'ar' : 'en', iframeStyle: { width: '100%', height: '100%', border: '0' } });
        call.on('left-meeting', function () { call.destroy(); ended(r); });
        return call.join({ url: r.url, token: r.token });
      }).catch(function () { note(r, T.err); });
    }
    if (r.provider === 'jaas') {
      return script('https://8x8.vc/' + r.app + '/external_api.js').then(function () {
        var el = live(r);
        var api = new window.JitsiMeetExternalAPI(r.domain, {
          roomName: r.room, jwt: r.jwt, parentNode: el, width: '100%', height: '100%', lang: AR ? 'ar' : 'en',
          configOverwrite: { prejoinConfig: { enabled: true }, disableDeepLinking: true },
          userInfo: { displayName: r.host ? '' : r.first_name }
        });
        api.addListener('readyToClose', function () { api.dispose(); ended(r); });
      }).catch(function () { note(r, T.err); });
    }
    /* no video service set up yet: the free public server, in a new window */
    note(r, T.ext_p, '<p><a class="c-btn" href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(T.ext) + '</a></p>');
  }

  document.getElementById('cLeaveTxt').textContent = T.help;
  var lang = document.getElementById('cLang'); if (lang) lang.href = lang.getAttribute('href') + location.search;
  app.innerHTML = '<p class="c-msg">' + esc(T.loading) + '</p>';
  load();
})();
