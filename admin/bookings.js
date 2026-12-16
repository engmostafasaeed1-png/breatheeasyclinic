/* Breathe Easy — admin console: Today, Bookings and booking rules (Phase 1).
   Uses the console's Supabase client (window.BE_ADMIN). The database decides who sees and changes what. */
(function () {
  'use strict';
  var A = window.BE_ADMIN; if (!A || !A.sb) return;
  var sb = A.sb, TZ = 'Africa/Cairo';
  var $ = function (q, el) { return (el || document).querySelector(q); };
  var $$ = function (q, el) { return Array.prototype.slice.call((el || document).querySelectorAll(q)); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var AR = function () { return document.documentElement.lang === 'ar'; };

  var M = {
    en: {
      today_h: 'Today', today_p: 'Clinic visits booked for today, by doctor. Mark each visit as done or missed after the patient leaves.',
      bk_h: 'Bookings', bk_p: 'All visits booked online or by the team. Patients pay at the clinic.',
      from: 'From', to: 'To', doctor: 'Doctor', all: 'All', status: 'Status', search: 'Search name or phone', show: 'Show',
      time: 'Time', date: 'Date', patient: 'Patient', phone: 'Phone', visit: 'Visit', note: 'Note', actions: '',
      first: 'New consultation', fu: 'Follow-up', vfirst: 'Video · New consultation', vfu: 'Video · Follow-up', wael: 'Dr. Wael', hedya: 'Dr. Hedya',
      s_confirmed: 'Booked', s_done: 'Done', s_no_show: 'Missed', s_cancelled: 'Cancelled', s_held: 'Pending',
      a_done: 'Done', a_no: 'Missed', a_cancel: 'Cancel', a_undo: 'Undo', cancel_q: 'Cancel this visit for %s? If they gave an email they get a cancellation email; please also call them.',
      none_today: 'No visits booked for today.', none: 'No bookings match.', n_today: '%n visits today', n_week: '%n in the next 7 days',
      by_web: 'online', by_team: 'by team',
      add_h: 'Add a booking (phone or walk-in)', add_p: 'For patients who call or come in. The time must be free in the weekly schedule.',
      type: 'Visit type', day: 'Day', slot: 'Time', pick_day: 'Pick a day', no_slots: 'No free times that day', name: 'Patient name', email: 'Email (optional)',
      add: 'Add booking', added: 'Booking added', saved: 'Saved',
      rules_h: 'Online booking rules', rules_p: 'Only admins can change these. Turn online booking on when both doctors are ready.',
      r_on: 'Patients can book online on the website', r_first: 'New consultation (minutes)', r_fu: 'Follow-up (minutes)', r_buf: 'Gap between visits (minutes)',
      r_notice: 'Earliest booking (hours ahead)', r_days: 'Latest booking (days ahead)', r_cancel: 'Patients may cancel until (hours before)',
      r_move: 'Patients may move once until (hours before)', r_max: 'Upcoming bookings per phone number', save: 'Save rules',
      link: 'Booking page', open: 'Open', copy_link: 'Patient link',
      pay_h: 'Online payment (Paymob)', pay_p: 'Leave a price empty to keep paying at the clinic. Patients who book online then pay by card or wallet, and the time is held for them until they pay.', pay_on: 'Take payment online when booking', price_first: 'New consultation price (EGP)', price_fu: 'Follow-up price (EGP)', hold: 'Hold the time while paying (minutes)', pay_save: 'Save payment settings', gw_ok: 'Paymob is connected', gw_no: 'Paymob is not connected yet: the keys must be added in Supabase first. Payments cannot be switched on until then.', paid: 'paid', s_held_x: 'Waiting for payment'
    },
    ar: {
      today_h: 'اليوم', today_p: 'مواعيد الكشف المحجوزة اليوم لكل طبيب. سجّل كل زيارة كتمت أو لم يحضر بعد انتهائها.',
      bk_h: 'الحجوزات', bk_p: 'كل المواعيد المحجوزة عبر الموقع أو من الفريق. الدفع في العيادة.',
      from: 'من', to: 'إلى', doctor: 'الطبيب', all: 'الكل', status: 'الحالة', search: 'ابحث بالاسم أو الرقم', show: 'عرض',
      time: 'الوقت', date: 'التاريخ', patient: 'المريض', phone: 'الهاتف', visit: 'الزيارة', note: 'ملاحظة', actions: '',
      first: 'كشف جديد', fu: 'متابعة', vfirst: 'فيديو · كشف جديد', vfu: 'فيديو · متابعة', wael: 'د. وائل', hedya: 'د. هدية',
      s_confirmed: 'محجوز', s_done: 'تمت', s_no_show: 'لم يحضر', s_cancelled: 'ملغى', s_held: 'قيد التأكيد',
      a_done: 'تمت', a_no: 'لم يحضر', a_cancel: 'إلغاء', a_undo: 'تراجع', cancel_q: 'إلغاء موعد %s؟ إذا ترك بريدًا ستصله رسالة بالإلغاء، ويرجى الاتصال به أيضًا.',
      none_today: 'لا توجد مواعيد اليوم.', none: 'لا توجد حجوزات مطابقة.', n_today: '%n زيارة اليوم', n_week: '%n خلال ٧ أيام',
      by_web: 'عبر الموقع', by_team: 'من الفريق',
      add_h: 'إضافة حجز (بالهاتف أو حضور مباشر)', add_p: 'للمرضى الذين يتصلون أو يحضرون. يجب أن يكون الموعد متاحًا في الجدول الأسبوعي.',
      type: 'نوع الزيارة', day: 'اليوم', slot: 'الوقت', pick_day: 'اختر يومًا', no_slots: 'لا توجد مواعيد متاحة في هذا اليوم', name: 'اسم المريض', email: 'البريد (اختياري)',
      add: 'إضافة الحجز', added: 'تمت إضافة الحجز', saved: 'تم الحفظ',
      rules_h: 'قواعد الحجز عبر الإنترنت', rules_p: 'يغيّرها المسؤولون فقط. فعّل الحجز عبر الإنترنت عندما يكون الطبيبان جاهزين.',
      r_on: 'يمكن للمرضى الحجز عبر الموقع', r_first: 'كشف جديد (دقيقة)', r_fu: 'متابعة (دقيقة)', r_buf: 'فاصل بين المواعيد (دقيقة)',
      r_notice: 'أقرب حجز (ساعات مقدمًا)', r_days: 'أبعد حجز (أيام مقدمًا)', r_cancel: 'يمكن للمريض الإلغاء حتى (ساعات قبل الموعد)',
      r_move: 'يمكن للمريض تغيير الموعد مرة حتى (ساعات قبل الموعد)', r_max: 'أقصى حجوزات قادمة لكل رقم', save: 'حفظ القواعد',
      link: 'صفحة الحجز', open: 'فتح', copy_link: 'رابط المريض',
      pay_h: 'الدفع عبر الإنترنت (Paymob)', pay_p: 'اترك السعر فارغًا ليظل الدفع في العيادة. من يحجز عبر الموقع يدفع بالبطاقة أو المحفظة، ويُحجز له الموعد حتى يدفع.', pay_on: 'الدفع عبر الإنترنت عند الحجز', price_first: 'سعر الكشف الجديد (ج.م)', price_fu: 'سعر المتابعة (ج.م)', hold: 'مدة حجز الموعد أثناء الدفع (دقائق)', pay_save: 'حفظ إعدادات الدفع', gw_ok: 'Paymob متصل', gw_no: 'Paymob غير متصل بعد: يجب إضافة المفاتيح في Supabase أولًا، ولا يمكن تفعيل الدفع قبل ذلك.', paid: 'مدفوع', s_held_x: 'في انتظار الدفع'
    }
  };
  var m = function (k) { return M[AR() ? 'ar' : 'en'][k] || M.en[k] || k; };
  var LOC = function () { return AR() ? 'ar-EG' : 'en-GB'; };
  var fTime = function (iso) { return new Date(iso).toLocaleTimeString(LOC(), { timeZone: TZ, hour: 'numeric', minute: '2-digit', hour12: true }); };
  var fDate = function (iso) { return new Date(iso).toLocaleDateString(LOC(), { timeZone: TZ, weekday: 'short', day: 'numeric', month: 'short' }); };
  var dayStr = function (d) { return new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(d || new Date()); };
  function addDays(s, n) { var d = new Date(s + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  /* Cairo midnight of a YYYY-MM-DD day, as a UTC instant (handles Egypt's summer time) */
  function cairoStart(s) {
    var g = Date.parse(s + 'T00:00:00Z'), d = new Date(g);
    var off = Date.parse(d.toLocaleString('en-US', { timeZone: TZ })) - Date.parse(d.toLocaleString('en-US', { timeZone: 'UTC' }));
    return new Date(g - off).toISOString();
  }
  var can = function (r) { return A.can(r); };
  var myDoc = null;

  /* ---------- shared row rendering ---------- */
  function statusPill(b) { var on = b.status === 'confirmed' || b.status === 'done'; return '<span class="pill' + (on ? '' : ' off') + ' st-' + b.status + '">' + esc(b.status === 'held' ? m('s_held_x') : m('s_' + b.status)) + '</span>' + (b.paid_at ? ' <span class="pill st-done">' + esc(m('paid')) + ' ' + esc(String(Math.round(b.amount_cents / 100))) + '</span>' : ''); }
  function actions(b) {
    var mine = can('supervisor') || (myDoc && myDoc === b.doctor_id), h = '';
    var past = new Date(b.starts_at) <= new Date(Date.now() + 30 * 60000);
    if (b.status === 'confirmed') {
      if (mine && past) h += '<button class="btn sm" type="button" data-st="done" data-id="' + b.id + '">' + esc(m('a_done')) + '</button><button class="btn sm ghost" type="button" data-st="no_show" data-id="' + b.id + '">' + esc(m('a_no')) + '</button>';
      if (mine) h += '<button class="btn sm danger" type="button" data-st="cancelled" data-id="' + b.id + '" data-tok="' + esc(b.token) + '" data-em="' + (b.email ? 1 : '') + '" data-nm="' + esc(b.patient_name) + '">' + esc(m('a_cancel')) + '</button>';
    } else if ((b.status === 'done' || b.status === 'no_show') && mine) {
      h += '<button class="btn sm ghost" type="button" data-st="confirmed" data-id="' + b.id + '">' + esc(m('a_undo')) + '</button>';
    }
    return '<span class="bk-acts">' + h + '</span>';
  }
  function row(b, withDate) {
    /* td classes let the phone layout (admin.css) show each row as a card instead of a wide table */
    var name = A.openVisit ? '<button type="button" class="bk-open" data-open="' + b.id + '">' + esc(b.patient_name) + '</button>' : esc(b.patient_name);
    return '<tr class="' + (b.status === 'cancelled' ? 'is-off' : '') + '">' +
      (withDate ? '<td class="bk-d">' + esc(fDate(b.starts_at)) + '</td>' : '') +
      '<td class="n bk-t"><b>' + esc(fTime(b.starts_at)) + '</b></td>' +
      '<td class="bk-p">' + name + '<small class="muted bk-sub">' + esc(b.source === 'team' ? m('by_team') : m('by_web')) + (b.note ? ' · ' + esc(b.note) : '') + '</small></td>' +
      '<td class="bk-ph" dir="ltr"><a href="tel:+2' + esc(b.phone) + '">' + esc(b.phone) + '</a></td>' +
      '<td class="bk-v">' + esc(m(b.doctor_id)) + ' · ' + esc(m({ clinic_first: 'first', clinic_followup: 'fu', video_first: 'vfirst', video_followup: 'vfu' }[b.visit_type] || 'fu')) + '</td>' +
      '<td class="bk-s">' + statusPill(b) + '</td><td class="bk-a">' + actions(b) + '</td></tr>';
  }
  function head(withDate) {
    return '<thead><tr>' + (withDate ? '<th>' + esc(m('date')) + '</th>' : '') + '<th>' + esc(m('time')) + '</th><th>' + esc(m('patient')) + '</th><th>' + esc(m('phone')) + '</th><th>' + esc(m('visit')) + '</th><th>' + esc(m('status')) + '</th><th></th></tr></thead>';
  }
  function mail(token, kind) { fetch(A.url + '/functions/v1/booking-email', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: A.key }, body: JSON.stringify({ token: token, kind: kind }) }).catch(function () {}); }
  function onAction(e) {
    var o = e.target.closest('button[data-open]'); if (o && A.openVisit) { A.openVisit(+o.dataset.open); return; }
    var b = e.target.closest('button[data-st]'); if (!b) return;
    if (b.dataset.st === 'cancelled' && !confirm(m('cancel_q').replace('%s', b.dataset.nm || ''))) return;
    b.disabled = true;
    sb.rpc('team_booking_status', { p_id: +b.dataset.id, p_status: b.dataset.st }).then(function (r) {
      if (r.error) { b.disabled = false; return A.fail(r.error); }
      if (b.dataset.st === 'cancelled' && b.dataset.em) mail(b.dataset.tok, 'cancel');
      A.toast(m('saved')); loadToday(); if (!$('#tab-bookings').hidden) loadList();
    });
  }

  /* ---------- Today ---------- */
  function loadToday() {
    var t = dayStr(), host = $('#todayBody');
    if (!host) return;
    $('#todayDate').textContent = new Date().toLocaleDateString(LOC(), { timeZone: TZ, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    sb.from('bookings').select('*').gte('starts_at', cairoStart(t)).lt('starts_at', cairoStart(addDays(t, 8))).order('starts_at').then(function (r) {
      if (r.error) return A.fail(r.error);
      var all = r.data || [], end = cairoStart(addDays(t, 1));
      var today = all.filter(function (b) { return b.starts_at < end; });
      var live = function (b) { return b.status !== 'cancelled'; };
      $('#todayKpi').textContent = m('n_today').replace('%n', today.filter(live).length) + ' · ' + m('n_week').replace('%n', all.filter(live).length);
      if (!today.length) { host.innerHTML = '<p class="empty">' + esc(m('none_today')) + '</p>'; return; }
      host.innerHTML = ['wael', 'hedya'].map(function (d) {
        var list = today.filter(function (b) { return b.doctor_id === d; });
        if (!list.length) return '';
        return '<div class="card"><h2>' + esc(m(d)) + '</h2><div class="team-wrap"><table class="team-tbl bk-tbl">' + head(false) + '<tbody>' + list.map(function (b) { return row(b, false); }).join('') + '</tbody></table></div></div>';
      }).join('');
    });
  }

  /* ---------- Bookings list ---------- */
  function loadList() {
    var f = $('#bkFilter'); if (!f) return;
    if (!f.from.value) { f.from.value = dayStr(); f.to.value = addDays(dayStr(), 14); }
    var q = sb.from('bookings').select('*').gte('starts_at', cairoStart(f.from.value)).lt('starts_at', cairoStart(addDays(f.to.value || f.from.value, 1))).order('starts_at').limit(500);
    if (f.doctor.value) q = q.eq('doctor_id', f.doctor.value);
    if (f.status.value) q = q.eq('status', f.status.value);
    q.then(function (r) {
      if (r.error) return A.fail(r.error);
      var s = f.q.value.trim().toLowerCase(), rows = (r.data || []).filter(function (b) { return !s || b.patient_name.toLowerCase().indexOf(s) >= 0 || b.phone.indexOf(s.replace(/\D/g, '') || '~') >= 0; });
      $('#bkList').innerHTML = rows.length ? '<table class="team-tbl bk-tbl">' + head(true) + '<tbody>' + rows.map(function (b) { return row(b, true); }).join('') + '</tbody></table>' : '<p class="empty">' + esc(m('none')) + '</p>';
    });
  }

  /* ---------- add booking (team) ---------- */
  function loadAddSlots() {
    var f = $('#bkAdd'); if (!f) return;
    var sel = f.slot;
    if (!f.day.value) { sel.innerHTML = '<option value="">' + esc(m('pick_day')) + '</option>'; return; }
    sb.rpc('booking_slots', { p_doctor: f.doctor.value, p_type: f.type.value, p_from: f.day.value, p_days: 1 }).then(function (r) {
      if (r.error) return A.fail(r.error);
      var list = r.data || [];
      sel.innerHTML = list.length ? list.map(function (s) { return '<option value="' + esc(s.starts_at) + '">' + esc(fTime(s.starts_at)) + '</option>'; }).join('') : '<option value="">' + esc(m('no_slots')) + '</option>';
    });
  }

  /* ---------- rules ---------- */
  var RULES = ['len.clinic_first', 'len.clinic_followup', 'buffer_min', 'min_notice_hours', 'max_days', 'cancel_until_hours', 'reschedule_until_hours', 'max_active_per_phone'];
  var rulesVal = null, payVal = null, gwOk = false;
  function loadPay() {
    sb.from('settings').select('value').eq('key', 'payments').maybeSingle().then(function (r) {
      if (r.error) return A.fail(r.error);
      payVal = (r.data && r.data.value) || { enabled: false, hold_min: 10, price: {} };
      var f = $('#bkPayForm'), p = payVal.price || {};
      f.enabled.checked = !!payVal.enabled; f.hold_min.value = payVal.hold_min || 10;
      f.clinic_first.value = p.clinic_first == null ? '' : p.clinic_first; f.clinic_followup.value = p.clinic_followup == null ? '' : p.clinic_followup;
    });
    fetch(A.url + '/functions/v1/payment', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: A.key }, body: JSON.stringify({ status: true }) })
      .then(function (r) { return r.json(); }).then(function (r) { gwOk = !!(r && r.configured); })
      .catch(function () { gwOk = false; })
      .then(function () { var g = $('#bkGw'); if (g) { g.className = 'form-msg ' + (gwOk ? 'ok' : 'err'); g.textContent = gwOk ? m('gw_ok') + ' ✓' : m('gw_no'); } });
  }
  function loadRules() {
    sb.from('settings').select('value').eq('key', 'booking').maybeSingle().then(function (r) {
      if (r.error) return A.fail(r.error);
      rulesVal = (r.data && r.data.value) || {};
      var f = $('#bkRules'); f.enabled.checked = !!rulesVal.enabled;
      RULES.forEach(function (k) { var p = k.split('.'), v = p.length > 1 ? (rulesVal[p[0]] || {})[p[1]] : rulesVal[k]; f.elements[k].value = v == null ? '' : v; });
    });
  }

  /* ---------- build panels ---------- */
  function build() {
    var bt = $('#tab-today'); if (!bt) return;
    var url = location.origin + location.pathname.replace(/admin\/?.*$/, '') + (AR() ? 'ar/book/' : 'book/');
    bt.innerHTML = '<header class="ph"><div><h1>' + esc(m('today_h')) + '</h1><p class="muted">' + esc(m('today_p')) + '</p></div><div class="bk-today-meta"><b id="todayDate"></b><span class="muted small" id="todayKpi"></span></div></header><div id="todayBody" class="bk-stack"></div>';
    var docOpts = '<option value="wael">' + esc(m('wael')) + '</option><option value="hedya">' + esc(m('hedya')) + '</option>';
    var typeOpts = '<option value="clinic_first">' + esc(m('first')) + '</option><option value="clinic_followup">' + esc(m('fu')) + '</option><option value="video_first">' + esc(m('vfirst')) + '</option><option value="video_followup">' + esc(m('vfu')) + '</option>';
    $('#tab-bookings').innerHTML = '<header class="ph"><div><h1>' + esc(m('bk_h')) + '</h1><p class="muted">' + esc(m('bk_p')) + '</p></div><div class="acts"><a class="btn sm ghost" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(m('link')) + ' ↗</a></div></header>' +
      '<form class="card form bk-filter" id="bkFilter"><label><span>' + esc(m('from')) + '</span><input type="date" name="from"></label><label><span>' + esc(m('to')) + '</span><input type="date" name="to"></label>' +
      '<label><span>' + esc(m('doctor')) + '</span><select name="doctor"><option value="">' + esc(m('all')) + '</option>' + docOpts + '</select></label>' +
      '<label><span>' + esc(m('status')) + '</span><select name="status"><option value="">' + esc(m('all')) + '</option>' + ['confirmed', 'done', 'no_show', 'cancelled'].map(function (s) { return '<option value="' + s + '">' + esc(m('s_' + s)) + '</option>'; }).join('') + '</select></label>' +
      '<label class="bk-q"><span>' + esc(m('search')) + '</span><input type="search" name="q"></label><div class="team-go"><button class="btn" type="submit">' + esc(m('show')) + '</button></div></form>' +
      '<div class="card"><div class="team-wrap" id="bkList"></div></div>' +
      '<form class="card form need-sup" id="bkAdd"><h2>' + esc(m('add_h')) + '</h2><p class="muted small">' + esc(m('add_p')) + '</p><div class="bk-addgrid">' +
      '<label><span>' + esc(m('doctor')) + '</span><select name="doctor">' + docOpts + '</select></label>' +
      '<label><span>' + esc(m('type')) + '</span><select name="type">' + typeOpts + '</select></label>' +
      '<label><span>' + esc(m('day')) + '</span><input type="date" name="day" required></label>' +
      '<label><span>' + esc(m('slot')) + '</span><select name="slot" required><option value="">' + esc(m('pick_day')) + '</option></select></label>' +
      '<label><span>' + esc(m('name')) + '</span><input name="name" maxlength="80" required></label>' +
      '<label><span>' + esc(m('phone')) + '</span><input name="phone" type="tel" dir="ltr" maxlength="16" required placeholder="01XXXXXXXXX"></label>' +
      '<label><span>' + esc(m('email')) + '</span><input name="email" type="email" dir="ltr" maxlength="254"></label>' +
      '<label><span>' + esc(m('note')) + '</span><input name="note" maxlength="500"></label></div>' +
      '<div class="actions"><button class="btn" type="submit">' + esc(m('add')) + '</button><span class="form-msg" id="bkAddMsg" role="status"></span></div></form>' +
      '<form class="card form need-adm edit-adm" id="bkRules"><h2>' + esc(m('rules_h')) + '</h2><p class="muted small">' + esc(m('rules_p')) + '</p>' +
      '<label class="bk-check"><input type="checkbox" name="enabled"> <span>' + esc(m('r_on')) + '</span></label><div class="bk-addgrid">' +
      [['len.clinic_first', 'r_first', 5, 120], ['len.clinic_followup', 'r_fu', 5, 120], ['buffer_min', 'r_buf', 0, 60], ['min_notice_hours', 'r_notice', 0, 72], ['max_days', 'r_days', 1, 90], ['cancel_until_hours', 'r_cancel', 0, 72], ['reschedule_until_hours', 'r_move', 0, 72], ['max_active_per_phone', 'r_max', 1, 10]]
        .map(function (x) { return '<label><span>' + esc(m(x[1])) + '</span><input type="number" name="' + x[0] + '" min="' + x[2] + '" max="' + x[3] + '" step="1" required></label>'; }).join('') +
      '</div><div class="actions"><button class="btn" type="submit">' + esc(m('save')) + '</button><span class="form-msg" id="bkRulesMsg" role="status"></span></div></form>' +
      '<form class="card form need-adm edit-adm" id="bkPayForm"><h2>' + esc(m('pay_h')) + '</h2><p class="muted small">' + esc(m('pay_p')) + '</p><p class="form-msg" id="bkGw"></p>' +
      '<label class="bk-check"><input type="checkbox" name="enabled"> <span>' + esc(m('pay_on')) + '</span></label><div class="bk-addgrid">' +
      '<label><span>' + esc(m('price_first')) + '</span><input type="number" name="clinic_first" min="0" step="1" placeholder="—"></label>' +
      '<label><span>' + esc(m('price_fu')) + '</span><input type="number" name="clinic_followup" min="0" step="1" placeholder="—"></label>' +
      '<label><span>' + esc(m('hold')) + '</span><input type="number" name="hold_min" min="5" max="30" step="1" required></label>' +
      '</div><div class="actions"><button class="btn" type="submit">' + esc(m('pay_save')) + '</button><span class="form-msg" id="bkPayMsg" role="status"></span></div></form>';

    $('#tab-today').addEventListener('click', onAction);
    $('#bkList').addEventListener('click', onAction);
    $('#bkFilter').addEventListener('submit', function (e) { e.preventDefault(); loadList(); });
    var add = $('#bkAdd');
    ['doctor', 'type', 'day'].forEach(function (n) { add.elements[n].addEventListener('change', loadAddSlots); });
    add.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = $('#bkAddMsg'), btn = $('button[type=submit]', add);
      if (!add.slot.value) { msg.className = 'form-msg err'; msg.textContent = m('no_slots'); return; }
      btn.disabled = true; msg.className = 'form-msg'; msg.textContent = '';
      sb.rpc('booking_create', { p_doctor: add.doctor.value, p_type: add.type.value, p_start: add.slot.value, p_name: add.name.value.trim(), p_phone: add.phone.value, p_email: add.email.value.trim() || null, p_lang: AR() ? 'ar' : 'en', p_note: add.note.value.trim() || null })
        .then(function (r) {
          btn.disabled = false;
          if (r.error) { msg.className = 'form-msg err'; msg.textContent = r.error.message; return; }
          msg.className = 'form-msg ok'; msg.textContent = m('added') + ' ✓';
          if (r.data && r.data.email) mail(r.data.token, 'confirm');
          ['name', 'phone', 'email', 'note'].forEach(function (n) { add.elements[n].value = ''; });
          loadAddSlots(); loadList(); loadToday();
        });
    });
    $('#bkRules').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target, v = JSON.parse(JSON.stringify(rulesVal || {})); v.len = v.len || {};
      v.enabled = f.enabled.checked;
      RULES.forEach(function (k) { var n = parseInt(f.elements[k].value, 10), p = k.split('.'); if (p.length > 1) v[p[0]][p[1]] = n; else v[k] = n; });
      sb.from('settings').upsert({ key: 'booking', value: v, updated_at: new Date().toISOString() }).then(function (r) {
        var msg = $('#bkRulesMsg');
        if (r.error) { msg.className = 'form-msg err'; msg.textContent = r.error.message; return; }
        rulesVal = v; msg.className = 'form-msg ok'; msg.textContent = m('saved') + ' ✓'; A.toast(m('saved'));
      });
    });
    $('#bkPayForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target, v = JSON.parse(JSON.stringify(payVal || {})), msg = $('#bkPayMsg');
      if (f.enabled.checked && !gwOk) { msg.className = 'form-msg err'; msg.textContent = m('gw_no'); return; }
      var pv = function (n) { var x = f.elements[n].value.trim(); return x === '' ? null : Math.max(0, Math.round(+x)); };
      v.enabled = f.enabled.checked; v.provider = 'paymob'; v.currency = 'EGP'; v.hold_min = parseInt(f.hold_min.value, 10) || 10;
      v.price = { clinic_first: pv('clinic_first'), clinic_followup: pv('clinic_followup') };
      sb.from('settings').upsert({ key: 'payments', value: v, updated_at: new Date().toISOString() }).then(function (r) {
        if (r.error) { msg.className = 'form-msg err'; msg.textContent = r.error.message; return; }
        payVal = v; msg.className = 'form-msg ok'; msg.textContent = m('saved') + ' ✓'; A.toast(m('saved'));
      });
    });
    if (A.applyRole) A.applyRole();
  }

  var built = false, langNow = document.documentElement.lang;
  function init() {
    if (!built) { build(); built = true; }
    sb.rpc('my_doctor').then(function (r) { myDoc = (r && r.data) || null; });
  }
  function activate(tab) {
    if (tab === 'today') loadToday();
    if (tab === 'bookings') { loadList(); if (can('admin')) { loadRules(); loadPay(); } }
  }
  document.addEventListener('be:role', function () {
    init();
    if (A.role() === 'doctor') { /* doctors land on the Schedule tab (schedule.js) */ }
    else { var on = $('.tabs button.on'); if (on) activate(on.dataset.tab); }
  });
  $$('.tabs button[data-tab=today], .tabs button[data-tab=bookings]').forEach(function (b) { b.addEventListener('click', function () { activate(b.dataset.tab); }); });
  new MutationObserver(function () {
    if (document.documentElement.lang === langNow || !built) return;
    langNow = document.documentElement.lang; build();
    var on = $('.tabs button.on'); if (on) activate(on.dataset.tab);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
