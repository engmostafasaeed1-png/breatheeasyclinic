/* Breathe Easy — admin console: Schedule (weekly calendar for doctors).
   Doctors see only their own visits (the database decides). They can move, change or cancel a visit;
   the patient gets an email automatically and the doctor can also send a ready-written WhatsApp message.
   Overlaps are impossible: the free times come from the database and the database checks again on save. */
(function () {
  'use strict';
  var A = window.BE_ADMIN; if (!A || !A.sb) return;
  var sb = A.sb, TZ = 'Africa/Cairo', PPM = 1.6; /* pixels per minute */
  var $ = function (q, el) { return (el || document).querySelector(q); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var AR = function () { return document.documentElement.lang === 'ar'; };

  var M = {
    en: {
      ai_h: 'Files and AI report', ai_files: 'Files for this visit', ai_none: 'No files yet.', ai_by_p: 'from the patient', ai_by_s: 'from the clinic',
      k_xray: 'X-ray / CT', k_lab: 'Lab test', k_report: 'Medical report', k_photo: 'Photo', k_other: 'Other', k_audio: 'Visit sound recording',
      ai_add: 'Add files', ai_cam: 'Take photo', ai_kind: 'Type', ai_up: 'Sending…', ai_up_ok: 'Added.', ai_del_q: 'Delete this file for good?', ai_del: 'Delete',
      ai_make_h: 'AI report for the doctor', ai_make_p: 'Claude reads the visit sound (if chosen), the files above and your notes, and writes a detailed report. It is saved here and emailed to the doctor. It is a draft to help you, not a diagnosis.',
      ai_rec: 'Visit sound', ai_rec_none: 'None (files and notes only)', ai_notes: 'Your notes (optional)', ai_go: 'Make AI report', ai_again: 'Make again',
      ai_busy_q: 'Waiting to start…', ai_busy_t: 'Listening to the visit…', ai_busy_t2: 'Visit turned into text. Writing the report…', ai_busy_w: 'Writing the report (1–3 minutes)…',
      ai_err: 'The report failed', ai_retry: 'Try again', ai_mailed: 'Emailed to %e', ai_notmailed: 'Not emailed', ai_copy: 'Copy', ai_copied: 'Copied', ai_tr: 'Show the visit transcript',
      ai_setup: 'The AI is not set up yet. Add ANTHROPIC_API_KEY in Supabase → Edge Functions → Secrets (and DEEPGRAM_API_KEY to use visit recordings).', ai_setup_s: 'To use visit recordings, add DEEPGRAM_API_KEY in Supabase → Edge Functions → Secrets.',
      ai_warn: 'AI draft — check it against the visit and the original images. Not a diagnosis.',
      h: 'Schedule', p: 'Your visits by week. Click a visit to move it, change it or cancel it. The patient is told by email, and you can also send them a WhatsApp message.',
      prev: 'Previous', next: 'Next', today: 'Today', week: 'Week', day: 'Day', list: 'List', n_list: '%n visits in the next 14 days', all: 'Both doctors', show_off: 'Show cancelled',
      wael: 'Dr. Wael', hedya: 'Dr. Hedya', first: 'New consultation', fu: 'Follow-up', closed: 'Closed', off: 'No clinic',
      s_confirmed: 'Booked', s_done: 'Done', s_no_show: 'Missed', s_cancelled: 'Cancelled', s_held: 'Waiting for payment',
      n_week: '%n visits this week', n_day: '%n visits', none: 'No visits.',
      patient: 'Patient', phone: 'Phone', email: 'Email', visit: 'Visit', when: 'When', status: 'Status', note: 'Note', by: 'Booked',
      by_web: 'online', by_team: 'by the team', paid: 'Paid', no_email: 'No email: tell the patient by WhatsApp or phone.',
      edit_h: 'Move or change', day_l: 'Day', type_l: 'Visit type', time_l: 'Time', save: 'Save changes', loading: 'Loading…',
      no_free: 'No free time that day for this doctor.', cur: '(current)',
      cancel: 'Cancel visit', cancel_q: 'Cancel the visit of %s? They get a cancellation email if they gave one.',
      done: 'Done', missed: 'Missed', undo: 'Undo', close: 'Close',
      wa_remind: 'WhatsApp reminder', wa_update: 'Send update on WhatsApp', wa_cancel: 'Tell patient on WhatsApp',
      emailed: 'Saved. The patient was emailed.', saved: 'Saved', nothing: 'Nothing to change.', ro: 'View only.',
      msg_remind: 'Hello %name, this is a reminder of your visit at Breathe Easy Clinic with %doc on %when. Address: THE CLINICS, Clinic 311, third floor, South 90th Street, Fifth Settlement, New Cairo (behind Mahmoud El Far Supermarket). Please arrive 10 minutes early.',
      msg_moved: 'Hello %name, your visit at Breathe Easy Clinic with %doc has moved to %when. Your previous time is cancelled. If the new time doesn\'t suit you, please reply to this message.',
      msg_changed: 'Hello %name, your visit at Breathe Easy Clinic was updated: %type with %doc on %when.',
      msg_cancel: 'Hello %name, your visit at Breathe Easy Clinic with %doc on %when is cancelled. To book another time: https://breatheeasyclinic.com/book/ or call 0150 751 8952.',
      d_wael: 'Dr. Wael Abdel Fattah', d_hedya: 'Dr. Hedya Said Mohammed',
      video: 'Video', vfirst: 'Video · New consultation', vfu: 'Video · Follow-up', vhours: 'Video hours',
      start_call: 'Start video call', call_tip: 'Opens the call for this visit on our website, in a new tab. The patient joins from the link in their email or WhatsApp.',
      msg_remind_v: 'Hello %name, this is a reminder of your video call with %doc (Breathe Easy Clinic) on %when. Join here from %m minutes before: %link',
      msg_moved_v: 'Hello %name, your video call with %doc (Breathe Easy Clinic) has moved to %when. Join the call here: %link',
      msg_changed_v: 'Hello %name, your visit at Breathe Easy Clinic was updated: %type with %doc on %when. Join the call here: %link',
      cal_h: 'Add your visits to your phone calendar', cal_p: 'Add this private link once. New, moved and cancelled visits then appear in your calendar by themselves. Only the patient\'s first name and the visit type are shown; tap a visit there to open the full details here.',
      cal_g: 'Google Calendar', cal_a: 'iPhone / Mac Calendar', cal_copy: 'Copy link', cal_copied: 'Link copied', cal_new: 'Make a new link', cal_new_q: 'Make a new link? The old link stops working and you will need to add the new one to your calendar again.',
      cal_note: 'Google Calendar refreshes every few hours; iPhone about every 15–60 minutes. Keep this link private: anyone with it can see your visit times. On Android, open Google Calendar on a computer once to add it, and it then shows on your phone.', not_found: 'This visit could not be found.'
    },
    ar: {
      ai_h: 'الملفات وتقرير الذكاء الاصطناعي', ai_files: 'ملفات هذه الزيارة', ai_none: 'لا توجد ملفات بعد.', ai_by_p: 'من المريض', ai_by_s: 'من العيادة',
      k_xray: 'أشعة / مقطعية', k_lab: 'تحليل', k_report: 'تقرير طبي', k_photo: 'صورة', k_other: 'أخرى', k_audio: 'تسجيل صوت الزيارة',
      ai_add: 'أضف ملفات', ai_cam: 'التقط صورة', ai_kind: 'النوع', ai_up: 'جارٍ الإرسال…', ai_up_ok: 'تمت الإضافة.', ai_del_q: 'حذف هذا الملف نهائيًا؟', ai_del: 'حذف',
      ai_make_h: 'تقرير الذكاء الاصطناعي للطبيب', ai_make_p: 'يقرأ Claude صوت الزيارة (إن اخترته) والملفات أعلاه وملاحظاتك، ويكتب تقريرًا مفصلًا يُحفظ هنا ويُرسل إلى بريد الطبيب. هو مسودة للمساعدة وليس تشخيصًا.',
      ai_rec: 'صوت الزيارة', ai_rec_none: 'بدون (الملفات والملاحظات فقط)', ai_notes: 'ملاحظاتك (اختياري)', ai_go: 'اعمل تقرير الذكاء الاصطناعي', ai_again: 'اعمله مرة أخرى',
      ai_busy_q: 'في انتظار البدء…', ai_busy_t: 'يستمع إلى الزيارة…', ai_busy_t2: 'تم تحويل الزيارة إلى نص. يكتب التقرير…', ai_busy_w: 'يكتب التقرير (من دقيقة إلى ٣ دقائق)…',
      ai_err: 'تعذر عمل التقرير', ai_retry: 'حاول مرة أخرى', ai_mailed: 'أُرسل إلى %e', ai_notmailed: 'لم يُرسل بالبريد', ai_copy: 'نسخ', ai_copied: 'تم النسخ', ai_tr: 'اعرض نص الزيارة',
      ai_setup: 'الذكاء الاصطناعي غير مفعّل بعد. أضف ANTHROPIC_API_KEY في Supabase ← Edge Functions ← Secrets (و DEEPGRAM_API_KEY لاستخدام تسجيلات الزيارة).', ai_setup_s: 'لاستخدام تسجيلات الزيارة، أضف DEEPGRAM_API_KEY في Supabase ← Edge Functions ← Secrets.',
      ai_warn: 'مسودة ذكاء اصطناعي — راجعها مع الزيارة والصور الأصلية. ليست تشخيصًا.',
      h: 'الجدول', p: 'مواعيدك أسبوعيًا. اضغط على أي موعد لنقله أو تغييره أو إلغائه. يصل المريض بريد إلكتروني تلقائيًا، ويمكنك أيضًا إرسال رسالة واتساب.',
      prev: 'السابق', next: 'التالي', today: 'اليوم', week: 'أسبوع', day: 'يوم', list: 'قائمة', n_list: '%n موعد خلال ١٤ يومًا', all: 'الطبيبان', show_off: 'إظهار الملغى',
      wael: 'د. وائل', hedya: 'د. هدية', first: 'كشف جديد', fu: 'متابعة', closed: 'مغلق', off: 'لا توجد عيادة',
      s_confirmed: 'محجوز', s_done: 'تمت', s_no_show: 'لم يحضر', s_cancelled: 'ملغى', s_held: 'في انتظار الدفع',
      n_week: '%n موعد هذا الأسبوع', n_day: '%n موعد', none: 'لا توجد مواعيد.',
      patient: 'المريض', phone: 'الهاتف', email: 'البريد', visit: 'الزيارة', when: 'الموعد', status: 'الحالة', note: 'ملاحظة', by: 'الحجز',
      by_web: 'عبر الموقع', by_team: 'من الفريق', paid: 'مدفوع', no_email: 'لا يوجد بريد: أبلغ المريض عبر واتساب أو الهاتف.',
      edit_h: 'نقل أو تغيير', day_l: 'اليوم', type_l: 'نوع الزيارة', time_l: 'الوقت', save: 'حفظ التغييرات', loading: 'جارٍ التحميل…',
      no_free: 'لا يوجد وقت متاح لهذا الطبيب في هذا اليوم.', cur: '(الحالي)',
      cancel: 'إلغاء الموعد', cancel_q: 'إلغاء موعد %s؟ تصله رسالة إلغاء إذا ترك بريدًا.',
      done: 'تمت', missed: 'لم يحضر', undo: 'تراجع', close: 'إغلاق',
      wa_remind: 'تذكير عبر واتساب', wa_update: 'إرسال التحديث عبر واتساب', wa_cancel: 'إبلاغ المريض عبر واتساب',
      emailed: 'تم الحفظ وإرسال بريد للمريض.', saved: 'تم الحفظ', nothing: 'لا يوجد ما يتغير.', ro: 'للمشاهدة فقط.',
      msg_remind: 'أهلًا %name، نذكّرك بموعدك في عيادة تنفّس بسهولة مع %doc يوم %when. العنوان: مجمع THE CLINICS، عيادة ٣١١، الدور الثالث، شارع التسعين الجنوبي، التجمع الخامس (خلف سوبر ماركت محمود الفار). يرجى الحضور قبل الموعد بعشر دقائق.',
      msg_moved: 'أهلًا %name، تم نقل موعدك في عيادة تنفّس بسهولة مع %doc إلى %when، وأُلغي الموعد السابق. إذا لم يناسبك الموعد الجديد يرجى الرد على هذه الرسالة.',
      msg_changed: 'أهلًا %name، تم تحديث موعدك في عيادة تنفّس بسهولة: %type مع %doc يوم %when.',
      msg_cancel: 'أهلًا %name، تم إلغاء موعدك في عيادة تنفّس بسهولة مع %doc يوم %when. لحجز موعد آخر: https://breatheeasyclinic.com/ar/book/ أو اتصل على 01507518952.',
      d_wael: 'د. وائل عبد الفتاح', d_hedya: 'د. هدية سعيد محمد',
      video: 'فيديو', vfirst: 'فيديو · كشف جديد', vfu: 'فيديو · متابعة', vhours: 'مواعيد الفيديو',
      start_call: 'ابدأ مكالمة الفيديو', call_tip: 'يفتح مكالمة هذه الزيارة على موقعنا في نافذة جديدة. ينضم المريض من الرابط في بريده أو واتساب.',
      msg_remind_v: 'أهلًا %name، نذكّرك بمكالمة الفيديو مع %doc (عيادة تنفّس بسهولة) يوم %when. ادخل من هنا قبل الموعد بـ %m دقيقة: %link',
      msg_moved_v: 'أهلًا %name، تم نقل مكالمة الفيديو مع %doc (عيادة تنفّس بسهولة) إلى %when. ادخل المكالمة من هنا: %link',
      msg_changed_v: 'أهلًا %name، تم تحديث موعدك في عيادة تنفّس بسهولة: %type مع %doc يوم %when. ادخل المكالمة من هنا: %link',
      cal_h: 'أضف مواعيدك إلى تقويم الهاتف', cal_p: 'أضف هذا الرابط الخاص مرة واحدة، وبعدها تظهر المواعيد الجديدة والمنقولة والملغاة في تقويمك تلقائيًا. يظهر الاسم الأول للمريض ونوع الزيارة فقط، واضغط على الموعد هناك لفتح التفاصيل الكاملة هنا.',
      cal_g: 'تقويم Google', cal_a: 'تقويم iPhone / Mac', cal_copy: 'نسخ الرابط', cal_copied: 'تم نسخ الرابط', cal_new: 'إنشاء رابط جديد', cal_new_q: 'إنشاء رابط جديد؟ سيتوقف الرابط القديم وستحتاج لإضافة الجديد إلى تقويمك مرة أخرى.',
      cal_note: 'يتحدّث تقويم Google كل بضع ساعات، وiPhone كل ١٥–٦٠ دقيقة تقريبًا. حافظ على خصوصية الرابط: من يملكه يرى مواعيدك. على Android أضف الرابط مرة من تقويم Google على الكمبيوتر وسيظهر على هاتفك.', not_found: 'لم يتم العثور على هذا الموعد.'
    }
  };
  var m = function (k) { return M[AR() ? 'ar' : 'en'][k] || M.en[k] || k; };
  var LOC = function () { return AR() ? 'ar-EG' : 'en-GB'; };
  var dayStr = function (d) { return new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(d || new Date()); };
  function addDays(s, n) { var d = new Date(s + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function dow(s) { return new Date(s + 'T12:00:00Z').getUTCDay(); }
  function cairoStart(s) {
    var g = Date.parse(s + 'T00:00:00Z'), d = new Date(g);
    var off = Date.parse(d.toLocaleString('en-US', { timeZone: TZ })) - Date.parse(d.toLocaleString('en-US', { timeZone: 'UTC' }));
    return new Date(g - off).toISOString();
  }
  function minsOf(iso) { /* minutes after Cairo midnight */
    var p = new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(iso));
    var g = function (t) { return +(p.filter(function (x) { return x.type === t; })[0] || {}).value || 0; };
    return g('hour') * 60 + g('minute');
  }
  var hm = function (s) { var a = String(s || '0:0').split(':'); return (+a[0]) * 60 + (+a[1] || 0); };
  var fTime = function (iso) { return new Date(iso).toLocaleTimeString(LOC(), { timeZone: TZ, hour: 'numeric', minute: '2-digit', hour12: true }); };
  var fWhen = function (iso) { return new Date(iso).toLocaleString(LOC(), { timeZone: TZ, weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit', hour12: true }); };
  var fHour = function (min) { var d = new Date(Date.UTC(2020, 0, 1, Math.floor(min / 60), min % 60)); return d.toLocaleTimeString(LOC(), { timeZone: 'UTC', hour: 'numeric', hour12: true }); };
  var isV = function (t) { return /^video_/.test(t || ''); };
  var typeName = function (t) { return isV(t) ? (/followup$/.test(t) ? m('vfu') : m('vfirst')) : (t === 'clinic_first' ? m('first') : m('fu')); };
  var callUrl = function (b) { return b.video_room ? '/call/?id=' + b.id : ''; };

  var OPEN_MIN = 15;
  sb.from('settings').select('value').eq('key', 'video').maybeSingle().then(function (r) { var v = r.data && r.data.value; if (v && v.open_min != null) OPEN_MIN = +v.open_min; });
  var myDoc = null, sched = { days: {}, closed: [], video: [] }, list = [], cur = dayStr(), mode = window.innerWidth < 760 ? 'day' : 'week', docF = '', showOff = false, built = false, timer = null, openId = null;
  var mayEdit = function (b) { return A.can('supervisor') || (myDoc && myDoc === b.doctor_id); };
  function startDay() { return mode === 'week' ? addDays(cur, -((dow(cur) + 1) % 7)) : cur; } /* week starts Saturday */
  function nDays() { return mode === 'week' ? 7 : mode === 'list' ? 14 : 1; } /* list = agenda of the next 14 days */
  var isPhone = function () { return window.matchMedia('(max-width:760px)').matches; };
  function closedOn(d, doc) { return (sched.closed || []).some(function (c) { return c.date === d && (!c.doctor || c.doctor === doc); }); }
  function shift(d) { var s = (sched.days || {})[String(dow(d))]; return s && s.id ? s : null; }
  function visibleShift(d) { var s = shift(d); return s && (!docF || docF === s.id) ? s : null; }
  function vidShifts(d) { return (sched.video || []).filter(function (x) { return +x.dow === dow(d) && (!docF || docF === x.id) && !closedOn(d, x.id); }); }

  /* ---------- WhatsApp ---------- */
  function waLink(b, kind) {
    var ar = b.lang === 'ar', T = M[ar ? 'ar' : 'en'];
    var when = new Date(b.starts_at).toLocaleString(ar ? 'ar-EG' : 'en-GB', { timeZone: TZ, weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit', hour12: true });
    var v = isV(b.visit_type), link = 'https://breatheeasyclinic.com/' + (ar ? 'ar/' : '') + (v ? 'call/?t=' : 'book/?t=') + b.token;
    var msg = (v && T['msg_' + kind + '_v'] ? T['msg_' + kind + '_v'] : T['msg_' + kind]).replace('%name', b.patient_name).replace('%doc', T['d_' + b.doctor_id]).replace('%when', when)
      .replace('%type', v ? (/followup$/.test(b.visit_type) ? T.vfu : T.vfirst) : (b.visit_type === 'clinic_first' ? T.first : T.fu)).replace('%link', link).replace('%m', Number(OPEN_MIN).toLocaleString(ar ? 'ar-EG' : 'en-GB'));
    return 'https://wa.me/2' + b.phone + '?text=' + encodeURIComponent(msg);
  }
  function waBtn(b, kind, label) { return '<a class="btn sm wa" target="_blank" rel="noopener" href="' + esc(waLink(b, kind)) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.2A8.5 8.5 0 1 1 20 11.5z"/></svg>' + esc(label) + '</a>'; }
  function mail(token, kind) { return fetch(A.url + '/functions/v1/booking-email', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: A.key }, body: JSON.stringify({ token: token, kind: kind }) }).then(function (r) { return r.json(); }).catch(function () { return {}; }); }

  /* ---------- page ---------- */
  function build() {
    var p = $('#tab-schedule'); if (!p) return;
    p.innerHTML =
      '<header class="ph"><div><h1>' + esc(m('h')) + '</h1><p class="muted">' + esc(m('p')) + '</p></div></header>' +
      '<div class="card sc-card"><div class="sc-bar">' +
        '<div class="sc-nav"><button class="btn sm ghost" type="button" data-go="-1" aria-label="' + esc(m('prev')) + '">‹</button><button class="btn sm ghost" type="button" data-go="0">' + esc(m('today')) + '</button><button class="btn sm ghost" type="button" data-go="1" aria-label="' + esc(m('next')) + '">›</button><b id="scTitle"></b></div>' +
        '<div class="sc-tools"><span class="muted small" id="scCount"></span>' +
          '<select id="scDoc" class="need-sup" aria-label="' + esc(m('all')) + '"><option value="">' + esc(m('all')) + '</option><option value="wael">' + esc(m('wael')) + '</option><option value="hedya">' + esc(m('hedya')) + '</option></select>' +
          '<label class="check small"><input type="checkbox" id="scOff"' + (showOff ? ' checked' : '') + '>' + esc(m('show_off')) + '</label>' +
          '<div class="seg"><button type="button" data-mode="week">' + esc(m('week')) + '</button><button type="button" data-mode="day">' + esc(m('day')) + '</button><button type="button" data-mode="list">' + esc(m('list')) + '</button></div></div>' +
      '</div><div class="sc-legend"><span class="lg wael">' + esc(m('wael')) + '</span><span class="lg hedya">' + esc(m('hedya')) + '</span><span class="lg st-done">' + esc(m('s_done')) + '</span><span class="lg st-no_show">' + esc(m('s_no_show')) + '</span><span class="lg st-held">' + esc(m('s_held')) + '</span></div>' +
      '<div class="sc-wrap" id="scWrap"></div></div>' +
      '<details class="card sc-cal" id="scCal"><summary><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/></svg>' + esc(m('cal_h')) + '</summary><div id="scCalBody"><p class="muted">' + esc(m('loading')) + '</p></div></details>' +
      '<div class="sc-drawer" id="scDrawer" hidden><div class="sc-back" data-close></div><aside class="sc-panel" role="dialog" aria-modal="true" aria-labelledby="scdH"><button class="sc-x" type="button" data-close aria-label="' + esc(m('close')) + '"><span aria-hidden="true">×</span><span class="sc-x-l">' + esc(m('close')) + '</span></button><div id="scdBody"></div></aside></div>';
    $('#scDoc').value = docF;
    $('#scDoc').addEventListener('change', function () { docF = this.value; load(); });
    $('#scOff').addEventListener('change', function () { showOff = this.checked; render(); });
    $('#scCal').addEventListener('toggle', function () { if (this.open) calCard(false); });
    if (!p.dataset.wired) {
      p.dataset.wired = '1';
      p.addEventListener('click', onClick);
      document.addEventListener('keydown', function (e) { var d = $('#scDrawer'); if (e.key === 'Escape' && d && !d.hidden) closeDrawer(); });
      /* swipe left/right on the day or list view to change day (mirrored in Arabic) */
      var sx = null, sy = 0;
      p.addEventListener('touchstart', function (e) { var w = $('#scWrap'); sx = (mode !== 'week' && e.touches.length === 1 && w && w.contains(e.target)) ? e.touches[0].clientX : null; sy = e.touches[0].clientY; }, { passive: true });
      p.addEventListener('touchend', function (e) {
        if (sx == null) return;
        var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy; sx = null;
        if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
        var g = dx < 0 ? 1 : -1; if (AR()) g = -g;
        cur = addDays(cur, g * nDays()); load();
      }, { passive: true });
      window.addEventListener('popstate', function () { if (pushed) { pushed = false; var d = $('#scDrawer'); if (d && !d.hidden) closeDrawer(true); } });
    }
    if (A.applyRole) A.applyRole();
  }

  function load() {
    var s = startDay(), q = sb.from('bookings').select('*').gte('starts_at', cairoStart(s)).lt('starts_at', cairoStart(addDays(s, nDays()))).order('starts_at');
    if (docF) q = q.eq('doctor_id', docF);
    return Promise.all([q, sb.from('settings').select('value').eq('key', 'schedule').maybeSingle()]).then(function (r) {
      if (r[0].error) return A.fail(r[0].error);
      list = r[0].data || [];
      var v = (r[1].data && r[1].data.value) || {};
      sched = { days: v.days || (window.BE_DEFAULTS || {}).schedule || {}, closed: v.closed || [], video: Array.isArray(v.video) ? v.video : [] };
      render();
      if (openId) { var b = byId(openId); if (b && !$('#scDrawer').hidden && !$('#scdBody').contains(document.activeElement)) drawer(b); }
    });
  }
  function byId(id) { return list.filter(function (b) { return b.id === +id; })[0]; }

  function render() {
    var s = startDay(), n = nDays(), days = [], i, lo = 24 * 60, hi = 0, today = dayStr();
    for (i = 0; i < n; i++) days.push(addDays(s, i));
    var shown = list.filter(function (b) { return showOff || b.status !== 'cancelled'; });
    if (mode === 'list') return renderList(days, shown, today);
    days.forEach(function (d) { var sh = visibleShift(d); if (sh) { lo = Math.min(lo, hm(sh.from)); hi = Math.max(hi, hm(sh.to)); } vidShifts(d).forEach(function (x) { lo = Math.min(lo, hm(x.from)); hi = Math.max(hi, hm(x.to)); }); });
    shown.forEach(function (b) { lo = Math.min(lo, minsOf(b.starts_at)); hi = Math.max(hi, minsOf(b.ends_at) || 24 * 60); });
    if (hi <= lo) { lo = 15 * 60; hi = 21 * 60; }
    lo = Math.max(0, Math.floor(lo / 60) * 60 - 60); hi = Math.min(24 * 60, Math.ceil(hi / 60) * 60 + 60);
    var H = (hi - lo) * PPM, hours = '', gutter = '';
    for (i = lo; i <= hi; i += 60) { hours += '<div class="sc-hr" style="top:' + ((i - lo) * PPM) + 'px"></div>'; if (i < hi) gutter += '<span style="top:' + ((i - lo) * PPM) + 'px">' + esc(fHour(i)) + '</span>'; }
    var cols = days.map(function (d) {
      var sh = visibleShift(d), cl = sh && closedOn(d, sh.id), inner = hours;
      vidShifts(d).forEach(function (x) { inner += '<div class="sc-shift vid ' + x.id + '" style="top:' + ((hm(x.from) - lo) * PPM) + 'px;height:' + ((hm(x.to) - hm(x.from)) * PPM) + 'px"><span>' + esc(m('video') + ' · ' + m(x.id)) + '</span></div>'; });
      if (sh) inner += '<div class="sc-shift ' + sh.id + (cl ? ' closed' : '') + '" style="top:' + ((hm(sh.from) - lo) * PPM) + 'px;height:' + ((hm(sh.to) - hm(sh.from)) * PPM) + 'px"><span>' + esc(cl ? m('closed') : m(sh.id)) + '</span></div>';
      shown.filter(function (b) { return dayStr(new Date(b.starts_at)) === d; }).forEach(function (b) {
        var t = minsOf(b.starts_at), len = Math.max(10, (Date.parse(b.ends_at) - Date.parse(b.starts_at)) / 60000);
        inner += '<button type="button" class="sc-ev ' + b.doctor_id + (isV(b.visit_type) ? ' vid' : '') + ' st-' + b.status + (b.id === openId ? ' on' : '') + '" data-id="' + b.id + '" style="top:' + ((t - lo) * PPM) + 'px;height:' + (len * PPM - 2) + 'px" title="' + esc(fTime(b.starts_at) + ' · ' + b.patient_name + ' · ' + typeName(b.visit_type) + ' · ' + m('s_' + b.status)) + '">' +
          '<b>' + esc(fTime(b.starts_at)) + '</b> ' + esc(b.patient_name) + '<small>' + esc(typeName(b.visit_type)) + (b.status !== 'confirmed' ? ' · ' + esc(m('s_' + b.status)) : '') + '</small></button>';
      });
      if (d === today) { var nm = minsOf(new Date().toISOString()); if (nm >= lo && nm <= hi) inner += '<div class="sc-now" style="top:' + ((nm - lo) * PPM) + 'px"></div>'; }
      var lbl = new Date(d + 'T12:00:00Z').toLocaleDateString(LOC(), { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'short' });
      return '<div class="sc-col' + (d === today ? ' is-today' : '') + (sh ? '' : ' is-off') + '"><div class="sc-dh">' + esc(lbl) + (sh ? '' : '<small>' + esc(m('off')) + '</small>') + '</div><div class="sc-body" style="height:' + H + 'px">' + inner + '</div></div>';
    }).join('');
    $('#scWrap').classList.remove('is-list');
    $('#scWrap').innerHTML = '<div class="sc-grid" style="--n:' + n + '"><div class="sc-gut"><div class="sc-dh"></div><div class="sc-body" style="height:' + H + 'px">' + gutter + '</div></div>' + cols + '</div>';
    head();
  }
  function head() { /* count, title and mode buttons, shared by the calendar and the list */
    var s = startDay(), n = nDays(), live = list.filter(function (b) { return b.status === 'confirmed' || b.status === 'done' || b.status === 'held'; }).length;
    var key = mode === 'week' ? 'n_week' : mode === 'list' ? 'n_list' : 'n_day';
    $('#scCount').textContent = (live === 1 && !AR() ? m(key).replace('visits', 'visit') : m(key)).replace('%n', live.toLocaleString(LOC()));
    var a = new Date(s + 'T12:00:00Z'), z = new Date(addDays(s, n - 1) + 'T12:00:00Z'), o = { timeZone: 'UTC', day: 'numeric', month: 'long' };
    $('#scTitle').textContent = n === 1 ? a.toLocaleDateString(LOC(), { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : a.toLocaleDateString(LOC(), o) + ' – ' + z.toLocaleDateString(LOC(), o);
    Array.prototype.forEach.call(document.querySelectorAll('#tab-schedule [data-mode]'), function (x) { x.classList.toggle('on', x.dataset.mode === mode); });
    if (!list.length) $('#scCount').textContent = m('none');
  }
  /* agenda: one card per visit, grouped by day; tap opens the same drawer */
  function renderList(days, shown, today) {
    var h = days.map(function (d) {
      var items = shown.filter(function (b) { return dayStr(new Date(b.starts_at)) === d; });
      if (!items.length) return '';
      var lbl = new Date(d + 'T12:00:00Z').toLocaleDateString(LOC(), { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long' });
      return '<h3 class="sc-lday' + (d === today ? ' is-today' : '') + '">' + esc(lbl) + (d === today ? ' · ' + esc(m('today')) : '') + '</h3>' + items.map(function (b) {
        var first = String(b.patient_name || '').trim().split(/\s+/)[0];
        return '<button type="button" class="sc-li ' + b.doctor_id + ' st-' + b.status + (b.id === openId ? ' on' : '') + '" data-id="' + b.id + '">' +
          '<span class="sc-li-t">' + esc(fTime(b.starts_at)) + '</span>' +
          '<span class="sc-li-m"><b>' + esc(first) + '</b><small>' + esc(typeName(b.visit_type) + ' · ' + m(b.doctor_id)) + '</small></span>' +
          '<span class="sc-li-s">' + (isV(b.visit_type) ? '<span class="pill sc-vb">' + esc(m('video')) + '</span>' : '') + '<span class="pill st-' + b.status + (b.status === 'confirmed' || b.status === 'done' ? '' : ' off') + '">' + esc(m('s_' + b.status)) + '</span></span></button>';
      }).join('');
    }).join('');
    $('#scWrap').classList.add('is-list');
    $('#scWrap').innerHTML = '<div class="sc-list">' + (h || '<p class="empty">' + esc(m('none')) + '</p>') + '</div>';
    head();
  }

  /* ---------- details drawer ---------- */
  function row(k, v) { return '<div class="scd-r"><span>' + esc(m(k)) + '</span><b>' + v + '</b></div>'; }
  function drawer(b, notice) {
    openId = b.id;
    var ed = mayEdit(b), live = b.status === 'confirmed', past = Date.parse(b.starts_at) <= Date.now() + 30 * 60000, phone = isPhone();
    var call = ed && live && isV(b.visit_type) && callUrl(b) ? '<div class="scd-call"><a class="btn" target="_blank" rel="noopener" href="' + esc(callUrl(b)) + '">' + esc(m('start_call')) + '</a><p class="muted small">' + esc(m('call_tip')) + '</p></div>' : '';
    var h = '<h2 id="scdH">' + esc(b.patient_name) + '</h2><p class="muted small"><span class="pill st-' + b.status + '">' + esc(m('s_' + b.status)) + '</span> ' + (b.paid_at ? '<span class="pill st-done">' + esc(m('paid')) + '</span>' : '') + '</p>' +
      (notice || '') + (phone ? call : '') + /* on a phone the call button comes first */
      row('when', esc(fWhen(b.starts_at))) + row('visit', esc(m(b.doctor_id) + ' · ' + typeName(b.visit_type))) +
      row('phone', '<a dir="ltr" href="tel:+2' + esc(b.phone) + '">' + esc(b.phone) + '</a>') +
      row('email', b.email ? '<a href="mailto:' + esc(b.email) + '">' + esc(b.email) + '</a>' : '<span class="muted">—</span>') +
      row('by', esc(b.source === 'team' ? m('by_team') : m('by_web'))) + (b.note && !ed ? row('note', esc(b.note)) : '');
    if (!ed) h += '<p class="muted small">' + esc(m('ro')) + '</p>';
    if (ed && live) {
      if (!phone) h += call;
      h += '<div class="scd-acts">' + waBtn(b, 'remind', m('wa_remind')) + (past ? '<button class="btn sm" type="button" data-st="done">' + esc(m('done')) + '</button><button class="btn sm ghost" type="button" data-st="no_show">' + esc(m('missed')) + '</button>' : '') + '</div>';
      h += '<form id="scEdit" class="scd-form"><h3>' + esc(m('edit_h')) + '</h3>' +
        '<label><span>' + esc(m('day_l')) + '</span><input type="date" name="day" required value="' + esc(dayStr(new Date(b.starts_at))) + '" min="' + esc(dayStr()) + '"></label>' +
        '<label><span>' + esc(m('type_l')) + '</span><select name="type">' + ['clinic_first', 'clinic_followup', 'video_first', 'video_followup'].map(function (t) { return '<option value="' + t + '"' + (b.visit_type === t ? ' selected' : '') + '>' + esc(typeName(t)) + '</option>'; }).join('') + '</select></label>' +
        '<label><span>' + esc(m('time_l')) + '</span><select name="slot" required><option value="">' + esc(m('loading')) + '</option></select></label>' +
        '<label><span>' + esc(m('note')) + '</span><textarea name="note" rows="2" maxlength="500">' + esc(b.note || '') + '</textarea></label>' +
        '<div class="actions"><button class="btn" type="submit">' + esc(m('save')) + '</button><span class="form-msg" id="scMsg" role="status"></span></div></form>' +
        '<div class="scd-foot"><button class="btn sm danger" type="button" data-st="cancelled">' + esc(m('cancel')) + '</button></div>';
    } else if (ed && (b.status === 'done' || b.status === 'no_show')) {
      h += '<div class="scd-acts"><button class="btn sm ghost" type="button" data-st="confirmed">' + esc(m('undo')) + '</button></div>';
    } else if (ed && b.status === 'cancelled') {
      h += '<div class="scd-acts">' + waBtn(b, 'cancel', m('wa_cancel')) + '</div>';
    }
    if (b.status !== 'held') h += '<section class="scd-ai" id="scdAi"><h3>' + esc(m('ai_h')) + '</h3><p class="muted small">' + esc(m('loading')) + '</p></section>';
    $('#scdBody').innerHTML = h;
    if ($('#scDrawer').hidden && phone) { try { history.pushState({ scd: b.id }, ''); pushed = true; } catch (e) {} } /* phone Back button closes the visit */
    $('#scDrawer').hidden = false; document.body.classList.add('sc-lock');
    if (b.status !== 'held') aiBox(b, ed);
    var f = $('#scEdit');
    if (f) {
      f.day.addEventListener('change', function () { slots(b); });
      f.type.addEventListener('change', function () { slots(b); });
      f.addEventListener('submit', function (e) { e.preventDefault(); save(b); });
      slots(b);
    }
    render();
  }

  /* ---------- files and AI report for one visit (Edge Function "visit-ai") ---------- */
  var aiPoll = null;
  function vai(body) {
    return sb.auth.getSession().then(function (s) {
      var at = s && s.data && s.data.session ? s.data.session.access_token : '';
      return fetch(A.url + '/functions/v1/visit-ai', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: A.key, Authorization: 'Bearer ' + at }, body: JSON.stringify(body) });
    }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw new Error(j.error || ('error ' + r.status)); return j; }); });
  }
  function shrink(file) {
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
  function sendFile(id, file, kind) {
    return (kind === 'audio' ? Promise.resolve(file) : shrink(file)).then(function (f) {
      return vai({ action: 'upload_url', id: id, name: f.name, mime: f.type || 'application/octet-stream', size: f.size, kind: kind }).then(function (u) {
        return fetch(u.url, { method: 'PUT', headers: { 'Content-Type': u.mime, apikey: A.key }, body: f }).then(function (r) {
          if (!r.ok) throw new Error('upload ' + r.status);
          return vai({ action: 'uploaded', id: id, path: u.path, name: u.name, mime: u.mime, kind: u.kind });
        });
      });
    });
  }
  function md(t) {  /* the report: headings, bullets and bold only; everything escaped */
    var out = '', ul = false;
    String(t || '').split('\n').forEach(function (l) {
      l = l.replace(/^\s*>\s?/, '');  /* quoted lines (the Arabic draft) show as plain text */
      var h = /^#{1,4}\s+(.*)$/.exec(l), li = /^\s*[-*]\s+(.*)$/.exec(l), il = function (x) { return esc(x).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); };
      if (!li && ul) { out += '</ul>'; ul = false; }
      if (h) out += '<h4>' + il(h[1]) + '</h4>';
      else if (li) { if (!ul) { out += '<ul>'; ul = true; } out += '<li dir="auto">' + il(li[1]) + '</li>'; }
      else if (l.trim()) out += '<p dir="auto">' + il(l) + '</p>';
    });
    return out + (ul ? '</ul>' : '');
  }
  var kb = function (n) { return n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'; };
  function aiBox(b, ed) {
    clearTimeout(aiPoll);
    var box = $('#scdAi'); if (!box) return;
    vai({ action: 'list', id: b.id }).then(function (j) {
      box = $('#scdAi'); if (!box || openId !== b.id) return;
      var files = j.files || [], reps = j.reports || [], audio = files.filter(function (f) { return f.kind === 'audio'; });
      var busy = reps.some(function (r) { return /^(queued|transcribing|transcribed|writing)$/.test(r.status); });
      var h = '<h3>' + esc(m('ai_h')) + '</h3>';
      if (!j.ai || !j.ai.claude) h += '<p class="scd-ai-note">' + esc(m('ai_setup')) + '</p>';
      else if (!j.ai.speech) h += '<p class="muted small">' + esc(m('ai_setup_s')) + '</p>';
      h += '<p class="small"><b>' + esc(m('ai_files')) + '</b></p>' + (files.length ? '<ul class="scd-files">' + files.map(function (f) {
        return '<li><span class="pill">' + esc(m('k_' + f.kind)) + '</span> ' + (f.url ? '<a target="_blank" rel="noopener" href="' + esc(f.url) + '">' + esc(f.name) + '</a>' : esc(f.name)) +
          ' <span class="muted small">' + esc((f.uploaded_by === 'patient' ? m('ai_by_p') : m('ai_by_s')) + (f.size ? ' · ' + kb(f.size) : '')) + '</span>' +
          (ed ? ' <button type="button" class="linkbtn" data-fdel="' + f.id + '">' + esc(m('ai_del')) + '</button>' : '') + '</li>';
      }).join('') + '</ul>' : '<p class="muted small">' + esc(m('ai_none')) + '</p>');
      if (ed) h += '<div class="scd-up"><select id="aiKind" aria-label="' + esc(m('ai_kind')) + '">' + ['xray', 'lab', 'report', 'photo', 'other', 'audio'].map(function (k) { return '<option value="' + k + '">' + esc(m('k_' + k)) + '</option>'; }).join('') + '</select>' +
        '<label class="btn sm ghost">' + esc(m('ai_add')) + '<input type="file" id="aiFile" multiple hidden accept="image/*,application/pdf"></label>' +
        '<label class="btn sm ghost scd-cam" id="aiCamL"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/></svg>' + esc(m('ai_cam')) + '<input type="file" id="aiCam" hidden accept="image/*" capture="environment"></label><span class="small" id="aiUpMsg" role="status"></span></div>';
      if (ed && j.ai && j.ai.claude) h += '<div class="scd-make"><p class="small"><b>' + esc(m('ai_make_h')) + '</b></p><p class="muted small">' + esc(m('ai_make_p')) + '</p>' +
        '<label><span class="small">' + esc(m('ai_rec')) + '</span><select id="aiRec"><option value="">' + esc(m('ai_rec_none')) + '</option>' + audio.slice().reverse().map(function (f) { return '<option value="' + f.id + '">' + esc(f.name) + '</option>'; }).join('') + '</select></label>' +
        '<label><span class="small">' + esc(m('ai_notes')) + '</span><textarea id="aiNotes" rows="2" maxlength="8000"></textarea></label>' +
        '<div class="actions"><button type="button" class="btn sm" id="aiGo"' + (busy ? ' disabled' : '') + '>' + esc(reps.length ? m('ai_again') : m('ai_go')) + '</button><span class="form-msg small" id="aiMsg" role="status"></span></div></div>';
      reps.forEach(function (r) {
        h += '<article class="scd-rep" data-rep="' + r.id + '"><p class="muted small">' + esc(fWhen(r.created_at)) + '</p>';
        if (r.status === 'done') {
          h += '<p class="scd-ai-warn">' + esc(m('ai_warn')) + '</p><div class="scd-md">' + md(r.report) + '</div>' +
            '<p class="muted small">' + esc((r.emailed_to ? m('ai_mailed').replace('%e', r.emailed_to) : m('ai_notmailed')) + (r.model ? ' · ' + r.model : '')) + '</p>' +
            '<div class="scd-acts"><button type="button" class="btn sm ghost" data-copy="' + r.id + '">' + esc(m('ai_copy')) + '</button>' + (ed ? '<button type="button" class="btn sm ghost" data-retry="' + r.id + '">' + esc(m('ai_again')) + '</button>' : '') + '</div>';
          if (r.transcript) h += '<details class="scd-tr"><summary class="small">' + esc(m('ai_tr')) + '</summary><pre dir="auto">' + esc(r.transcript) + '</pre></details>';
        } else if (r.status === 'error') {
          h += '<p class="scd-ai-note"><b>' + esc(m('ai_err')) + ':</b> ' + esc(r.error || '') + '</p>' + (ed ? '<button type="button" class="btn sm ghost" data-retry="' + r.id + '">' + esc(m('ai_retry')) + '</button>' : '');
        } else {
          h += '<p class="scd-busy"><span class="spin" aria-hidden="true"></span>' + esc(m({ queued: 'ai_busy_q', transcribing: 'ai_busy_t', transcribed: 'ai_busy_t2', writing: 'ai_busy_w' }[r.status])) + '</p>';
          if (ed && Date.now() - Date.parse(r.updated_at) > 8 * 60000) h += '<button type="button" class="btn sm ghost" data-retry="' + r.id + '">' + esc(m('ai_retry')) + '</button>';
        }
        h += '</article>';
      });
      box.innerHTML = h;
      box.onclick = function (e) {
        var t = e.target, d = t.closest('[data-fdel]'), rt = t.closest('[data-retry]'), cp = t.closest('[data-copy]');
        if (d && confirm(m('ai_del_q'))) { d.disabled = true; vai({ action: 'delete', id: b.id, file: +d.dataset.fdel }).then(function () { aiBox(b, ed); }, function (er) { alert(er.message); d.disabled = false; }); }
        if (rt) { rt.disabled = true; vai({ action: 'retry', id: b.id, report: +rt.dataset.retry }).then(function () { aiBox(b, ed); }, function (er) { alert(er.message); rt.disabled = false; }); }
        if (cp) { var rr = reps.filter(function (x) { return x.id === +cp.dataset.copy; })[0]; try { navigator.clipboard.writeText(rr.report); cp.textContent = m('ai_copied'); } catch (er) {} }
      };
      var kind = $('#aiKind'), fin = $('#aiFile'), cam = $('#aiCam');
      if (kind) kind.onchange = function () { fin.accept = this.value === 'audio' ? 'audio/*,video/*' : 'image/*,application/pdf'; $('#aiCamL').hidden = this.value === 'audio'; };
      var upload = function () { /* "Add files" and "Take photo" share the same shrink + sendFile flow */
        var fs = Array.prototype.slice.call(this.files || []), k = kind.value, msg = $('#aiUpMsg'), bad = [];
        if (!fs.length) return; msg.textContent = m('ai_up');
        if (this === cam && k === 'audio') k = 'xray';
        fs.reduce(function (p, f) { return p.then(function () { return sendFile(b.id, f, k).catch(function (er) { bad.push(f.name + ': ' + er.message); }); }); }, Promise.resolve())
          .then(function () { if (bad.length) alert(bad.join('\n')); aiBox(b, ed); });
      };
      if (fin) fin.onchange = upload;
      if (cam) cam.onchange = upload;
      var go = $('#aiGo');
      if (go) go.onclick = function () {
        go.disabled = true; $('#aiMsg').textContent = '';
        vai({ action: 'report', id: b.id, audio: $('#aiRec').value || null, notes: $('#aiNotes').value }).then(function () { aiBox(b, ed); }, function (er) { $('#aiMsg').textContent = er.message; go.disabled = false; });
      };
      if (busy) aiPoll = setTimeout(function () { if (openId === b.id && !$('#scDrawer').hidden) aiBox(b, ed); }, 6000);
    }).catch(function (er) { box = $('#scdAi'); if (box) box.innerHTML = '<h3>' + esc(m('ai_h')) + '</h3><p class="muted small">' + esc(er.message) + '</p>'; });
  }
  var pushed = false;
  function closeDrawer(fromPop) {
    if (pushed && !fromPop) { pushed = false; try { history.back(); } catch (e) {} }
    $('#scDrawer').hidden = true; document.body.classList.remove('sc-lock'); openId = null; render();
  }

  function slots(b) {
    var f = $('#scEdit'); if (!f) return;
    var sel = f.slot, day = f.day.value, type = f.type.value;
    sel.innerHTML = '<option value="">' + esc(m('loading')) + '</option>';
    if (!day) return;
    sb.rpc('team_free_times', { p_doctor: b.doctor_id, p_type: type, p_day: day, p_exclude: b.id }).then(function (r) {
      if (r.error) { sel.innerHTML = '<option value="">—</option>'; return A.fail(r.error); }
      var times = (r.data || []).map(function (x) { return typeof x === 'string' ? x : x.team_free_times; });
      var curT = new Date(b.starts_at).getTime();
      sel.innerHTML = times.length ? times.map(function (t) { var same = new Date(t).getTime() === curT; return '<option value="' + esc(t) + '"' + (same ? ' selected' : '') + '>' + esc(fTime(t)) + (same ? ' ' + esc(m('cur')) : '') + '</option>'; }).join('') : '<option value="">' + esc(m('no_free')) + '</option>';
    });
  }

  function save(b) {
    var f = $('#scEdit'), msg = $('#scMsg');
    if (!f.slot.value) { msg.className = 'form-msg err'; msg.textContent = m('no_free'); return; }
    var start = new Date(f.slot.value).toISOString(), note = f.note.value.trim();
    if (start === new Date(b.starts_at).toISOString() && f.type.value === b.visit_type && note === (b.note || '')) { msg.className = 'form-msg'; msg.textContent = m('nothing'); return; }
    f.querySelector('button[type=submit]').disabled = true;
    sb.rpc('team_booking_edit', { p_id: b.id, p_start: start, p_type: f.type.value, p_note: note }).then(function (r) {
      f.querySelector('button[type=submit]').disabled = false;
      if (r.error) { msg.className = 'form-msg err'; msg.textContent = r.error.message; return slots(b); }
      var res = r.data || {}, kind = res.moved ? 'moved' : 'changed';
      var after = function (sent) {
        load().then(function () {
          var nb = byId(b.id) || b;
          var note2 = res.changed ? '<div class="scd-note">' + esc(sent ? m('emailed') : (res.has_email ? m('saved') : m('no_email'))) + '<div>' + waBtn(nb, kind, m('wa_update')) + '</div></div>' : '<div class="scd-note">' + esc(m('saved')) + '</div>';
          drawer(nb, note2);
        });
      };
      if (res.changed && res.has_email) mail(res.token, kind).then(function (x) { after(!!(x && x.sent)); }); else after(false);
    });
  }

  function setStatus(b, st) {
    if (st === 'cancelled' && !confirm(m('cancel_q').replace('%s', b.patient_name))) return;
    sb.rpc('team_booking_status', { p_id: b.id, p_status: st }).then(function (r) {
      if (r.error) return A.fail(r.error);
      var after = function (sent) {
        load().then(function () {
          var nb = byId(b.id) || b;
          drawer(nb, st === 'cancelled' ? '<div class="scd-note">' + esc(sent ? m('emailed') : (b.email ? m('saved') : m('no_email'))) + '</div>' : '');
          A.toast(m('saved'));
        });
      };
      if (st === 'cancelled' && b.email) mail(b.token, 'cancel').then(function (x) { after(!!(x && x.sent)); }); else after(false);
    });
  }

  function onClick(e) {
    var t = e.target;
    var ev = t.closest('.sc-ev,.sc-li'); if (ev) { var b = byId(ev.dataset.id); if (b) drawer(b); return; }
    if (t.closest('[data-close]')) return closeDrawer();
    var go = t.closest('[data-go]');
    if (go) { var g = +go.dataset.go; cur = g === 0 ? dayStr() : addDays(cur, g * nDays()); load(); return; }
    var md = t.closest('[data-mode]'); if (md) { mode = md.dataset.mode; load(); return; }
    var st = t.closest('button[data-st]'); if (st && openId) { var bb = byId(openId); if (bb) setStatus(bb, st.dataset.st); }
  }

  /* ---------- phone calendar link ---------- */
  function calCard(fresh) {
    var box = $('#scCalBody'); if (!box) return;
    sb.rpc('my_calendar_token', { p_new: !!fresh }).then(function (r) {
      if (r.error || !r.data) { box.innerHTML = '<p class="form-msg err">' + esc((r.error && r.error.message) || 'error') + '</p>'; return; }
      var https = A.url + '/functions/v1/calendar?t=' + r.data, webcal = https.replace(/^https:/, 'webcal:');
      box.innerHTML = '<p class="muted">' + esc(m('cal_p')) + '</p>' +
        '<div class="sc-cal-acts"><a class="btn sm" target="_blank" rel="noopener" href="' + esc('https://calendar.google.com/calendar/r?cid=' + encodeURIComponent(webcal)) + '">' + esc(m('cal_g')) + '</a>' +
        '<a class="btn sm ghost" href="' + esc(webcal) + '">' + esc(m('cal_a')) + '</a></div>' +
        '<div class="sc-cal-link"><input type="text" readonly dir="ltr" value="' + esc(https) + '" aria-label="' + esc(m('cal_h')) + '"><button class="btn sm ghost" type="button" id="scCalCopy">' + esc(m('cal_copy')) + '</button></div>' +
        '<p class="muted small">' + esc(m('cal_note')) + '</p><button class="link small" type="button" id="scCalNew">' + esc(m('cal_new')) + '</button>';
      $('#scCalCopy').addEventListener('click', function () {
        var inp = box.querySelector('input'); inp.select();
        (navigator.clipboard ? navigator.clipboard.writeText(https) : Promise.reject()).catch(function () { document.execCommand('copy'); }).then(function () { A.toast(m('cal_copied')); });
      });
      $('#scCalNew').addEventListener('click', function () { if (confirm(m('cal_new_q'))) calCard(true); });
    });
  }

  /* ---------- open one visit from a calendar link: /admin/#visit=123 ---------- */
  var wantVisit = (/[#&]visit=(\d+)/.exec(location.hash) || [])[1] || null;
  function openWanted() {
    if (!wantVisit) return;
    var id = +wantVisit; wantVisit = null;
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    sb.from('bookings').select('*').eq('id', id).maybeSingle().then(function (r) {
      if (!r.data) return A.toast(m('not_found'), true);
      cur = dayStr(new Date(r.data.starts_at)); if (docF && docF !== r.data.doctor_id) { docF = ''; var s = $('#scDoc'); if (s) s.value = ''; }
      if (r.data.status === 'cancelled') { showOff = true; var o = $('#scOff'); if (o) o.checked = true; }
      load().then(function () { var b = byId(id); if (b) drawer(b); });
    });
  }

  /* ---------- wiring ---------- */
  function activate() {
    if (!built) { build(); built = true; }
    sb.rpc('my_doctor').then(function (r) { myDoc = (r && r.data) || null; if (wantVisit) openWanted(); else load(); });
    clearInterval(timer);
    timer = setInterval(function () { if (!$('#tab-schedule').hidden && document.visibilityState === 'visible') load(); }, 60000);
  }
  var btn = $('.tabs button[data-tab=schedule]');
  if (btn) btn.addEventListener('click', activate);
  /* Today / Bookings: tap a patient name to open that visit here */
  /* leaving the Schedule tab closes an open visit (it lives inside the tab, and locks page scroll on phones) */
  Array.prototype.forEach.call(document.querySelectorAll('.tabs button'), function (x) {
    if (x !== btn) x.addEventListener('click', function () { var d = $('#scDrawer'); if (d && !d.hidden) closeDrawer(); });
  });
  A.openVisit = function (id) { if (!btn) return; wantVisit = String(id); if (btn.classList.contains('on')) activate(); else btn.click(); };
  document.addEventListener('be:role', function () {
    if ((A.role() === 'doctor' || wantVisit) && btn) btn.click();
    else if (btn && btn.classList.contains('on')) activate();
  });
  var langNow = document.documentElement.lang;
  new MutationObserver(function () {
    if (document.documentElement.lang === langNow || !built) return;
    langNow = document.documentElement.lang; build();
    if (!$('#tab-schedule').hidden) load();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
