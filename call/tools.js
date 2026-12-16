/* Breathe Easy Clinic — tools inside a Daily video call (/call/).
   - Add a person: the doctor sends the visit link to one more person (max 3 in a call).
   - Whiteboard: one board shared by everyone in the call (pen, highlighter, eraser,
     colours, undo, clear, add an image such as an X-ray, save as a picture).
   - Record (doctor only): the patient must agree first; the video (call + board)
     is saved to the doctor's computer. A small sound-only copy is kept so the doctor can
     ask for an AI report afterwards (uploaded only if the doctor presses "Make the report").
   Everything travels over Daily's own data channel (sendAppMessage). */
(function () {
  'use strict';
  window.BECallTools = function (call, r, AR, DEV, visitId) {
    var T = AR ? {
      add: 'إضافة شخص', wb: 'السبورة', rec: 'تسجيل', rec_stop: 'إيقاف التسجيل', rec_badge: 'تسجيل',
      inv_h: 'إضافة شخص إلى المكالمة', inv_p: 'يمكن أن يكون في المكالمة حتى %n أشخاص. أرسل هذا الرابط لأحد أفراد العائلة ليدخل معكم:',
      inv_msg: 'رابط مكالمة الفيديو مع عيادة تنفّس بسهولة:', copy: 'نسخ الرابط', copied: 'تم النسخ ✓', wa: 'إرسال عبر واتساب',
      inv_doc: 'يمكن لطبيب آخر أو موظف الدخول من «الجدول» في لوحة الإدارة.', close: 'إغلاق',
      pen: 'قلم', hl: 'تحديد', er: 'ممحاة', thin: 'رفيع', thick: 'عريض', undo: 'تراجع', clear: 'مسح', img: 'صورة', save: 'حفظ', wb_close: 'إغلاق السبورة',
      clear_q: 'مسح السبورة عند الجميع؟', black: 'أسود', red: 'أحمر', blue: 'أزرق', green: 'أخضر',
      rec_none: 'التسجيل يحتاج وجود المريض في المكالمة.', rec_wait: 'في انتظار موافقة المريض على التسجيل…', cancel: 'إلغاء',
      rec_no: 'المريض لم يوافق، لذلك لن يتم تسجيل الزيارة.', rec_noans: 'لم يرد المريض. لم يبدأ التسجيل.',
      rec_ok: 'وافق المريض. اضغط «ابدأ التسجيل»، ثم اختر «علامة التبويب هذه» وفعّل «مشاركة صوت علامة التبويب».', rec_go: 'ابدأ التسجيل',
      rec_fail: 'لم يبدأ التسجيل. اختر علامة التبويب هذه في النافذة وحاول مرة أخرى.',
      rec_noaudio: 'صوت المكالمة لا يُسجَّل (صوتك فقط). أوقف التسجيل وابدأه مرة أخرى مع تفعيل «مشاركة صوت علامة التبويب».',
      rec_saved: 'تم حفظ التسجيل في مجلد التنزيلات على جهازك.', rec_on: 'يتم تسجيل هذه الزيارة.',
      rec_ask: 'يرغب %d في تسجيل هذه الزيارة (الصوت والصورة والسبورة) لملفك الطبي. يحتفظ الطبيب بالتسجيل بشكل خاص ولا يُنشر. قد تحوّل أداة ذكاء اصطناعي آمنة صوت الزيارة إلى ملاحظات مكتوبة للطبيب فقط.',
      ai_q: 'هل تريد تقريرًا بالذكاء الاصطناعي لهذه الزيارة؟ يُرسل صوت الزيارة بأمان، ويُحفظ التقرير في صفحة الزيارة ويصل إلى بريدك. يقرأ التقرير أيضًا الأشعة والتحاليل المرفوعة للزيارة.', ai_notes: 'ملاحظاتك (اختياري)', ai_go: 'اعمل التقرير', ai_skip: 'ليس الآن',
      ai_up: 'جارٍ رفع صوت الزيارة… %p', ai_wait: 'بدأ إعداد التقرير. سيصل إلى بريدك ويظهر في صفحة الزيارة خلال دقائق.', ai_fail: 'تعذر بدء التقرير: %e', ai_save: 'احفظ ملف الصوت',
      yes: 'أوافق', no: 'لا أوافق', leave_q: 'التسجيل ما زال يعمل. إذا خرجت سيتوقف.',
      wael: 'د. وائل', hedya: 'د. هدية', doc: 'الطبيب',
      left: 'متبقي %m د', over_t: 'انتهى وقت الزيارة', left5: 'متبقي ٥ دقائق على نهاية وقت الزيارة.'
    } : {
      add: 'Add a person', wb: 'Whiteboard', rec: 'Record', rec_stop: 'Stop recording', rec_badge: 'REC',
      inv_h: 'Add a person to the call', inv_p: 'Up to %n people can be in this call. Send this link to a family member so they can join you:',
      inv_msg: 'Video call link for Breathe Easy Clinic:', copy: 'Copy link', copied: 'Copied ✓', wa: 'Send by WhatsApp',
      inv_doc: 'Another doctor or staff member can join from the Schedule in the admin page.', close: 'Close',
      pen: 'Pen', hl: 'Highlight', er: 'Eraser', thin: 'Thin', thick: 'Thick', undo: 'Undo', clear: 'Clear', img: 'Image', save: 'Save', wb_close: 'Close the board',
      clear_q: 'Clear the board for everyone?', black: 'Black', red: 'Red', blue: 'Blue', green: 'Green',
      rec_none: 'Recording needs the patient in the call.', rec_wait: 'Waiting for the patient to agree to the recording…', cancel: 'Cancel',
      rec_no: 'The patient did not agree, so the visit will not be recorded.', rec_noans: 'The patient did not answer. Recording did not start.',
      rec_ok: 'The patient agreed. Press Start recording, then choose "This tab" and turn on "Also share tab audio".', rec_go: 'Start recording',
      rec_fail: 'Recording did not start. Choose this tab in the window and try again.',
      rec_noaudio: 'The call sound is not being recorded (only your voice). Stop and start again, and turn on "Also share tab audio".',
      rec_saved: 'The recording was saved to the Downloads folder on this computer.', rec_on: 'This visit is being recorded.',
      rec_ask: '%d would like to record this visit (sound, video and whiteboard) for your medical file. The doctor keeps the recording privately; it is not shared. A secure AI tool may turn the conversation into written notes for the doctor only.',
      ai_q: 'Make an AI report of this visit? The visit sound is sent securely; the report is saved on the visit and emailed to you. It also reads the X-rays and tests sent for this visit.', ai_notes: 'Your notes (optional)', ai_go: 'Make the report', ai_skip: 'Not now',
      ai_up: 'Sending the visit sound… %p', ai_wait: 'The report has started. It will be emailed to you and shown on the visit in a few minutes.', ai_fail: 'The report could not start: %e', ai_save: 'Save the sound file',
      yes: 'I agree', no: 'Don\'t record', leave_q: 'The recording is still running. It will stop if you leave.',
      wael: 'Dr. Wael', hedya: 'Dr. Hedya', doc: 'The doctor',
      left: '%m min left', over_t: 'Visit time is over', left5: '5 minutes left in this visit.'
    };
    var host = !!r.host, $ = function (x) { return document.getElementById(x); };
    var bar = $('cTools'), split = $('cSplit'), box = $('cWb'), stage = $('cStage');
    var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    var timers = [];
    var num = function (n) { return Number(n).toLocaleString(AR ? 'ar-EG' : 'en-GB'); };
    var me = function () { try { return call.participants().local.session_id; } catch (e) { return 'me'; } };
    var people = function () { try { return call.participants(); } catch (e) { return {}; } };

    /* ---------- messages: queued so bursts (images, whole boards) don't flood Daily ---------- */
    var Q = [], qt = null;
    function send(data, to) { Q.push([data, to || '*']); if (!qt) qt = setInterval(pump, 45); }
    function pump() {
      var m = Q.shift();
      if (!m) { clearInterval(qt); qt = null; return; }
      try { call.sendAppMessage(m[0], m[1]); } catch (e) {}
    }

    /* ---------- toolbar, pop-ups, notices ---------- */
    var canRec = host && navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia && window.MediaRecorder;
    bar.innerHTML =
      (host && r.share ? '<button type="button" class="c-tb" id="tInv">' + esc(T.add) + '</button>' : '') +
      '<button type="button" class="c-tb" id="tWb" aria-pressed="false">' + esc(T.wb) + '</button>' +
      (canRec ? '<button type="button" class="c-tb c-tb-rec" id="tRec">' + esc(T.rec) + '</button>' : '') +
      '<span class="c-recdot" id="tDot" hidden>' + esc(T.rec_badge) + '</span>';
    /* time left in the visit */
    bar.insertAdjacentHTML('afterbegin', '<span class="c-left" id="tLeft"></span>');
    var endAt = Date.parse(r.ends_at), warned = false;
    function tick() {
      var el = $('tLeft'); if (!el) return;
      var m = Math.ceil((endAt - Date.now()) / 60000);
      el.textContent = m > 0 ? T.left.replace('%m', num(m)) : T.over_t; el.classList.toggle('late', m <= 5);
      if (m <= 5 && m > 0 && !warned) { warned = true; toast(T.left5); }
    }
    timers.push(setInterval(tick, 15000));
    var pop = document.createElement('div'); pop.className = 'c-pop'; pop.hidden = true; pop.setAttribute('role', 'dialog'); stage.appendChild(pop);
    var toastEl = document.createElement('div'); toastEl.className = 'c-toast'; toastEl.hidden = true; toastEl.setAttribute('role', 'status'); stage.appendChild(toastEl);
    var toastT = null;
    function toast(msg, ms) { toastEl.textContent = msg; toastEl.hidden = false; clearTimeout(toastT); toastT = setTimeout(function () { toastEl.hidden = true; }, ms || 7000); }
    function openPop(html) { pop.innerHTML = '<div class="c-pop-in">' + html + '</div>'; pop.hidden = false; }
    function closePop() { pop.hidden = true; pop.innerHTML = ''; }

    /* ---------- Add a person ---------- */
    if ($('tInv')) $('tInv').onclick = function () {
      openPop('<h3>' + esc(T.inv_h) + '</h3><p>' + esc(T.inv_p.replace('%n', num(r.max_people || 3))) + '</p>' +
        '<input class="c-in" id="tLink" readonly value="' + esc(r.share) + '">' +
        '<p class="c-row"><button type="button" class="c-btn sm" id="tCopy">' + esc(T.copy) + '</button>' +
        '<a class="c-btn ghost sm" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(T.inv_msg + ' ' + r.share) + '">' + esc(T.wa) + '</a></p>' +
        '<p class="c-small">' + esc(T.inv_doc) + '</p><p><button type="button" class="c-btn ghost sm" id="tPopX">' + esc(T.close) + '</button></p>');
      $('tPopX').onclick = closePop;
      $('tCopy').onclick = function () {
        var b = this, done = function () { b.textContent = T.copied; };
        if (navigator.clipboard) navigator.clipboard.writeText(r.share).then(done, function () { $('tLink').select(); document.execCommand('copy'); done(); });
        else { $('tLink').select(); document.execCommand('copy'); done(); }
      };
    };

    /* ---------- Whiteboard ---------- */
    var W = 1600, H = 1000, strokes = [], mine = [], skip = {}, bgURL = '', parts = {}, isOpen = false;
    var tool = 'pen', color = '#13243a', thick = false, seq = 0, cur = null, pend = [];
    var COLORS = [['#13243a', T.black], ['#d1342f', T.red], ['#1f6fd1', T.blue], ['#2e8b12', T.green]];
    box.innerHTML =
      '<div class="wb-tools" role="toolbar" aria-label="' + esc(T.wb) + '">' +
        '<span class="wb-grp"><button type="button" data-t="pen" class="on">' + esc(T.pen) + '</button><button type="button" data-t="hl">' + esc(T.hl) + '</button><button type="button" data-t="er">' + esc(T.er) + '</button></span>' +
        '<span class="wb-grp">' + COLORS.map(function (c, i) { return '<button type="button" class="wb-sw' + (i ? '' : ' on') + '" data-c="' + c[0] + '" style="--c:' + c[0] + '" aria-label="' + esc(c[1]) + '" title="' + esc(c[1]) + '"></button>'; }).join('') + '</span>' +
        '<span class="wb-grp"><button type="button" id="wbSize">' + esc(T.thin) + '</button><button type="button" id="wbUndo">' + esc(T.undo) + '</button><button type="button" id="wbClear">' + esc(T.clear) + '</button></span>' +
        '<span class="wb-grp"><button type="button" id="wbImg">' + esc(T.img) + '</button><button type="button" id="wbSave">' + esc(T.save) + '</button></span>' +
        '<button type="button" class="wb-x" id="wbX" aria-label="' + esc(T.wb_close) + '" title="' + esc(T.wb_close) + '">×</button>' +
      '</div>' +
      '<div class="wb-area"><div class="wb-paper"><canvas id="wbBg" width="' + W + '" height="' + H + '"></canvas><canvas id="wbInk" width="' + W + '" height="' + H + '"></canvas></div></div>' +
      '<input type="file" id="wbFile" accept="image/*" hidden>';
    var bgC = $('wbBg'), inkC = $('wbInk'), bg = bgC.getContext('2d'), ink = inkC.getContext('2d');
    function paintBg(img) {
      bg.fillStyle = '#fff'; bg.fillRect(0, 0, W, H);
      if (!img) return;
      var s = Math.min(W / img.width, H / img.height), w = img.width * s, h = img.height * s;
      bg.drawImage(img, (W - w) / 2, (H - h) / 2, w, h);
    }
    paintBg(null);
    function setBg(url) {
      bgURL = url || '';
      if (!url) return paintBg(null);
      var im = new Image(); im.onload = function () { paintBg(im); }; im.src = url;
    }
    function alpha(hex) { var n = parseInt(hex.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',0.35)'; }
    function seg(s, from) {
      var p = s.p; if (!p || p.length < 2) return;
      ink.save(); ink.lineCap = ink.lineJoin = 'round'; ink.lineWidth = s.w;
      ink.globalCompositeOperation = s.t === 'er' ? 'destination-out' : 'source-over';
      ink.strokeStyle = s.t === 'er' ? '#000' : s.t === 'hl' ? alpha(s.c) : s.c;
      var k = Math.max(0, (from || 0) - 2); k -= k % 2;
      ink.beginPath(); ink.moveTo(p[k], p[k + 1]);
      if (p.length === 2) ink.lineTo(p[0] + 0.5, p[1]); else for (var i = k + 2; i < p.length; i += 2) ink.lineTo(p[i], p[i + 1]);
      ink.stroke(); ink.restore();
    }
    function redraw() { ink.clearRect(0, 0, W, H); strokes.forEach(function (s) { seg(s, 0); }); }
    function find(id) { for (var i = strokes.length - 1; i >= 0; i--) if (strokes[i].id === id) return strokes[i]; return null; }
    function width() { return tool === 'er' ? (thick ? 90 : 40) : tool === 'hl' ? (thick ? 44 : 26) : (thick ? 10 : 4); }
    function xy(e) {
      var b = inkC.getBoundingClientRect();
      return [Math.max(0, Math.min(W, Math.round((e.clientX - b.left) / b.width * W))), Math.max(0, Math.min(H, Math.round((e.clientY - b.top) / b.height * H)))];
    }
    function flushPend() { if (cur && pend.length) { send({ wb: 'a', id: cur.id, p: pend }); pend = []; } }
    timers.push(setInterval(flushPend, 90));
    inkC.addEventListener('pointerdown', function (e) {
      e.preventDefault(); try { inkC.setPointerCapture(e.pointerId); } catch (x) {}
      var pt = xy(e);
      cur = { id: me() + ':' + (++seq), t: tool, c: color, w: width(), p: pt.slice() };
      strokes.push(cur); mine.push(cur.id); seg(cur, 0); pend = [];
      send({ wb: 's', id: cur.id, t: cur.t, c: cur.c, w: cur.w, p: pt });
    });
    inkC.addEventListener('pointermove', function (e) {
      if (!cur) return;
      var list = e.getCoalescedEvents ? e.getCoalescedEvents() : [e]; if (!list.length) list = [e];
      list.forEach(function (ev) {
        var pt = xy(ev), p = cur.p;
        if (Math.abs(pt[0] - p[p.length - 2]) + Math.abs(pt[1] - p[p.length - 1]) < 3) return;
        p.push(pt[0], pt[1]); pend.push(pt[0], pt[1]); seg(cur, p.length - 2);
      });
    });
    function up() { if (!cur) return; flushPend(); cur = null; }
    inkC.addEventListener('pointerup', up); inkC.addEventListener('pointercancel', up);

    box.querySelectorAll('[data-t]').forEach(function (b) {
      b.onclick = function () { tool = b.dataset.t; box.querySelectorAll('[data-t]').forEach(function (x) { x.classList.toggle('on', x === b); }); };
    });
    box.querySelectorAll('[data-c]').forEach(function (b) {
      b.onclick = function () {
        color = b.dataset.c; box.querySelectorAll('[data-c]').forEach(function (x) { x.classList.toggle('on', x === b); });
        if (tool === 'er') box.querySelector('[data-t="pen"]').click();
      };
    });
    $('wbSize').onclick = function () { thick = !thick; this.textContent = thick ? T.thick : T.thin; };
    $('wbUndo').onclick = function () {
      while (mine.length) { var id = mine.pop(); if (find(id)) { strokes = strokes.filter(function (s) { return s.id !== id; }); redraw(); send({ wb: 'u', id: id }); return; } }
    };
    $('wbClear').onclick = function () { if (!confirm(T.clear_q)) return; strokes = []; mine = []; setBg(''); redraw(); send({ wb: 'clr' }); };
    $('wbSave').onclick = function () {
      var c = document.createElement('canvas'); c.width = W; c.height = H; var g = c.getContext('2d'); g.drawImage(bgC, 0, 0); g.drawImage(inkC, 0, 0);
      c.toBlob(function (b) { download(b, 'BreatheEasy-whiteboard-' + stamp() + '.png'); }, 'image/png');
    };
    $('wbImg').onclick = function () { $('wbFile').click(); };
    $('wbFile').onchange = function () {
      var f = this.files && this.files[0]; this.value = ''; if (!f) return;
      var fr = new FileReader();
      fr.onload = function () {
        var im = new Image();
        im.onload = function () {
          var s = Math.min(1, W / im.width, H / im.height), c = document.createElement('canvas');
          c.width = Math.round(im.width * s); c.height = Math.round(im.height * s); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
          var q = 0.75, url = c.toDataURL('image/jpeg', q);
          while (url.length > 220000 && q > 0.3) { q -= 0.15; url = c.toDataURL('image/jpeg', q); }
          setBg(url); sendImg(url);
        };
        im.src = fr.result;
      };
      fr.readAsDataURL(f);
    };
    function sendImg(url, to) {
      var k = me() + ':' + Date.now(), n = Math.ceil(url.length / 3000);
      for (var i = 0; i < n; i++) send({ wb: 'img', k: k, n: n, i: i, d: url.slice(i * 3000, (i + 1) * 3000) }, to);
    }
    function sendState(to) {
      send({ wb: 'reset' }, to);
      strokes.forEach(function (s) {
        send({ wb: 'S', id: s.id, t: s.t, c: s.c, w: s.w, p: s.p.slice(0, 600) }, to);
        for (var i = 600; i < s.p.length; i += 600) send({ wb: 'A', id: s.id, p: s.p.slice(i, i + 600) }, to);
      });
      if (bgURL) sendImg(bgURL, to);
      if (isOpen && host) send({ wb: 'open' }, to);
    }
    function show(on, tell) {
      isOpen = on; box.hidden = !on; split.classList.toggle('wb', on);
      $('tWb').setAttribute('aria-pressed', on ? 'true' : 'false'); $('tWb').classList.toggle('on', on);
      if (on && tell && host) send({ wb: 'open' });
    }
    $('tWb').onclick = function () { show(!isOpen, true); };
    $('wbX').onclick = function () { show(false); };

    function onWb(d, from) {
      var s;
      switch (d.wb) {
        case 's': if (!find(d.id)) { s = { id: d.id, t: d.t, c: d.c, w: d.w, p: (d.p || []).slice() }; strokes.push(s); seg(s, 0); } break;
        case 'a': s = find(d.id); if (s && !skip[d.id]) { var at = s.p.length; Array.prototype.push.apply(s.p, d.p || []); seg(s, at); } break;
        case 'S': if (find(d.id)) skip[d.id] = 1; else { s = { id: d.id, t: d.t, c: d.c, w: d.w, p: (d.p || []).slice() }; strokes.push(s); delete skip[d.id]; seg(s, 0); } break;
        case 'A': s = find(d.id); if (s && !skip[d.id]) { Array.prototype.push.apply(s.p, d.p || []); redraw(); } break;
        case 'u': strokes = strokes.filter(function (x) { return x.id !== d.id; }); redraw(); break;
        case 'clr': strokes = []; mine = []; setBg(''); redraw(); break;
        case 'reset': skip = {}; break;
        case 'open': if (!isOpen) show(true); break;
        case 'img':
          var P = parts[d.k] || (parts[d.k] = { n: d.n, got: 0, d: [] });
          if (P.d[d.i] == null) { P.d[d.i] = d.d; P.got++; }
          if (P.got === P.n) { setBg(P.d.join('')); delete parts[d.k]; }
          break;
        case 'req':
          /* the doctor answers; a patient answers only a doctor who rejoined */
          var ps = people(), asker = null;
          Object.keys(ps).forEach(function (k) { if (ps[k].session_id === from) asker = ps[k]; });
          if (host || (asker && asker.owner && (strokes.length || bgURL))) sendState(from);
          break;
      }
    }

    /* ---------- Recording (doctor), with the patient's consent ---------- */
    var rec = null, ask = null, recOn = false;
    function stamp() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2) + '_' + ('0' + d.getHours()).slice(-2) + ('0' + d.getMinutes()).slice(-2); }
    function download(blob, name) {
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
    }
    function dot(on) { recOn = on; $('tDot').hidden = !on; }
    function patients() { var ps = people(), out = []; Object.keys(ps).forEach(function (k) { var p = ps[k]; if (!p.local && !p.owner) out.push(p.session_id); }); return out; }
    if ($('tRec')) $('tRec').onclick = function () {
      if (rec) return stopRec();
      if (ask) return;
      var need = patients();
      if (!need.length) return toast(T.rec_none);
      ask = { need: need, yes: {}, t: setTimeout(function () { if (ask) { ask = null; closePop(); toast(T.rec_noans); } }, 90000) };
      openPop('<p class="c-msg">' + esc(T.rec_wait) + '</p><p><button type="button" class="c-btn ghost sm" id="tAskX">' + esc(T.cancel) + '</button></p>');
      $('tAskX').onclick = function () { clearTimeout(ask && ask.t); ask = null; closePop(); };
      send({ rec: 'ask', by: r.doctor_id });
    };
    function onRec(d, from) {
      if (d.rec === 'ask' && !host) {
        var who = T[d.by] || T.doc;
        openPop('<p class="c-msg">' + esc(T.rec_ask.replace('%d', who)) + '</p><p class="c-row"><button type="button" class="c-btn sm" id="tYes">' + esc(T.yes) + '</button><button type="button" class="c-btn ghost sm" id="tNo">' + esc(T.no) + '</button></p>');
        $('tYes').onclick = function () { closePop(); send({ rec: 'yes' }, from); };
        $('tNo').onclick = function () { closePop(); send({ rec: 'no' }, from); };
      } else if ((d.rec === 'yes' || d.rec === 'no') && host && ask) {
        if (d.rec === 'no') { clearTimeout(ask.t); ask = null; openPop('<p class="c-msg">' + esc(T.rec_no) + '</p><p><button type="button" class="c-btn ghost sm" id="tPopX">' + esc(T.close) + '</button></p>'); $('tPopX').onclick = closePop; return; }
        ask.yes[from] = 1;
        if (ask.need.every(function (id) { return ask.yes[id]; })) {
          clearTimeout(ask.t); ask = null;
          openPop('<p class="c-msg">' + esc(T.rec_ok) + '</p><p class="c-row"><button type="button" class="c-btn sm" id="tGo">' + esc(T.rec_go) + '</button><button type="button" class="c-btn ghost sm" id="tPopX">' + esc(T.cancel) + '</button></p>');
          $('tPopX').onclick = closePop;
          $('tGo').onclick = function () { closePop(); startRec(); };  /* a click is needed to open the screen picker */
        }
      } else if (d.rec === 'on' && !host) { dot(true); toast(T.rec_on); }
      else if (d.rec === 'off' && !host) dot(false);
    }
    function startRec() {
      var disp = null, mic = null, ac = null;
      navigator.mediaDevices.getDisplayMedia({
        video: { displaySurface: 'browser', frameRate: 24 }, audio: { suppressLocalAudioPlayback: false },
        preferCurrentTab: true, selfBrowserSurface: 'include', surfaceSwitching: 'exclude', systemAudio: 'include'
      }).then(function (s) {
        disp = s;
        return navigator.mediaDevices.getUserMedia({ audio: DEV && DEV.mic ? { deviceId: { exact: DEV.mic } } : true }).catch(function () { return null; });
      }).then(function (m) {
        mic = m;
        var AC = window.AudioContext || window.webkitAudioContext; ac = new AC(); var dest = ac.createMediaStreamDestination();
        var tabAudio = disp.getAudioTracks();
        if (tabAudio.length) ac.createMediaStreamSource(new MediaStream(tabAudio)).connect(dest);
        if (mic) ac.createMediaStreamSource(mic).connect(dest);
        var out = new MediaStream(disp.getVideoTracks().concat(dest.stream.getAudioTracks()));
        var types = ['video/mp4;codecs=avc1,opus', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
        var mime = types.filter(function (t) { return MediaRecorder.isTypeSupported(t); })[0] || '';
        var mr = new MediaRecorder(out, mime ? { mimeType: mime, videoBitsPerSecond: 1500000 } : {}), chunks = [];
        var am = null, achunks = [];
        try {
          var at = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm'].filter(function (t) { return MediaRecorder.isTypeSupported(t); })[0];
          if (at && visitId) {
            am = new MediaRecorder(dest.stream, { mimeType: at, audioBitsPerSecond: 32000 });
            am.ondataavailable = function (e) { if (e.data && e.data.size) achunks.push(e.data); };
            am.onstop = function () { if (achunks.length) aiOffer(new Blob(achunks, { type: am.mimeType || at })); };
          }
        } catch (e) { am = null; }
        mr.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
        mr.onstop = function () {
          var type = mr.mimeType || mime || 'video/webm', ext = /mp4/.test(type) ? 'mp4' : 'webm';
          download(new Blob(chunks, { type: type }), 'BreatheEasy-visit' + (visitId ? '-' + visitId : '') + '-' + stamp() + '.' + ext);
          toast(T.rec_saved, 9000);
        };
        rec = { mr: mr, am: am, stop: function () {
          [disp, mic].forEach(function (st) { if (st) st.getTracks().forEach(function (t) { t.stop(); }); });
          try { ac.close(); } catch (e) {}
        } };
        disp.getVideoTracks()[0].addEventListener('ended', function () { stopRec(); });
        mr.start(1000); if (am) am.start(5000);
        dot(true); $('tRec').textContent = T.rec_stop; $('tRec').classList.add('on');
        send({ rec: 'on' });
        if (!tabAudio.length) toast(T.rec_noaudio, 15000);
      }).catch(function () {
        [disp, mic].forEach(function (st) { if (st) st.getTracks().forEach(function (t) { t.stop(); }); });
        toast(T.rec_fail);
      });
    }
    function stopRec() {
      if (!rec) return;
      var x = rec; rec = null;
      try { if (x.mr.state !== 'inactive') x.mr.stop(); } catch (e) {}
      try { if (x.am && x.am.state !== 'inactive') x.am.stop(); } catch (e) {}
      x.stop();
      dot(false); if ($('tRec')) { $('tRec').textContent = T.rec; $('tRec').classList.remove('on'); }
      send({ rec: 'off' });
    }

    /* ---------- AI report from the recording (doctor) ---------- */
    function staffAuth() {
      var C = window.BE_SUPA || {};
      if (!window.supabase) return Promise.resolve('');
      var sb = window.supabase.createClient(C.url, C.key, { auth: { persistSession: true, autoRefreshToken: false, detectSessionInUrl: false } });
      return sb.auth.getSession().then(function (s) { return s && s.data && s.data.session ? s.data.session.access_token : ''; });
    }
    function vai(body, at) {
      var C = window.BE_SUPA || {};
      return fetch(C.url + '/functions/v1/visit-ai', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: C.key, Authorization: 'Bearer ' + at }, body: JSON.stringify(body) })
        .then(function (res) { return res.json().catch(function () { return {}; }).then(function (j) { if (!res.ok) throw new Error(j.error || ('error ' + res.status)); return j; }); });
    }
    function putFile(url, blob, onp) {  /* XHR so the doctor sees the upload progress */
      return new Promise(function (ok, no) {
        var x = new XMLHttpRequest(); x.open('PUT', url); x.setRequestHeader('Content-Type', blob.type); x.setRequestHeader('apikey', (window.BE_SUPA || {}).key || '');
        x.upload.onprogress = function (e) { if (e.lengthComputable) onp(Math.round(e.loaded * 100 / e.total) + '%'); };
        x.onload = function () { x.status < 300 ? ok() : no(new Error('upload ' + x.status)); };
        x.onerror = function () { no(new Error('upload')); };
        x.send(blob);
      });
    }
    function aiOffer(blob) {
      if (!document.body.contains(pop) || stage.hidden) { pop.classList.add('fix'); document.body.appendChild(pop); }  /* the doctor already left the call */
      var ext = /mp4/.test(blob.type) ? 'm4a' : 'webm', name = 'visit-' + visitId + '-sound-' + stamp() + '.' + ext;
      openPop('<p class="c-msg">' + esc(T.ai_q) + '</p><label class="c-small" for="tAiN">' + esc(T.ai_notes) + '</label><textarea id="tAiN" class="c-in" rows="3" maxlength="4000" style="width:100%;margin:4px 0 10px"></textarea>' +
        '<p class="c-row"><button type="button" class="c-btn sm" id="tAiGo">' + esc(T.ai_go) + '</button><button type="button" class="c-btn ghost sm" id="tAiNo">' + esc(T.ai_skip) + '</button></p><p class="c-small" id="tAiMsg"></p>');
      $('tAiNo').onclick = closePop;
      $('tAiGo').onclick = function () {
        var btn = this, msg = $('tAiMsg'), notes = $('tAiN').value, at = '';
        btn.disabled = true; $('tAiNo').disabled = true; msg.textContent = T.ai_up.replace('%p', '');
        staffAuth().then(function (a) {
          at = a; if (!at) throw new Error('signin');
          return vai({ action: 'upload_url', id: visitId, name: name, mime: blob.type, size: blob.size, kind: 'audio' }, at);
        }).then(function (u) {
          return putFile(u.url, blob, function (p) { msg.textContent = T.ai_up.replace('%p', p); }).then(function () {
            return vai({ action: 'uploaded', id: visitId, path: u.path, name: u.name, mime: u.mime, kind: 'audio' }, at);
          });
        }).then(function (f) {
          return vai({ action: 'report', id: visitId, audio: f.file.id, notes: notes }, at);
        }).then(function () {
          openPop('<p class="c-msg">' + esc(T.ai_wait) + '</p><p><button type="button" class="c-btn ghost sm" id="tPopX">' + esc(T.close) + '</button></p>'); $('tPopX').onclick = closePop;
        }).catch(function (e) {
          msg.textContent = T.ai_fail.replace('%e', e.message);
          btn.textContent = T.ai_save; btn.disabled = false; $('tAiNo').disabled = false;
          btn.onclick = function () { download(blob, name); };
        });
      };
    }
    function beforeUnload(e) { if (rec) { e.preventDefault(); e.returnValue = T.leave_q; return T.leave_q; } }
    window.addEventListener('beforeunload', beforeUnload);

    /* ---------- wiring ---------- */
    call.on('app-message', function (ev) {
      var d = ev && ev.data; if (!d || typeof d !== 'object') return;
      if (d.wb) onWb(d, ev.fromId); else if (d.rec) onRec(d, ev.fromId);
    });
    call.on('participant-joined', function (ev) {
      if (!host || !ev || !ev.participant) return;
      var id = ev.participant.session_id;
      setTimeout(function () { if (recOn) send({ rec: 'on' }, id); }, 3000);
    });
    var ended = false;
    function done() {
      if (ended) return; ended = true;
      stopRec(); timers.forEach(clearInterval); clearInterval(qt); qt = null; Q = [];
      window.removeEventListener('beforeunload', beforeUnload);
      bar.innerHTML = ''; box.innerHTML = ''; box.hidden = true; split.classList.remove('wb'); pop.remove(); toastEl.remove();
    }
    call.on('left-meeting', done);
    /* catch up with a board that is already in use (we joined late or reloaded) */
    tick();
    setTimeout(function () { if (!ended) send({ wb: 'req' }); }, 1500);
    return done;
  };
})();
