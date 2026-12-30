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
    help: 'مشكلة في الدخول؟ واتساب', loading: 'جارٍ فتح المكالمة…',
    ck_h: 'اختبر الكاميرا والميكروفون', ck_p: 'يجب أن ينجح هذا الاختبار قبل دخول المكالمة. اسمح للمتصفح باستخدام الكاميرا والميكروفون عندما يطلب ذلك.',
    ck_cam: 'الكاميرا', ck_mic: 'الميكروفون', ck_wait_cam: 'جارٍ تشغيل الكاميرا…', ck_cam_ok: 'تعمل — يمكنك رؤية نفسك', ck_cam_dark: 'الصورة سوداء. افتح غطاء الكاميرا أو أشعل الإضاءة.',
    ck_say: 'قل أي كلمة، مثل اسمك…', ck_mic_ok: 'يعمل — نسمعك', ck_spk: 'شغّل صوت اختبار', ck_spk_p: 'تأكد أنك تسمع الصوت من السماعة.',
    ck_go: 'الاختبار ناجح — متابعة', ck_need: 'يجب أن تعمل الكاميرا والميكروفون للمتابعة.', ck_retry: 'حاول مرة أخرى',
    ck_denied: 'الكاميرا أو الميكروفون محظور. اضغط على أيقونة القفل أو الكاميرا بجانب عنوان الموقع واختر «السماح»، ثم اضغط «حاول مرة أخرى».',
    ck_none: 'لم نجد كاميرا أو ميكروفون. وصّل جهازًا أو استخدم هاتفًا به كاميرا، ثم حاول مرة أخرى.',
    ck_busy: 'الكاميرا مستخدمة في برنامج آخر (مثل Zoom أو Teams أو واتساب). أغلقه ثم حاول مرة أخرى.',
    ck_old: 'هذا المتصفح لا يدعم مكالمات الفيديو. استخدم Chrome أو Safari الحديث.',
    ck_passed: 'تم اختبار الكاميرا والميكروفون ✓'
  } : {
    title: 'Video call', with: 'with %d', wael: 'Dr. Wael Abdel Fattah', hedya: 'Dr. Hedya Said Mohammed',
    early: 'The call opens %t. Keep this page open and it will start by itself.', over: 'The time for this call has ended.', cancelled: 'This visit was cancelled.',
    not_confirmed: 'This visit is not confirmed yet. Please contact the clinic.', bad: 'This link is not valid.', err: 'We couldn\'t open the call. Refresh the page or call the clinic.',
    signin: 'Sign in to the admin page first, then open the call from the Schedule.', admin: 'Open the admin page',
    tips: 'Use Chrome or Safari, allow the camera and microphone, and sit somewhere quiet.',
    ext: 'Open the call', ext_p: 'The call opens in a new window.', leave: 'Leave the call', left: 'You left the call. You can join again.', rejoin: 'Join again',
    emerg: 'In an emergency (severe breathlessness or chest pain) call the ambulance on 123. Video calls are not for emergencies.',
    help: 'Trouble joining? WhatsApp', loading: 'Opening the call…',
    ck_h: 'Test your camera and microphone', ck_p: 'This test must pass before you can join the call. Allow the camera and microphone when your browser asks.',
    ck_cam: 'Camera', ck_mic: 'Microphone', ck_wait_cam: 'Starting the camera…', ck_cam_ok: 'Working — you can see yourself', ck_cam_dark: 'The picture is black. Open the camera cover or turn on a light.',
    ck_say: 'Say something, like your name…', ck_mic_ok: 'Working — we can hear you', ck_spk: 'Play a test sound', ck_spk_p: 'Check that you hear it from your speaker.',
    ck_go: 'Test passed — continue', ck_need: 'Your camera and microphone must both work to continue.', ck_retry: 'Try again',
    ck_denied: 'The camera or microphone is blocked. Click the lock or camera icon next to the website address, choose Allow, then press Try again.',
    ck_none: 'We couldn\'t find a camera or microphone. Connect one, or use a phone with a camera, then try again.',
    ck_busy: 'Another app is using the camera (for example Zoom, Teams or WhatsApp). Close it, then try again.',
    ck_old: 'This browser can\'t do video calls. Please use an up-to-date Chrome or Safari.',
    ck_passed: 'Camera and microphone tested ✓'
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
        if (r.state !== 'early' && r.state !== 'open') return note(r, T[r.state] || T.err);
        if (!DEV) return check(r, function () { ready(r); });
        ready(r);
      })
      .catch(function () { note(null, T.err); });
  }
  var pollT = null;
  function ready(r) {
    if (r.state === 'early') {
      var wait = Date.parse(r.opens_at) - Date.now();
      note(r, T.early.replace('%t', whenT(r.opens_at)), '<p class="c-ok">' + esc(T.ck_passed) + '</p>');
      /* check again every 20 seconds: the call opens as soon as the doctor starts it, or at the visit time */
      clearTimeout(pollT);
      pollT = setTimeout(load, Math.min(Math.max(wait, 0) + 1500, 20000));
      return;
    }
    start(r);
  }

  /* ---------- camera + microphone check (must pass before joining) ---------- */
  var DEV = null;  /* { cam, mic } device ids, set once the check passes */
  function check(r, passed) {
    card(head(r) + '<h2 class="c-h2">' + esc(T.ck_h) + '</h2><p class="c-small">' + esc(T.ck_p) + '</p>' +
      '<div class="ck"><video id="ckVid" autoplay muted playsinline></video>' +
      '<div class="ck-rows">' +
      '<div class="ck-row" id="ckCamRow"><span class="ck-ico" aria-hidden="true"></span><div><b>' + esc(T.ck_cam) + '</b><span id="ckCamTxt">' + esc(T.ck_wait_cam) + '</span>' +
        '<select id="ckCamSel" aria-label="' + esc(T.ck_cam) + '" hidden></select></div></div>' +
      '<div class="ck-row" id="ckMicRow"><span class="ck-ico" aria-hidden="true"></span><div><b>' + esc(T.ck_mic) + '</b><span id="ckMicTxt">' + esc(T.ck_say) + '</span>' +
        '<span class="ck-meter"><i id="ckLvl"></i></span><select id="ckMicSel" aria-label="' + esc(T.ck_mic) + '" hidden></select></div></div>' +
      '<div class="ck-row ck-spk"><button type="button" class="c-btn ghost sm" id="ckSpk">' + esc(T.ck_spk) + '</button><span class="c-small">' + esc(T.ck_spk_p) + '</span></div>' +
      '</div></div><p class="c-msg c-bad" id="ckErr" role="alert" hidden></p>' +
      '<p><button type="button" class="c-btn" id="ckGo" disabled>' + esc(T.ck_go) + '</button></p><p class="c-small" id="ckNeed">' + esc(T.ck_need) + '</p>' +
      '<p class="c-small c-emerg">' + esc(T.emerg) + '</p>');
    var $ = function (x) { return document.getElementById(x); };
    var vid = $('ckVid'), go = $('ckGo'), stream = null, actx = null, timer = null, camOk = false, micOk = false, heard = 0, darkFor = 0;
    var cv = document.createElement('canvas'); cv.width = 32; cv.height = 24; var g = cv.getContext('2d', { willReadFrequently: true });

    function stop() {
      clearInterval(timer); timer = null;
      if (stream) stream.getTracks().forEach(function (t) { t.stop(); }); stream = null;
      if (actx) { try { actx.close(); } catch (e) {} } actx = null;
    }
    function mark(row, ok) { $(row).classList.toggle('ok', ok); }
    function update() { go.disabled = !(camOk && micOk); $('ckNeed').hidden = camOk && micOk; }
    function fail(e) {
      stop(); var n = e && e.name;
      var msg = n === 'NotAllowedError' || n === 'SecurityError' ? T.ck_denied : n === 'NotFoundError' || n === 'OverconstrainedError' ? T.ck_none : n === 'NotReadableError' || n === 'AbortError' ? T.ck_busy : T.ck_old;
      var b = $('ckErr'); b.hidden = false; b.innerHTML = esc(msg) + '<br><button type="button" class="c-btn sm" id="ckRetry">' + esc(T.ck_retry) + '</button>';
      $('ckRetry').onclick = function () { b.hidden = true; run(); };
    }
    function fill(sel, kind, cur) {
      return navigator.mediaDevices.enumerateDevices().then(function (list) {
        var ds = list.filter(function (d) { return d.kind === kind; });
        sel.innerHTML = ds.map(function (d, i) { return '<option value="' + esc(d.deviceId) + '"' + (d.deviceId === cur ? ' selected' : '') + '>' + esc(d.label || (kind === 'videoinput' ? T.ck_cam : T.ck_mic) + ' ' + (i + 1)) + '</option>'; }).join('');
        sel.hidden = ds.length < 2;
      });
    }
    function run(camId, micId) {
      stop(); camOk = micOk = false; heard = 0; darkFor = 0; mark('ckCamRow', false); mark('ckMicRow', false); update();
      $('ckCamTxt').textContent = T.ck_wait_cam; $('ckMicTxt').textContent = T.ck_say;
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return fail({ name: 'old' });
      navigator.mediaDevices.getUserMedia({
        video: camId ? { deviceId: { exact: camId } } : { facingMode: 'user' },
        audio: micId ? { deviceId: { exact: micId } } : true
      }).then(function (st) {
        stream = st; vid.srcObject = st; var p = vid.play(); if (p && p.catch) p.catch(function () {});
        var vt = st.getVideoTracks()[0], at = st.getAudioTracks()[0];
        fill($('ckCamSel'), 'videoinput', vt && vt.getSettings().deviceId);
        fill($('ckMicSel'), 'audioinput', at && at.getSettings().deviceId);
        var AC = window.AudioContext || window.webkitAudioContext, an = null, buf = null;
        if (AC && at) { actx = new AC(); an = actx.createAnalyser(); an.fftSize = 1024; actx.createMediaStreamSource(st).connect(an); buf = new Uint8Array(an.fftSize); if (actx.resume) actx.resume(); }
        timer = setInterval(function () {
          /* camera: live frames that are not black */
          if (!camOk && vid.videoWidth > 0 && vid.readyState >= 2) {
            g.drawImage(vid, 0, 0, 32, 24); var d = g.getImageData(0, 0, 32, 24).data, sum = 0;
            for (var i = 0; i < d.length; i += 4) sum += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
            if (sum / (d.length / 4) > 14) { camOk = true; mark('ckCamRow', true); $('ckCamTxt').textContent = T.ck_cam_ok; update(); }
            else if ((darkFor += 150) > 2500) $('ckCamTxt').textContent = T.ck_cam_dark;
          }
          /* microphone: a voice-level sound for a short while */
          if (an) {
            an.getByteTimeDomainData(buf); var sq = 0;
            for (var j = 0; j < buf.length; j++) { var v = (buf[j] - 128) / 128; sq += v * v; }
            var rms = Math.sqrt(sq / buf.length); $('ckLvl').style.width = Math.min(100, Math.round(rms * 400)) + '%';
            if (!micOk && rms > 0.035 && (heard += 150) >= 450) { micOk = true; mark('ckMicRow', true); $('ckMicTxt').textContent = T.ck_mic_ok; update(); }
          }
        }, 150);
      }).catch(fail);
    }
    $('ckCamSel').onchange = function () { run(this.value, $('ckMicSel').value); };
    $('ckMicSel').onchange = function () { run($('ckCamSel').value, this.value); };
    $('ckSpk').onclick = function () {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      var c = new AC(), o = c.createOscillator(), v = c.createGain(); o.frequency.value = 660; v.gain.value = 0.15;
      o.connect(v); v.connect(c.destination); o.start(); setTimeout(function () { o.stop(); c.close(); }, 700);
    };
    go.onclick = function () {
      if (!(camOk && micOk)) return;
      DEV = { cam: $('ckCamSel').value, mic: $('ckMicSel').value }; stop(); passed();
    };
    run();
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
        var stopTools = null;
        call.on('left-meeting', function () { if (stopTools) stopTools(); call.destroy(); ended(r); });
        return call.join({ url: r.url, token: r.token }).then(function () {
          if (DEV && (DEV.cam || DEV.mic)) call.setInputDevicesAsync({ videoDeviceId: DEV.cam || undefined, audioDeviceId: DEV.mic || undefined });
          /* whiteboard, recording, add a person */
          return script('/call/tools.js?v=3').then(function () { stopTools = window.BECallTools(call, r, AR, DEV, id); }, function () {});
        });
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
        if (DEV && DEV.cam) api.setVideoInputDevice('', DEV.cam);
        if (DEV && DEV.mic) api.setAudioInputDevice('', DEV.mic);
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
