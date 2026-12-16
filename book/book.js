/* Breathe Easy — online booking (Phase 1: in-clinic visits, paid at the clinic).
   All rules live in the database (booking_* functions); this page only shows and asks. */
(function () {
  'use strict';
  var cfg = window.BE_SUPA || {}, DEF = window.BE_DEFAULTS || {};
  var AR = document.documentElement.lang === 'ar';
  var TZ = 'Africa/Cairo', LOC = AR ? 'ar-EG' : 'en-GB';
  var app = document.getElementById('bkApp');
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var T = AR ? {
    f_h: 'أرسل الأشعة والتحاليل', f_p: 'أرسل صورًا أو ملفات PDF لأشعة الصدر أو الأشعة المقطعية أو التحاليل أو التقارير القديمة، ليراها الطبيب قبل الزيارة أو بعدها. لا يفتحها إلا فريق العيادة.',
    f_ai: 'قد تستخدم العيادة أداة ذكاء اصطناعي آمنة لمساعدة الطبيب في قراءة هذه الملفات. القرار دائمًا للطبيب.',
    f_kind: 'نوع الملف', f_xray: 'أشعة (عادية أو مقطعية)', f_lab: 'تحليل', f_report: 'تقرير طبي', f_other: 'أخرى',
    f_add: 'اختر الملفات', f_cam: 'التقط صورة', f_up: 'جارٍ الإرسال…', f_ok: 'تم الإرسال إلى العيادة.', f_err: 'تعذر إرسال هذا الملف.', f_list: 'الملفات التي أرسلتها', f_del: 'حذف', f_del_q: 'حذف هذا الملف؟', f_none: 'لم ترسل أي ملفات بعد.',
    h1: 'احجز موعدًا', lead: 'اختر الطبيب، ثم زيارة في العيادة أو مكالمة فيديو، والموعد المناسب.',
    m_clinic: 'في العيادة', m_clinic_d: 'THE CLINICS، التجمع الخامس', m_video: 'مكالمة فيديو', m_video_d: 'من البيت عبر الموبايل أو الكمبيوتر', no_video: 'مكالمات الفيديو غير متاحة مع هذا الطبيب حاليًا.', vhrs: 'فيديو: ',
    where_video: 'مكالمة فيديو (الرابط في صفحة حجزك)', pay_video: 'لا يوجد دفع عبر الإنترنت حاليًا. ستتواصل معك العيادة بخصوص الرسوم وطريقة الدفع.',
    join: 'ادخل مكالمة الفيديو', join_soon: 'تفتح المكالمة على موقعنا قبل موعدك بـ %m دقيقة. احفظ هذا الرابط أو أضفه إلى التقويم.', join_tips: 'استخدم Chrome أو Safari، واسمح بالكاميرا والميكروفون، واجلس في مكان هادئ.', join_wait: 'إذا ظهرت رسالة بانتظار المضيف، سيُدخلك الطبيب خلال لحظات.', join_over: 'انتهى وقت هذه المكالمة.',
    done_p_video: 'سيظهر زر الدخول إلى المكالمة في هذه الصفحة قبل موعدك بـ %m دقيقة. احفظ الرابط بالأسفل.',
    s1: 'اختر الطبيب', s2: 'نوع الزيارة', s3: 'اختر اليوم والوقت', s4: 'بياناتك',
    first: 'كشف جديد', first_d: 'زيارة أولى أو مشكلة جديدة', fu: 'متابعة', fu_d: 'لمراجعة نتيجة أو علاج سابق', min: 'دقيقة',
    no_days: 'لا توجد مواعيد متاحة خلال الأيام القادمة. اتصل بنا أو راسلنا على واتساب.',
    pick_day: 'اختر يومًا لعرض المواعيد', free: 'متاح', cairo: 'كل المواعيد بتوقيت القاهرة',
    name: 'الاسم بالكامل', phone: 'رقم الموبايل', email: 'البريد الإلكتروني (اختياري، لإرسال التأكيد والتذكير)', note: 'سبب الزيارة باختصار (اختياري)',
    bad_name: 'اكتب اسمك (حرفان على الأقل).', bad_phone: 'اكتب رقم موبايل مصري صحيحًا، مثل 01012345678.', bad_email: 'البريد الإلكتروني غير صحيح.',
    sum: 'ملخص الحجز', doc: 'الطبيب', visit: 'الزيارة', when: 'الموعد', where: 'المكان', where_v: 'THE CLINICS، عيادة ٣١١، التجمع الخامس',
    pay: 'الدفع', pay_v: 'في العيادة يوم الزيارة', choose: 'اختر موعدًا أولًا', confirm: 'تأكيد الحجز', sending: 'جارٍ الحجز…',
    consent: 'في الحالات الطارئة (ضيق تنفس شديد أو ألم بالصدر) اتصل بالإسعاف ١٢٣. مكالمات الفيديو ليست للحالات الطارئة.',
    privacy: 'نستخدم بياناتك فقط لإدارة موعدك وتذكيرك به.',
    done_h: 'تم تأكيد حجزك', done_p: 'نراك في العيادة. احفظ الرابط بالأسفل لمراجعة موعدك أو تغييره أو إلغائه.',
    link: 'رابط حجزك الخاص', copy: 'نسخ', copied: 'تم النسخ', cal: 'إضافة إلى التقويم', wa: 'تواصل معنا على واتساب', another: 'حجز موعد آخر',
    mail_note: 'أرسلنا التأكيد إلى بريدك، وسنذكّرك قبل الموعد بيوم وقبله بساعة.',
    m_h: 'حجزك', st_confirmed: 'مؤكد', st_cancelled: 'ملغى', st_done: 'تمت الزيارة', st_no_show: 'لم يحضر', st_held: 'في انتظار الدفع', pay_go: 'المتابعة إلى الدفع', pay_now: 'ادفع الآن', pay_online: 'أونلاين الآن', egp: 'ج.م', pay_h: 'أكمل الدفع لتأكيد موعدك', pay_p: 'نحجز لك هذا الموعد لمدة قصيرة. ادفع بالبطاقة أو المحفظة عبر صفحة Paymob الآمنة.', pay_left: 'الوقت المتبقي', pay_wait: 'جارٍ التحقق من الدفع…', pay_slow: 'لم يصلنا تأكيد الدفع بعد. إذا خُصم المبلغ فسيتم تأكيد موعدك خلال دقائق، أو اتصل بالعيادة.', pay_off: 'الدفع عبر الإنترنت غير متاح الآن. اتصل بالعيادة لإتمام الحجز.', pay_exp: 'انتهت مهلة الدفع وأصبح الموعد متاحًا لغيرك. يمكنك الحجز من جديد.', email_need: 'البريد الإلكتروني مطلوب للدفع عبر الإنترنت.', paid: 'تم الدفع',
    cancel: 'إلغاء الموعد', cancel_q: 'هل تريد إلغاء هذا الموعد؟', cancelled: 'تم إلغاء موعدك.', move: 'تغيير الموعد', move_h: 'اختر موعدًا جديدًا', moved: 'تم تغيير موعدك.', keep: 'رجوع',
    cant: 'لتغيير أو إلغاء هذا الموعد الآن، اتصل بالعيادة.', moved_once: 'يمكن تغيير الموعد مرة واحدة عبر الإنترنت.',
    not_found: 'لم نجد هذا الحجز', not_found_p: 'الرابط غير مكتمل. استخدم الرابط من رسالة التأكيد أو اتصل بنا.',
    closed_h: 'الحجز عبر الإنترنت يبدأ قريبًا', closed_p: 'إلى ذلك الحين، احجز بالاتصال بنا أو على واتساب.',
    err: 'حدث خطأ. حاول مرة أخرى أو اتصل بنا.', call: 'اتصل بنا', home: 'الصفحة الرئيسية', taken: 'هذا الموعد لم يعد متاحًا. اختر موعدًا آخر.',
    wael: 'د. وائل عبد الفتاح', wael_r: 'أستاذ مساعد واستشاري الأمراض الصدرية · مناظير الشعب الهوائية',
    hedya: 'د. هدية سعيد محمد', hedya_r: 'أستاذ مساعد الأمراض الصدرية – جامعة عين شمس',
    days: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'], and: ' و'
  } : {
    f_h: 'Send your X-rays and test results', f_p: 'Send photos or PDFs of your chest X-ray, CT scan, lab tests or old reports, so the doctor can see them before or after your visit. Only the clinic team can open them.',
    f_ai: 'The clinic may use a secure AI tool to help the doctor read these files. The doctor makes every decision.',
    f_kind: 'Type of file', f_xray: 'X-ray or CT scan', f_lab: 'Lab test', f_report: 'Medical report', f_other: 'Other',
    f_add: 'Choose files', f_cam: 'Take a photo', f_up: 'Sending…', f_ok: 'Sent to the clinic.', f_err: 'This file could not be sent.', f_list: 'Files you sent', f_del: 'Remove', f_del_q: 'Remove this file?', f_none: 'You have not sent any files yet.',
    h1: 'Book a visit', lead: 'Choose your doctor, a clinic visit or a video call, and a time that suits you.',
    m_clinic: 'At the clinic', m_clinic_d: 'THE CLINICS, Fifth Settlement', m_video: 'Video call', m_video_d: 'From home, on your phone or computer', no_video: 'Video calls are not available with this doctor yet.', vhrs: 'Video: ',
    where_video: 'Video call (link on your booking page)', pay_video: 'No online payment yet. The clinic will contact you about the fee and how to pay.',
    join: 'Join the video call', join_soon: 'The call opens on our website %m minutes before your visit. Keep this link or add it to your calendar.', join_tips: 'Use Chrome or Safari, allow the camera and microphone, and sit somewhere quiet.', join_wait: 'If you see "waiting for the host", the doctor will let you in shortly.', join_over: 'This call has ended.',
    done_p_video: 'The button to join the call appears on this page %m minutes before your visit. Keep the link below.',
    s1: 'Choose your doctor', s2: 'Type of visit', s3: 'Pick a day and time', s4: 'Your details',
    first: 'New consultation', first_d: 'First visit or a new problem', fu: 'Follow-up', fu_d: 'To review results or treatment', min: 'min',
    no_days: 'No times are free in the coming days. Please call or WhatsApp us.',
    pick_day: 'Pick a day to see the times', free: 'free', cairo: 'All times are Cairo time',
    name: 'Full name', phone: 'Mobile number', email: 'Email (optional, for your confirmation and reminders)', note: 'Reason for the visit, briefly (optional)',
    bad_name: 'Please enter your name (at least 2 letters).', bad_phone: 'Please enter a valid Egyptian mobile number, like 01012345678.', bad_email: 'This email address doesn’t look right.',
    sum: 'Your booking', doc: 'Doctor', visit: 'Visit', when: 'When', where: 'Where', where_v: 'THE CLINICS, Clinic 311, Fifth Settlement',
    pay: 'Payment', pay_v: 'At the clinic on the day', choose: 'Pick a time first', confirm: 'Confirm booking', sending: 'Booking…',
    consent: 'In an emergency (severe breathlessness or chest pain) call an ambulance on 123. Video calls are not for emergencies.',
    privacy: 'We use your details only to manage and remind you of your visit.',
    done_h: 'You’re booked', done_p: 'See you at the clinic. Keep the link below to check, move or cancel your visit.',
    link: 'Your private booking link', copy: 'Copy', copied: 'Copied', cal: 'Add to calendar', wa: 'WhatsApp us', another: 'Book another visit',
    mail_note: 'We’ve emailed your confirmation, and we’ll remind you a day and an hour before.',
    m_h: 'Your booking', st_confirmed: 'Confirmed', st_cancelled: 'Cancelled', st_done: 'Visit done', st_no_show: 'Missed', st_held: 'Waiting for payment', pay_go: 'Continue to payment', pay_now: 'Pay now', pay_online: 'online now', egp: 'EGP', pay_h: 'Complete payment to confirm your visit', pay_p: 'We hold this time for you for a short while. Pay by card or mobile wallet on Paymob\'s secure page.', pay_left: 'Time left', pay_wait: 'Checking your payment…', pay_slow: 'We have not received the payment confirmation yet. If you were charged, your visit will be confirmed within minutes, or call the clinic.', pay_off: 'Online payment is not available right now. Please call the clinic to complete your booking.', pay_exp: 'The payment time ran out and the time is free for others again. You can book again.', email_need: 'Email is needed to pay online.', paid: 'Paid',
    cancel: 'Cancel visit', cancel_q: 'Cancel this visit?', cancelled: 'Your visit is cancelled.', move: 'Change time', move_h: 'Pick a new time', moved: 'Your visit has moved.', keep: 'Back',
    cant: 'To change or cancel this visit now, please call the clinic.', moved_once: 'A visit can be moved online once.',
    not_found: 'We couldn’t find this booking', not_found_p: 'The link is incomplete. Use the link from your confirmation, or call us.',
    closed_h: 'Online booking opens soon', closed_p: 'Until then, book by calling us or on WhatsApp.',
    err: 'Something went wrong. Please try again or call us.', call: 'Call us', home: 'Home page', taken: 'This time is no longer free. Please pick another.',
    wael: 'Dr. Wael Abdel Fattah', wael_r: 'Assistant Professor and Consultant in Pulmonology · Bronchoscopy',
    hedya: 'Dr. Hedya Said Mohammed', hedya_r: 'Assistant Professor of Pulmonology, Ain Shams University',
    days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], and: ' and '
  };
  var LONGDAYS = AR ? T.days : ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var PHONE = (DEF.phones && DEF.phones[0]) || '01507518952', WA = '2' + (DEF.whatsapp || '01128514549');
  var HOME = AR ? '../' : '../';
  var isV = function (t) { return /^video_/.test(t || ''); };
  var tName = function (t) { return /followup$/.test(t || '') ? T.fu : T.first; };
  function vidHours(sched, id) {
    var v = (sched && Array.isArray(sched.video)) ? sched.video : [], groups = {};
    [6, 0, 1, 2, 3, 4, 5].forEach(function (d) { v.forEach(function (x) { if (x.id === id && +x.dow === d) { var k = x.from + '-' + x.to; (groups[k] = groups[k] || []).push(T.days[d]); } }); });
    return Object.keys(groups).map(function (k) { var p = k.split('-'); return groups[k].join(T.and) + (AR ? ' من ' + hm(p[0]) + ' إلى ' + hm(p[1]) : ' ' + hm(p[0]) + '–' + hm(p[1])); }).join(' · ');
  }

  /* ---------- server ---------- */
  var base = (cfg.url || '').replace(/\/$/, '');
  function rpc(fn, args) {
    return fetch(base + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: cfg.key }, body: JSON.stringify(args || {}) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) { var e = new Error((j && j.message) || 'error'); e.server = true; throw e; } return j; }); });
  }
  function settings() {
    return fetch(base + '/rest/v1/settings?select=key,value&key=in.(booking,schedule,payments)', { headers: { apikey: cfg.key } })
      .then(function (r) { return r.json(); })
      .then(function (rows) { var o = {}; (rows || []).forEach(function (x) { o[x.key] = x.value; }); return o; });
  }
  function sendEmail(token, kind) {
    try { fetch(base + '/functions/v1/booking-email', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: cfg.key }, body: JSON.stringify({ token: token, kind: kind || 'confirm' }) }).catch(function () {}); } catch (e) {}
  }

  /* ---------- dates (always Cairo time) ---------- */
  var fDay = new Intl.DateTimeFormat('en-CA', { timeZone: TZ });
  var fTime = new Intl.DateTimeFormat(LOC, { timeZone: TZ, hour: 'numeric', minute: '2-digit', hour12: true });
  var fLong = new Intl.DateTimeFormat(LOC, { timeZone: TZ, weekday: 'long', day: 'numeric', month: 'long' });
  var fUtc = new Intl.DateTimeFormat(LOC, { timeZone: 'UTC', hour: 'numeric', minute: '2-digit' });
  var fNum =new Intl.DateTimeFormat(LOC, { timeZone: TZ, day: 'numeric' });
  var num = function (n) { return Number(n).toLocaleString(LOC); };
  var dayKey = function (iso) { return fDay.format(new Date(iso)); };
  var dowOf = function (key) { return new Date(key + 'T12:00:00Z').getUTCDay(); };
  var whenText = function (iso) { return fLong.format(new Date(iso)) + (AR ? '، ' : ', ') + fTime.format(new Date(iso)); };
  function hm(s) { var p = s.split(':'), h = +p[0], mm = p[1]; if (AR) return fUtc.format(new Date(Date.UTC(2026, 0, 1, h, +mm))); var ap = h >= 12 ? 'pm' : 'am', h12 = h % 12 || 12; return h12 + (mm === '00' ? '' : ':' + mm) + ' ' + ap; }

  function docHours(sched, id) {
    var days = (sched && sched.days) || DEF.schedule || {}, groups = {};
    [6, 0, 1, 2, 3, 4, 5].forEach(function (d) { var x = days[d]; if (x && x.id === id) { var k = x.from + '-' + x.to; (groups[k] = groups[k] || []).push(T.days[d]); } });
    return Object.keys(groups).map(function (k) { var p = k.split('-'); return groups[k].join(T.and) + (AR ? ' من ' + hm(p[0]) + ' إلى ' + hm(p[1]) : ' ' + hm(p[0]) + '–' + hm(p[1])); }).join(' · ');
  }

  function callLink(b) { return location.origin + (AR ? '/ar' : '') + '/call/?t=' + b.token; }

  /* ---------- .ics calendar file ---------- */
  function ics(b) {
    var z = function (iso) { return new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d+/, ''); };
    var txt = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Breathe Easy Clinic//Booking//EN', 'BEGIN:VEVENT',
      'UID:' + b.token + '@breatheeasyclinic.com', 'DTSTAMP:' + z(new Date().toISOString()), 'DTSTART:' + z(b.starts_at), 'DTEND:' + z(b.ends_at),
      'SUMMARY:' + (AR ? 'موعد عيادة تنفّس بسهولة – ' : 'Breathe Easy Clinic – ') + T[b.doctor_id],
      (isV(b.visit_type) ? 'LOCATION:' + callLink(b) : 'LOCATION:THE CLINICS\\, Clinic 311\\, South 90th Street\\, Fifth Settlement\\, New Cairo'),
      'DESCRIPTION:' + (isV(b.visit_type) ? (AR ? 'رابط مكالمة الفيديو: ' : 'Video call link: ') + callLink(b) + '\\n' : '') + location.href.split('?')[0] + '?t=' + b.token,
      (isV(b.visit_type) ? 'URL:' + callLink(b) : 'URL:' + location.href.split('?')[0] + '?t=' + b.token),
      'BEGIN:VALARM', 'TRIGGER:-PT2H', 'ACTION:DISPLAY', 'DESCRIPTION:Breathe Easy Clinic', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([txt], { type: 'text/calendar' }));
    a.download = 'breathe-easy-visit.ics'; document.body.appendChild(a); a.click(); a.remove();
  }

  var tick = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  var info = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M12 8v5M12 16.5v.5"/></svg>';
  function contactButtons() {
    return '<div class="bk-actions"><a class="bk-btn" href="tel:+2' + esc(PHONE) + '">' + esc(T.call) + ' ' + esc(PHONE) + '</a>' +
      '<a class="bk-btn ghost" href="https://wa.me/' + esc(WA) + '" target="_blank" rel="noopener">' + esc(T.wa) + '</a></div>';
  }
  function message(h, p, ok) {
    app.innerHTML = '<div class="bk-done"><div class="bk-tick' + (ok ? '' : ' off') + '">' + (ok ? tick : info) + '</div><h1>' + esc(h) + '</h1><p class="bk-lead">' + esc(p) + '</p>' + contactButtons() +
      '<a href="' + HOME + '">' + esc(T.home) + '</a></div>';
  }

  /* ---------- slot picker (used by booking and by "change time") ---------- */
  function slotPicker(host, doctor, type, onPick, selected) {
    host.innerHTML = '<p class="bk-loading"><span class="bk-spin"></span></p>';
    rpc('booking_slots', { p_doctor: doctor, p_type: type, p_days: 31 }).then(function (rows) {
      var byDay = {}, order = [];
      (rows || []).forEach(function (s) { var k = dayKey(s.starts_at); if (!byDay[k]) { byDay[k] = []; order.push(k); } byDay[k].push(s); });
      if (!order.length) { host.innerHTML = '<p class="bk-empty">' + esc(T.no_days) + '</p>'; onPick(null); return; }
      var cur = selected && byDay[dayKey(selected)] ? dayKey(selected) : order[0];
      function draw() {
        host.innerHTML = '<div class="bk-days" role="group" aria-label="' + esc(T.s3) + '">' + order.map(function (k) {
          return '<button type="button" class="bk-day" data-k="' + k + '" aria-pressed="' + (k === cur) + '"><small>' + esc(T.days[dowOf(k)]) + '</small><b>' + esc(fNum.format(new Date(k + 'T12:00:00Z'))) + '</b><i>' + num(byDay[k].length) + ' ' + esc(T.free) + '</i></button>';
        }).join('') + '</div><div class="bk-times" role="group" aria-label="' + esc(LONGDAYS[dowOf(cur)]) + '">' + byDay[cur].map(function (s) {
          return '<button type="button" class="bk-time" data-s="' + esc(s.starts_at) + '" data-e="' + esc(s.ends_at) + '" aria-pressed="' + (selected === s.starts_at) + '">' + esc(fTime.format(new Date(s.starts_at))) + '</button>';
        }).join('') + '</div><p class="bk-small" style="margin-top:10px">' + esc(T.cairo) + '</p>';
      }
      draw();
      host.onclick = function (e) {
        var d = e.target.closest('.bk-day'), t = e.target.closest('.bk-time');
        if (d) { cur = d.dataset.k; selected = null; draw(); onPick(null); var nb = host.querySelector('.bk-day[data-k="' + cur + '"]'); if (nb) nb.focus(); }
        if (t) { selected = t.dataset.s; host.querySelectorAll('.bk-time').forEach(function (b) { b.setAttribute('aria-pressed', b === t); }); onPick({ starts_at: t.dataset.s, ends_at: t.dataset.e }); }
      };
    }).catch(function () { host.innerHTML = '<p class="bk-msg">' + esc(T.err) + '</p>'; onPick(null); });
  }

  /* ---------- booking flow ---------- */
  function bookingFlow(st) {
    var rules = st.booking || {}, len = rules.len || {};
    var s = { doctor: 'wael', kind: 'first', mode: 'clinic', type: 'clinic_first', slot: null, t0: Date.now() };
    var hasVideo = function (id) { return !!vidHours(st.schedule, id); };
    var setType = function () { s.type = s.mode + '_' + s.kind; };
    var q = new URLSearchParams(location.search);
    if (q.get('doctor') === 'hedya') s.doctor = 'hedya';
    if (q.get('type') === 'followup') s.kind = 'followup';
    if (q.get('mode') === 'video' && hasVideo(s.doctor)) s.mode = 'video';
    setType();
    var doc = function (id) {
      return '<button type="button" class="bk-opt" data-doc="' + id + '" aria-pressed="' + (s.doctor === id) + '"><strong>' + esc(T[id]) + '</strong><span>' + esc(T[id + '_r']) + '</span><span class="bk-hrs">' + esc(docHours(st.schedule, id)) + '</span>' + (hasVideo(id) ? '<span class="bk-hrs">' + esc(T.vhrs + vidHours(st.schedule, id)) + '</span>' : '') + '</button>';
    };
    var typ = function (k, nm, d) {
      var id = s.mode + '_' + k;
      return '<button type="button" class="bk-opt" data-type="' + k + '" aria-pressed="' + (s.kind === k) + '"><strong>' + esc(nm) + '</strong><span>' + esc(d) + ' · ' + num(len[id] || (k === 'first' ? 20 : 15)) + ' ' + esc(T.min) + '</span></button>';
    };
    var modes = function () {
      var v = hasVideo(s.doctor);
      return '<button type="button" class="bk-opt" data-mode="clinic" aria-pressed="' + (s.mode === 'clinic') + '"><strong>' + esc(T.m_clinic) + '</strong><span>' + esc(T.m_clinic_d) + '</span></button>' +
        '<button type="button" class="bk-opt" data-mode="video" aria-pressed="' + (s.mode === 'video') + '"' + (v ? '' : ' disabled') + '><strong>' + esc(T.m_video) + '</strong><span>' + esc(v ? T.m_video_d : T.no_video) + '</span></button>';
    };
    var types = function () { return typ('first', T.first, T.first_d) + typ('followup', T.fu, T.fu_d); };
    app.innerHTML = '<h1>' + esc(T.h1) + '</h1><p class="bk-lead">' + esc(T.lead) + '</p>' +
      '<div class="bk-grid"><div class="bk-main">' +
      '<section class="bk-card"><h2><span class="bk-n">1</span>' + esc(T.s1) + '</h2><div class="bk-docs" id="bkDocs">' + doc('wael') + doc('hedya') + '</div></section>' +
      '<section class="bk-card"><h2><span class="bk-n">2</span>' + esc(T.s2) + '</h2><div class="bk-types" id="bkModes" style="margin-bottom:12px">' + modes() + '</div><div class="bk-types" id="bkTypes">' + types() + '</div></section>' +
      '<section class="bk-card"><h2><span class="bk-n">3</span>' + esc(T.s3) + '</h2><div id="bkSlots"></div></section>' +
      '<section class="bk-card"><h2><span class="bk-n">4</span>' + esc(T.s4) + '</h2><form class="bk-form" id="bkForm" novalidate>' +
      '<label class="bk-field"><span>' + esc(T.name) + '</span><input name="name" autocomplete="name" maxlength="80" required><em class="bk-err" hidden></em></label>' +
      '<label class="bk-field"><span>' + esc(T.phone) + '</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" maxlength="16" placeholder="01XXXXXXXXX" required><em class="bk-err" hidden></em></label>' +
      '<label class="bk-field wide"><span>' + esc(T.email) + '</span><input name="email" type="email" autocomplete="email" dir="ltr" maxlength="254"><em class="bk-err" hidden></em></label>' +
      '<label class="bk-field wide"><span>' + esc(T.note) + '</span><textarea name="note" maxlength="500"></textarea></label>' +
      '</form></section></div>' +
      '<aside class="bk-side"><div class="bk-card"><h2>' + esc(T.sum) + '</h2><dl class="bk-sum" id="bkSum"></dl>' +
      '<p class="bk-msg" id="bkErr" hidden></p>' +
      '<button type="button" class="bk-btn" id="bkGo" disabled>' + esc(T.choose) + '</button>' +
      '<p class="bk-note">' + esc(T.consent) + '</p><p class="bk-small">' + esc(T.privacy) + '</p></div></aside></div>';

    var slotsHost = document.getElementById('bkSlots'), go = document.getElementById('bkGo'), sum = document.getElementById('bkSum'), form = document.getElementById('bkForm'), errBox = document.getElementById('bkErr');
    function price() { var p = st.payments, v = p && p.enabled && p.price ? p.price[s.type] : null; return (v !== null && v !== undefined && v !== '' && !isNaN(+v) && +v > 0) ? +v : null; }
    function summary() {
      var pr = price();
      sum.innerHTML = '<dt>' + esc(T.doc) + '</dt><dd>' + esc(T[s.doctor]) + '</dd>' +
        '<dt>' + esc(T.visit) + '</dt><dd>' + esc(tName(s.type)) + '</dd>' +
        '<dt>' + esc(T.when) + '</dt><dd>' + (s.slot ? esc(whenText(s.slot.starts_at)) : '—') + '</dd>' +
        '<dt>' + esc(T.where) + '</dt><dd>' + esc(isV(s.type) ? T.where_video : T.where_v) + '</dd>' +
        '<dt>' + esc(T.pay) + '</dt><dd>' + esc(pr ? money(pr * 100) + ' · ' + T.pay_online : (isV(s.type) ? T.pay_video : T.pay_v)) + '</dd>';
      go.disabled = !s.slot; go.textContent = s.slot ? (pr ? T.pay_go : T.confirm) : T.choose;
    }
    function loadSlots() { s.slot = null; summary(); slotPicker(slotsHost, s.doctor, s.type, function (x) { s.slot = x; errBox.hidden = true; summary(); }); }
    document.getElementById('bkDocs').addEventListener('click', function (e) {
      var b = e.target.closest('[data-doc]'); if (!b || b.dataset.doc === s.doctor) return;
      s.doctor = b.dataset.doc; this.querySelectorAll('[data-doc]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      if (s.mode === 'video' && !hasVideo(s.doctor)) s.mode = 'clinic';
      setType(); document.getElementById('bkModes').innerHTML = modes(); document.getElementById('bkTypes').innerHTML = types(); loadSlots();
    });
    document.getElementById('bkTypes').addEventListener('click', function (e) {
      var b = e.target.closest('[data-type]'); if (!b || b.dataset.type === s.kind) return;
      s.kind = b.dataset.type; setType(); this.querySelectorAll('[data-type]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); loadSlots();
    });
    document.getElementById('bkModes').addEventListener('click', function (e) {
      var b = e.target.closest('[data-mode]'); if (!b || b.disabled || b.dataset.mode === s.mode) return;
      s.mode = b.dataset.mode; setType(); this.innerHTML = modes(); document.getElementById('bkTypes').innerHTML = types(); loadSlots();
    });
    function fieldErr(name, msg) {
      var f = form.elements[name].closest('.bk-field'), em = f.querySelector('.bk-err');
      f.classList.toggle('bad', !!msg); em.hidden = !msg; em.textContent = msg || '';
      if (msg) form.elements[name].setAttribute('aria-invalid', 'true'); else form.elements[name].removeAttribute('aria-invalid');
      return !msg;
    }
    var digits = function (v) { return v.replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); }).replace(/\D/g, '').replace(/^20(?=1\d{9}$)/, '0'); };
    go.addEventListener('click', function () {
      var name = form.elements.name.value.trim(), phone = digits(form.elements.phone.value), email = form.elements.email.value.trim(), ok = true;
      ok = fieldErr('name', name.length >= 2 ? '' : T.bad_name) && ok;
      ok = fieldErr('phone', /^01[0125]\d{8}$/.test(phone) ? '' : T.bad_phone) && ok;
      ok = fieldErr('email', !email ? (price() ? T.email_need : '') : (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : T.bad_email)) && ok;
      if (!ok) { var bad = form.querySelector('[aria-invalid=true]'); if (bad) bad.focus(); return; }
      if (Date.now() - s.t0 < 2500) return;
      go.disabled = true; go.textContent = T.sending; errBox.hidden = true;
      rpc('booking_create', { p_doctor: s.doctor, p_type: s.type, p_start: s.slot.starts_at, p_name: name, p_phone: phone, p_email: email || null, p_lang: AR ? 'ar' : 'en', p_note: form.elements.note.value.trim() || null })
        .then(function (b) {
          history.replaceState(null, '', '?t=' + b.token);
          if (b.status === 'held') { done(b, true); payNow(b); return; }
          sendEmail(b.token, 'confirm');   // always: also sends the team's phone alert
          done(b, true);
        })
        .catch(function (e) {
          errBox.hidden = false; errBox.textContent = e.server && /no longer free/.test(e.message) ? T.taken : (e.server ? serverMsg(e.message) : T.err);
          if (e.server && /no longer free/.test(e.message)) loadSlots(); else summary();
        });
    });
    loadSlots();
  }
  function serverMsg(msg) {
    if (!AR) return msg;
    if (/valid Egyptian mobile/.test(msg)) return T.bad_phone;
    if (/most upcoming bookings/.test(msg)) return 'هذا الرقم لديه أقصى عدد مسموح من المواعيد القادمة. اتصل بالعيادة من فضلك.';
    if (/not open yet/.test(msg)) return T.closed_h;
    if (/no longer free/.test(msg)) return T.taken;
    if (/Please call the clinic/.test(msg)) return T.cant;
    return T.err;
  }

  function money(cents) { return Number(cents / 100).toLocaleString(AR ? 'ar-EG' : 'en-GB', { maximumFractionDigits: 2 }) + ' ' + T.egp; }
  function payNow(b) {
    var btn = document.getElementById('bkPay'), msg = document.getElementById('bkPayMsg');
    if (btn) { btn.disabled = true; btn.textContent = T.sending; }
    fetch(base + '/functions/v1/payment', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: cfg.key }, body: JSON.stringify({ token: b.token }) })
      .then(function (r) { return r.json(); })
      .then(function (r) {
        if (r && r.url && /^https:\/\/accept\.paymob\.com\//.test(r.url)) { location.href = r.url; return; }
        throw new Error(r && r.error === 'expired' ? T.pay_exp : (r && r.error === 'email_required' ? T.email_need : T.pay_off));
      })
      .catch(function (e) {
        if (btn) { btn.disabled = false; btn.textContent = T.pay_now + ' · ' + money(b.amount_cents); }
        if (msg) { msg.hidden = false; msg.textContent = e && e.message && e.message !== 'Failed to fetch' ? e.message : T.pay_off; }
      });
  }
  function pollPaid(token, n) {
    var msg = document.getElementById('bkPayMsg');
    if (msg) { msg.hidden = false; msg.className = 'bk-note'; msg.textContent = n < 20 ? T.pay_wait : T.pay_slow; }
    if (n >= 20) return;
    setTimeout(function () {
      rpc('booking_get', { p_token: token }).then(function (nb) {
        if (nb && nb.status === 'held') pollPaid(token, n + 1); else if (nb) { history.replaceState(null, '', '?t=' + token); done(nb, nb.status === 'confirmed'); }
      }).catch(function () { pollPaid(token, n + 1); });
    }, 3000);
  }

  /* ---------- visit files (X-rays, tests): kept private, opened only by the clinic team ---------- */
  function vai(body) {
    return fetch(base + '/functions/v1/visit-ai', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: cfg.key }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw new Error(j.error || T.f_err); return j; }); });
  }
  function shrink(file) {  /* photos become a clear JPEG (max 2400 px), much smaller to send */
    if (!/^image\/(jpeg|png|webp|heic|heif)$/i.test(file.type)) return Promise.resolve(file);
    return new Promise(function (res) {
      var img = new Image(), u = URL.createObjectURL(file);
      img.onload = function () {
        var k = Math.min(1, 2400 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
        c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
        var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
        c.toBlob(function (bl) { res(bl && (bl.size < file.size || !/jpe?g/i.test(file.type)) ? new File([bl], file.name.replace(/\.[^.]+$/, '') + '.jpg', { type: 'image/jpeg' }) : file); }, 'image/jpeg', 0.9);
      };
      img.onerror = function () { URL.revokeObjectURL(u); res(file); };
      img.src = u;
    });
  }
  function sendFile(token, file, kind) {
    return shrink(file).then(function (f) {
      return vai({ action: 'upload_url', token: token, name: f.name, mime: f.type || 'application/octet-stream', size: f.size, kind: kind }).then(function (u) {
        return fetch(u.url, { method: 'PUT', headers: { 'Content-Type': u.mime, apikey: cfg.key }, body: f }).then(function (r) {
          if (!r.ok) throw new Error(T.f_err);
          return vai({ action: 'uploaded', token: token, path: u.path, name: u.name, mime: u.mime, kind: u.kind });
        });
      });
    });
  }
  function filesCard(b) {
    var box = document.getElementById('bkFiles'); if (!box) return;
    box.innerHTML = '<h2>' + esc(T.f_h) + '</h2><p class="bk-small" style="margin-bottom:12px">' + esc(T.f_p) + '</p>' +
      '<div class="bk-fup"><label><span class="bk-small">' + esc(T.f_kind) + '</span><select id="bkFKind">' + ['xray', 'lab', 'report', 'other'].map(function (k) { return '<option value="' + k + '">' + esc(T['f_' + k]) + '</option>'; }).join('') + '</select></label>' +
      '<label class="bk-btn ghost bk-fpick">' + esc(T.f_add) + '<input type="file" id="bkFIn" multiple accept="image/*,application/pdf" hidden></label>' +
      '<label class="bk-btn ghost bk-fpick bk-fcam">' + esc(T.f_cam) + '<input type="file" id="bkFCam" accept="image/*" capture="environment" hidden></label></div>' +
      '<p class="bk-msg" id="bkFMsg" hidden></p><div id="bkFList"></div><p class="bk-small" style="margin-top:10px">' + esc(T.f_ai) + '</p>';
    var msg = document.getElementById('bkFMsg'), listBox = document.getElementById('bkFList');
    function say(t, ok) { msg.hidden = !t; msg.className = ok ? 'bk-note' : 'bk-msg'; msg.textContent = t || ''; }
    function list() {
      vai({ action: 'my_files', token: b.token }).then(function (j) {
        var fs = j.files || [];
        listBox.innerHTML = '<p class="bk-small" style="margin:12px 0 6px"><b>' + esc(T.f_list) + '</b></p>' + (fs.length ? '<ul class="bk-flist">' + fs.map(function (f) {
          return '<li><span>' + esc(T['f_' + f.kind] || T.f_other) + ' · ' + esc(f.name) + '</span><button type="button" class="bk-flink" data-del="' + f.id + '">' + esc(T.f_del) + '</button></li>';
        }).join('') + '</ul>' : '<p class="bk-small">' + esc(T.f_none) + '</p>');
      }).catch(function () {});
    }
    listBox.onclick = function (e) {
      var d = e.target.closest('[data-del]'); if (!d || !confirm(T.f_del_q)) return;
      d.disabled = true; vai({ action: 'delete', token: b.token, file: +d.dataset.del }).then(list, function (er) { say(er.message); d.disabled = false; });
    };
    document.getElementById('bkFIn').onchange = document.getElementById('bkFCam').onchange = function () {
      var files = Array.prototype.slice.call(this.files || []), kind = document.getElementById('bkFKind').value, inp = this, bad = [];
      if (!files.length) return;
      say(T.f_up, true);
      files.reduce(function (p, f) { return p.then(function () { return sendFile(b.token, f, kind).catch(function (er) { bad.push(f.name + ': ' + er.message); }); }); }, Promise.resolve())
        .then(function () { inp.value = ''; say(bad.length ? bad.join(' · ') : T.f_ok, !bad.length); list(); });
    };
    list();
  }

  /* ---------- confirmation and "my booking" ---------- */
  function done(b, fresh) {
    var url = location.href.split('?')[0] + '?t=' + b.token;
    var st = b.status, live = st === 'confirmed';
    app.innerHTML = '<div class="bk-done"><div class="bk-tick' + (live ? '' : ' off') + '">' + (live ? tick : info) + '</div>' +
      '<h1>' + esc(st === 'held' ? T.pay_h : (fresh ? T.done_h : T.m_h)) + '</h1>' + (fresh && st !== 'held' ? '<p class="bk-lead">' + esc(b.video ? T.done_p_video.replace('%m', num(b.video_open_min == null ? 15 : b.video_open_min)) : T.done_p) + '</p>' : '') +
      '<div class="bk-card"><dl class="bk-sum">' +
      '<dt>' + esc(T.doc) + '</dt><dd>' + esc(T[b.doctor_id]) + '</dd>' +
      '<dt>' + esc(T.visit) + '</dt><dd>' + esc((b.video ? T.m_video + ' · ' : '') + tName(b.visit_type)) + '</dd>' +
      '<dt>' + esc(T.when) + '</dt><dd>' + esc(whenText(b.starts_at)) + '</dd>' +
      '<dt>' + esc(T.where) + '</dt><dd>' + esc(b.video ? T.m_video : T.where_v) + '</dd>' +
      '<dt>' + esc(T.name) + '</dt><dd>' + esc(b.patient_name) + '</dd>' +
      (b.amount_cents ? '<dt>' + esc(T.pay) + '</dt><dd>' + esc(money(b.amount_cents)) + (b.paid_at ? ' · ' + esc(T.paid) : '') + '</dd>' : '') +
      '<dt>&nbsp;</dt><dd><span class="bk-status' + (live ? '' : ' off') + '">' + esc(T['st_' + st] || st) + '</span></dd></dl></div>' +
      (st === 'held' ? '<div class="bk-card bk-pay"><p class="bk-small">' + esc(T.pay_p) + '</p><p class="bk-left">' + esc(T.pay_left) + ' <b id="bkLeft">—</b></p><button type="button" class="bk-btn" id="bkPay">' + esc(T.pay_now) + ' · ' + esc(money(b.amount_cents)) + '</button><p class="bk-msg" id="bkPayMsg" hidden></p></div>' : '') +
      (b.video && live ? '<div class="bk-card bk-join">' + (Date.now() > Date.parse(b.ends_at) + 3600000
          ? '<p class="bk-small"><b>' + esc(T.join_over) + '</b></p>'
          : '<a class="bk-btn" href="' + esc(callLink(b)) + '">' + esc(T.join) + '</a><p class="bk-small"><b>' + esc(b.video_url ? T.join_wait : T.join_soon.replace('%m', num(b.video_open_min == null ? 15 : b.video_open_min))) + '</b></p>') +
        '<p class="bk-small">' + esc(T.join_tips) + '</p></div>' : '') +
      (fresh && b.email && st !== 'held' ? '<p class="bk-small">' + esc(T.mail_note) + '</p>' : '') +
      ((live || st === 'done') && Date.now() < Date.parse(b.ends_at) + 14 * 864e5 ? '<div class="bk-card" id="bkFiles"></div>' : '') +
      '<div class="bk-card" style="display:flex;flex-direction:column;gap:8px"><span class="bk-small">' + esc(T.link) + '</span><div class="bk-link"><label class="vh" for="bkUrl">' + esc(T.link) + '</label><input id="bkUrl" readonly value="' + esc(url) + '"><button type="button" class="bk-btn ghost" id="bkCopy" style="min-height:44px">' + esc(T.copy) + '</button></div></div>' +
      '<div class="bk-actions">' + (live ? '<button type="button" class="bk-btn" id="bkCal">' + esc(T.cal) + '</button>' : '') +
      (b.can_reschedule ? '<button type="button" class="bk-btn ghost" id="bkMove">' + esc(T.move) + '</button>' : '') +
      (b.can_cancel ? '<button type="button" class="bk-btn danger" id="bkCancel">' + esc(T.cancel) + '</button>' : '') + '</div>' +
      (live && !b.can_cancel ? '<p class="bk-small">' + esc(T.cant) + '</p>' : (live && !b.can_reschedule && b.rescheduled > 0 ? '<p class="bk-small">' + esc(T.moved_once) + '</p>' : '')) +
      '<p class="bk-msg" id="bkErr" hidden></p><div id="bkMoveBox" class="bk-card" hidden style="width:100%;text-align:start"></div>' +
      '<div class="bk-actions"><a class="bk-btn ghost" href="https://wa.me/' + esc(WA) + '" target="_blank" rel="noopener">' + esc(T.wa) + '</a><a class="bk-btn ghost" href="./">' + esc(T.another) + '</a></div></div>';
    var $ = function (id) { return document.getElementById(id); }, errBox = $('bkErr');
    $('bkCopy').onclick = function () { var i = $('bkUrl'); i.select(); try { navigator.clipboard.writeText(i.value); } catch (e) { document.execCommand('copy'); } this.textContent = T.copied; };
    if ($('bkCal')) $('bkCal').onclick = function () { ics(b); };
    filesCard(b);
    if (b.video && live && !b.video_url && b.video_opens_at) {  /* show the join button by itself when the time comes */
      var wait = Date.parse(b.video_opens_at) - Date.now() + 2000;
      if (wait > 0 && wait < 12 * 3600000) setTimeout(function () { if (document.getElementById('bkUrl')) rpc('booking_get', { p_token: b.token }).then(function (nb) { if (nb) done(nb, false); }); }, wait);
    }
    if (st === 'held') {
      var left = $('bkLeft'), tmr = setInterval(function () {
        var ms = Date.parse(b.hold_until) - Date.now();
        if (!document.body.contains(left)) { clearInterval(tmr); return; }
        if (ms <= 0) { clearInterval(tmr); message(T.st_cancelled, T.pay_exp, false); return; }
        var m = Math.floor(ms / 60000), sec = Math.floor(ms / 1000) % 60; left.textContent = num(m) + ':' + (sec < 10 ? num(0) : '') + num(sec);
      }, 1000);
      $('bkPay').onclick = function () { payNow(b); };
      if (/[?&]paid=1/.test(location.search) && !done.polled) { done.polled = true; pollPaid(b.token, 0); }
    }
    if ($('bkCancel')) $('bkCancel').onclick = function () {
      if (!confirm(T.cancel_q)) return;
      this.disabled = true;
      rpc('booking_cancel', { p_token: b.token }).then(function (nb) { sendEmail(nb.token, 'cancel'); done(nb, false); errBox = $('bkErr'); errBox.hidden = false; errBox.className = 'bk-note'; errBox.textContent = T.cancelled; })
        .catch(function (e) { errBox.hidden = false; errBox.textContent = e.server ? serverMsg(e.message) : T.err; });
    };
    if ($('bkMove')) $('bkMove').onclick = function () {
      var box = $('bkMoveBox'); box.hidden = false; this.hidden = true;
      box.innerHTML = '<h2>' + esc(T.move_h) + '</h2><div id="bkMoveSlots"></div><div class="bk-actions" style="justify-content:flex-start;margin-top:14px"><button type="button" class="bk-btn" id="bkMoveGo" disabled>' + esc(T.choose) + '</button><button type="button" class="bk-btn ghost" id="bkMoveNo">' + esc(T.keep) + '</button></div>';
      var pick = null, mg = $('bkMoveGo');
      slotPicker($('bkMoveSlots'), b.doctor_id, b.visit_type, function (x) { pick = x; mg.disabled = !x; mg.textContent = x ? T.move + ' · ' + whenText(x.starts_at) : T.choose; });
      $('bkMoveNo').onclick = function () { done(b, false); };
      mg.onclick = function () {
        mg.disabled = true;
        rpc('booking_reschedule', { p_token: b.token, p_start: pick.starts_at }).then(function (nb) { sendEmail(nb.token, 'moved'); done(nb, false); var e2 = $('bkErr'); e2.hidden = false; e2.className = 'bk-note'; e2.textContent = T.moved; })
          .catch(function (e) { errBox.hidden = false; errBox.textContent = e.server ? serverMsg(e.message) : T.err; mg.disabled = false; });
      };
    };
  }

  /* ---------- start ---------- */
  if (!base || !cfg.key) { message(T.closed_h, T.closed_p, false); return; }
  var token = new URLSearchParams(location.search).get('t') || '';
  var langLink = document.getElementById('bkLangLink');
  if (token && langLink) langLink.href += '?t=' + encodeURIComponent(token);
  if (token) {
    if (!/^[0-9a-f-]{36}$/i.test(token)) { message(T.not_found, T.not_found_p, false); return; }
    rpc('booking_get', { p_token: token }).then(function (b) { if (!b) message(T.not_found, T.not_found_p, false); else done(b, false); })
      .catch(function () { message(T.not_found, T.err, false); });
    return;
  }
  settings().then(function (st) {
    var on = st.booking && st.booking.enabled;
    if (!on && !/[?&]preview=1/.test(location.search)) { message(T.closed_h, T.closed_p, false); return; }
    bookingFlow(st);
  }).catch(function () { message(T.closed_h, T.err, false); });
})();
