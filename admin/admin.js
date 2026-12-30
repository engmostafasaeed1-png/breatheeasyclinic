/* Breathe Easy — admin console (Supabase). Only users listed in public.admins can use it;
   the database itself enforces that (row level security), not just this page. */
(function () {
  'use strict';
  var cfg = window.BE_SUPA || {}, DEF = window.BE_DEFAULTS || {};
  var $ = function (q, el) { return (el || document).querySelector(q); };
  var $$ = function (q, el) { return Array.prototype.slice.call((el || document).querySelectorAll(q)); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  /* ---------- language ---------- */
  var AR_T = {
    setup_h: 'لوحة التحكم غير متصلة بعد', setup_p: 'لم تتم إضافة رابط ومفتاح Supabase إلى الموقع بعد. بعد إضافتهما تصبح هذه الصفحة صفحة دخول المسؤول.',
    login_h: 'لوحة تحكم العيادة', send_link: 'أرسل لي رابط تسجيل الدخول', code_lbl: 'أو اكتب الكود المكوّن من ٦ أرقام من البريد', code_btn: 'دخول بالكود', use_pw: 'تسجيل الدخول بكلمة مرور بدلًا من ذلك', first_time: 'أول مرة؟ أنشئ حساب المسؤول', create_acc: 'إنشاء الحساب', back_login: 'لدي حساب بالفعل، تسجيل الدخول', login_p: 'سجّل الدخول بحساب المسؤول.', email: 'البريد الإلكتروني', password: 'كلمة المرور', sign_in: 'تسجيل الدخول',
    console: 'لوحة التحكم', tab_dash: 'الزوار', tab_today: 'اليوم', tab_bookings: 'الحجوزات', tab_news: 'شريط الأخبار', tab_photos: 'الصور', tab_settings: 'الإعدادات',
    view_site: 'عرض الموقع ↗', clinic_app: 'تطبيق العيادة (تجريبي) ↗', sign_out: 'تسجيل الخروج',
    dash_h: 'الزوار', dash_p: 'إحصاءات زيارات مجهولة الهوية من الموقع (بتوقيت القاهرة). زياراتك أنت من هذا الجهاز لا تُحتسب.',
    daily_h: 'الزوار يوميًا', show_table: 'عرض كجدول', pages_h: 'أكثر الصفحات زيارة', refs_h: 'من أين جاء الزوار', dev_h: 'الأجهزة', lang_h: 'اللغة',
    news_h: 'شريط الأخبار', news_p: 'الأخبار المفعّلة تتحرك في شريط أعلى الموقع لكل الزوار.',
    text_en: 'النص (إنجليزي)', text_ar: 'النص (عربي)', link: 'رابط (اختياري)', ends: 'إخفاء بعد تاريخ (اختياري)', order: 'الترتيب',
    show_now: 'إظهار على الموقع', save_news: 'حفظ الخبر', clear_form: 'تفريغ النموذج', news_list: 'كل الأخبار',
    photos_h: 'الصور', photos_p: 'الصور التي تضيفها تظهر في نهاية معرض الصور بالموقع. يتم تصغير الصور الكبيرة تلقائيًا.',
    choose_photo: 'اختر صورة', photo_hint: 'JPG أو PNG أو WebP', cap_en: 'التعليق (إنجليزي)', cap_ar: 'التعليق (عربي)', upload: 'رفع الصورة', photo_list: 'الصور المضافة',
    set_h: 'الإعدادات', set_p: 'تظهر التغييرات على الموقع خلال ثوانٍ. اترك الحقل فارغًا للإبقاء على القيمة الأصلية الظاهرة باللون الرمادي.',
    contact_h: 'التواصل', phone1: 'الهاتف ١', phone2: 'الهاتف ٢', whatsapp: 'رقم واتساب', social_h: 'التواصل الاجتماعي', addr_h: 'العنوان',
    addr1_en: 'سطر العنوان (إنجليزي)', addr1_ar: 'سطر العنوان (عربي)', addr2_en: 'الوصف والاتجاهات (إنجليزي)', addr2_ar: 'الوصف والاتجاهات (عربي)',
    map_url: 'رابط الخريطة (خرائط Google)', land_en: 'علامة مميزة (إنجليزي)', land_ar: 'علامة مميزة (عربي)', save_set: 'حفظ الإعدادات',
    set_note: 'أيام ومواعيد الأطباء في تبويب «الأطباء والمواعيد». نبذة الأطباء ونصوص الصفحات جزء من تصميم الموقع، اطلبها من مطوّر الموقع.',
    tab_hours: 'الأطباء والمواعيد', tab_ann: 'إعلان', tab_account: 'الحساب',
    act_h: 'ماذا فعل الزوار', act_p: 'الضغطات على أزرار الموقع. قد يضغط الشخص أكثر من مرة؛ الرقم الأصغر يوضح عدد الأشخاص المختلفين.',
    hours_h: 'الأطباء والمواعيد', hours_p: 'اختر الطبيب في كل يوم ومواعيد الكشف. يتحدّث جدول المواعيد وبطاقات الأطباء وحالة «مفتوح الآن» ومخطِّط الزيارة على الموقع خلال ثوانٍ.',
    week_h: 'الجدول الأسبوعي', closed_h: 'أيام إغلاق العيادة', closed_p: 'للإجازات الرسمية أو السفر أو المؤتمرات. تظهر هذه الأيام مغلقة على الموقع ولا تُحتسب في «مفتوح الآن» ولا في مخطِّط الزيارة.',
    add_date: 'إضافة التاريخ', save_hours: 'حفظ المواعيد', hours_reset: 'الرجوع للمواعيد الأصلية',
    ann_h: 'إعلان', ann_p: 'تنبيه مهم للزوار في نافذة منبثقة أو شريط مميز أعلى الموقع. يرى كل زائر النافذة مرة واحدة، وحفظ نص جديد يُظهرها من جديد.',
    ann_on: 'إظهار الإعلان على الموقع', ann_style: 'الشكل', ann_popup: 'نافذة منبثقة', ann_banner: 'شريط مميز', ann_start: 'يظهر من تاريخ (اختياري)', ann_end: 'يختفي بعد تاريخ (اختياري)',
    ann_title_en: 'العنوان (إنجليزي)', ann_title_ar: 'العنوان (عربي)', ann_text_en: 'الرسالة (إنجليزي)', ann_text_ar: 'الرسالة (عربي)',
    ann_btn_en: 'نص الزر (إنجليزي، اختياري)', ann_btn_ar: 'نص الزر (عربي، اختياري)', ann_link: 'رابط الزر', ann_save: 'حفظ الإعلان', ann_view: 'شاهده على الموقع ↗',
    acc_h: 'الحساب', acc_p: 'بيانات دخول المسؤول والأمان.', acc_info: 'حسابك', pw_h: 'تغيير كلمة المرور', pw_new: 'كلمة المرور الجديدة', pw_again: 'اكتبها مرة أخرى',
    pw_note: '١٠ أحرف على الأقل. استخدم كلمة مرور لا تستخدمها في مواقع أخرى.', pw_save: 'تغيير كلمة المرور', sec_h: 'الأجهزة المسجّل دخولها',
    sec_p: 'إذا سجّلت الدخول على جهاز مشترك أو مفقود، سجّل الخروج من كل الأجهزة. ستحتاج كلمة المرور للدخول مرة أخرى.', sign_all: 'تسجيل الخروج من كل الأجهزة',
    tab_subs: 'المشتركون', subs_h: 'المشتركون', subs_p: 'الأشخاص الذين اشتركوا في النشرة من الموقع. هذه القائمة تظهر لك فقط.',
    mail_h: 'راسل المشتركين', mail_p: 'اكتب الرسالة هنا ثم افتحها في Gmail أو تطبيق البريد. تُرسل إليك ويُضاف المشتركون في خانة BCC فلا يرى أحدهم بريد الآخرين.',
    mail_to: 'إرسال إلى', aud_all: 'كل المشتركين النشطين', aud_en: 'المشتركون بالإنجليزية', aud_ar: 'المشتركون بالعربية', mail_subj: 'الموضوع', mail_body: 'الرسالة',
    mail_footer: 'إضافة ملاحظة إلغاء الاشتراك في نهاية الرسالة', use_news: 'استخدم آخر خبر', mk_mail: 'تجهيز الرسالة',
    subs_list: 'قائمة المشتركين', copy_emails: 'نسخ العناوين', dl_csv: 'تنزيل CSV', search: 'بحث', show_lbl: 'عرض', f_active: 'النشطون', f_all: 'الكل', f_off: 'ألغوا الاشتراك',
    name: 'الاسم', language: 'اللغة', joined: 'تاريخ الاشتراك', status: 'الحالة', add_sub: 'إضافة مشترك يدويًا', add: 'إضافة', add_note: 'أضف فقط من وافق على استلام أخبار العيادة.'
  };
  var EN_T = {};
  $$('[data-t]').forEach(function (el) { EN_T[el.getAttribute('data-t')] = el.textContent; });
  Object.assign(AR_T, {
    acc_last: 'آخر تسجيل دخول', tab_team: 'الفريق والصلاحيات', team_h: 'الفريق والصلاحيات', team_p: 'أضف الأشخاص الذين يساعدون في إدارة الموقع واختر ما يستطيع كل منهم فعله.', team_add: 'إضافة شخص', role: 'الدور',
    team_invite: 'إضافة وإرسال دعوة', team_note: 'يصل للشخص الجديد بريد من Supabase فيه رابط لاختيار كلمة المرور. ومن لديه حساب بالفعل يحصل على الدور الجديد مباشرة.', team_list: 'الأشخاص الذين لديهم صلاحية', refresh: 'تحديث', t_status: 'الحالة',
    roles_h: 'ما يستطيع كل دور فعله', r_owner: 'مالك', r_admin: 'مسؤول', r_supervisor: 'مشرف', r_viewer: 'مُشاهد',
    p_stats: 'رؤية إحصاءات الزوار', p_content: 'تعديل الأخبار والإعلان والمواعيد والصور', p_subs_r: 'رؤية المشتركين ومراسلتهم', p_subs_w: 'إضافة المشتركين أو إلغاء اشتراكهم أو حذفهم', p_settings: 'تغيير إعدادات الموقع', p_team: 'إضافة أشخاص وتغيير الأدوار', p_team_adm: '✓ (عدا المالكين)',
    forgot: 'نسيت كلمة المرور؟', use_link: 'تسجيل الدخول برابط على البريد بدلًا من ذلك',
    forgot_h: 'إعادة تعيين كلمة المرور', forgot_p: 'اكتب بريد المسؤول، وسنرسل لك رابطًا لاختيار كلمة مرور جديدة.', send_reset: 'إرسال رابط إعادة التعيين', back_signin: '→ الرجوع لتسجيل الدخول',
    reset_h: 'اختر كلمة مرور جديدة', reset_p: 'استخدم ١٠ أحرف على الأقل. سيتم تسجيل دخولك مباشرة بعد الحفظ.', new_pw: 'كلمة المرور الجديدة', new_pw2: 'أعد كتابة كلمة المرور الجديدة', show_pw: 'إظهار كلمة المرور', save_pw: 'حفظ كلمة المرور الجديدة'
  });
  var M = {
    en: { bad_login: 'Email or password is incorrect.', not_admin: 'Signed in, but this account is not an admin yet. Ask your web developer to activate it.', need_email: 'Type your email address first.', link_sent2: 'Done. Open the NEWEST email from Supabase (check Spam) and click its link within a few minutes.', need_code: 'Type the 6-digit code from the email.', bad_code: 'That code is wrong or expired. Request a new email.', sending: 'Sending…', link_sent: 'Done. Check your email (and Spam): click the link, or type the code below.', saved: 'Saved', deleted: 'Deleted', err: 'Something went wrong: ',
      live: 'Online now', today: 'Visitors today', views_today: 'page views', period_v: 'Visitors', period_p: 'Page views', newv: 'New visitors', all: 'All time',
      last: 'last %d days', day: 'Day', visitors: 'Visitors', views: 'Views', none: 'No data yet. Visits will appear here as people open the website.',
      edit: 'Edit', del: 'Delete', hide: 'Hide', show: 'Show', on: 'Visible', off: 'Hidden', until: 'until', confirm_del: 'Delete this permanently?', need_text: 'Write the news in English or Arabic.',
      uploading: 'Uploading…', need_file: 'Choose a photo first.', bad_phone: 'Phone numbers should be 11 digits, e.g. 01xxxxxxxxx.', bad_url: 'Check the link, it must start with https://',
      direct: 'Direct / typed', acc_made: 'Account created. Tell Claude so it can be made an admin, then sign in.', acc_closed: 'New accounts are switched off. Ask the website developer.', weak: 'Use at least 10 characters for the password.', peak: 'Busiest day:', mobile: 'Mobile', tablet: 'Tablet', desktop: 'Desktop', en: 'English', ar: 'Arabic', signed: 'Signed in as ',
      days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], doc_hedya: 'Dr. Hedya', doc_wael: 'Dr. Wael', closed_opt: 'Closed (no clinic)',
      t_from: 'From', t_to: 'To', bad_time: 'Check the times on %s: the end must be after the start.', reset_q: 'Go back to the original hours built into the website?', need_date: 'Choose a date first.',
      date_dup: 'This date is already in the list.', past: 'past', no_closed: 'No closure dates.', ann_need: 'Write a title or a message.', bad_link: 'The button link must start with https://, tel: or #',
      a_call: 'Call', a_whatsapp: 'WhatsApp', a_directions: 'Directions / map', a_subscribe: 'Subscribed', a_email: 'Email', a_social: 'Facebook / Instagram', a_people: '%d people',
      a_sum: '%a taps · %t today', acc_email: 'Email', acc_created: 'Account created', acc_last: 'Last sign-in', pw_mismatch: 'The two passwords are different.', pw_short: 'Use at least 10 characters.',
      pw_done: 'Password changed.', sign_all_q: 'Sign out on all devices, including this one?', actions: 'Actions',
      s_total: 'Active subscribers', s_new: 'New in 30 days', s_en: 'English', s_ar: 'Arabic', s_off: 'unsubscribed', active: 'Active', unsub: 'Unsubscribed',
      do_unsub: 'Unsubscribe', do_resub: 'Re-activate', copied: 'Copied %d email addresses', none_subs: 'No subscribers yet. Sign-ups from the website form will appear here.',
      no_match: 'No subscribers match.', need_subj: 'Write a subject and a message.', no_aud: 'There are no active subscribers in this group.', batch: 'Group %d: %a to %b',
      gmail: 'Open in Gmail', mailapp: 'Open in email app', batch_note: 'Open each group, check the message, then press Send.', dup: 'This email is already on the list.', bad_email: 'Check the email address.',
      foot_en: 'You are receiving this email because you subscribed to Breathe Easy Clinic news at breatheeasyclinic.com. To stop these emails, reply with "unsubscribe".',
      foot_ar: 'تصلك هذه الرسالة لأنك اشتركت في أخبار عيادة تنفّس بسهولة على breatheeasyclinic.com. لإيقاف هذه الرسائل، رُد بكلمة «إلغاء الاشتراك».', no_news: 'There is no news item yet.' },
    ar: { bad_login: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.', not_admin: 'تم تسجيل الدخول، لكن هذا الحساب لم يُفعَّل كمسؤول بعد. اطلب من مطوّر الموقع تفعيله.', need_email: 'اكتب بريدك الإلكتروني أولًا.', link_sent2: 'تم. افتح أحدث رسالة من Supabase (وراجع Spam) واضغط الرابط خلال دقائق.', need_code: 'اكتب الكود المكوّن من ٦ أرقام من البريد.', bad_code: 'الكود غير صحيح أو انتهت صلاحيته. اطلب رسالة جديدة.', sending: 'جارٍ الإرسال…', link_sent: 'تم. افتح بريدك (وراجع Spam): اضغط الرابط أو اكتب الكود بالأسفل.', saved: 'تم الحفظ', deleted: 'تم الحذف', err: 'حدث خطأ: ',
      live: 'متصل الآن', today: 'زوار اليوم', views_today: 'مشاهدة صفحة', period_v: 'الزوار', period_p: 'مشاهدات الصفحات', newv: 'زوار جدد', all: 'منذ البداية',
      last: 'آخر %d يوم', day: 'اليوم', visitors: 'الزوار', views: 'المشاهدات', none: 'لا توجد بيانات بعد. ستظهر الزيارات هنا عندما يفتح الناس الموقع.',
      edit: 'تعديل', del: 'حذف', hide: 'إخفاء', show: 'إظهار', on: 'ظاهر', off: 'مخفي', until: 'حتى', confirm_del: 'حذف نهائي؟', need_text: 'اكتب الخبر بالعربية أو الإنجليزية.',
      uploading: 'جارٍ الرفع…', need_file: 'اختر صورة أولًا.', bad_phone: 'رقم الهاتف يجب أن يكون ١١ رقمًا مثل 01xxxxxxxxx.', bad_url: 'تأكد من الرابط، يجب أن يبدأ بـ https://',
      direct: 'مباشر / كتابة الرابط', acc_made: 'تم إنشاء الحساب. أخبر Claude ليتم تفعيله كمسؤول، ثم سجّل الدخول.', acc_closed: 'إنشاء حسابات جديدة متوقف. تواصل مع مطوّر الموقع.', weak: 'استخدم ١٠ أحرف على الأقل لكلمة المرور.', peak: 'أكثر يوم زيارة:', mobile: 'موبايل', tablet: 'تابلت', desktop: 'كمبيوتر', en: 'الإنجليزية', ar: 'العربية', signed: 'مسجّل باسم ',
      days: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'], doc_hedya: 'د. هدية', doc_wael: 'د. وائل', closed_opt: 'مغلق (لا يوجد كشف)',
      t_from: 'من', t_to: 'إلى', bad_time: 'راجع مواعيد يوم %s: يجب أن يكون وقت الانتهاء بعد البداية.', reset_q: 'الرجوع للمواعيد الأصلية المكتوبة في الموقع؟', need_date: 'اختر تاريخًا أولًا.',
      date_dup: 'هذا التاريخ موجود بالفعل.', past: 'مضى', no_closed: 'لا توجد أيام إغلاق.', ann_need: 'اكتب عنوانًا أو رسالة.', bad_link: 'رابط الزر يجب أن يبدأ بـ https:// أو tel: أو #',
      a_call: 'اتصال', a_whatsapp: 'واتساب', a_directions: 'الاتجاهات / الخريطة', a_subscribe: 'اشتراك', a_email: 'بريد إلكتروني', a_social: 'فيسبوك / إنستجرام', a_people: '%d شخص',
      a_sum: '%a ضغطة · %t اليوم', acc_email: 'البريد الإلكتروني', acc_created: 'تاريخ إنشاء الحساب', acc_last: 'آخر تسجيل دخول', pw_mismatch: 'كلمتا المرور غير متطابقتين.', pw_short: 'استخدم ١٠ أحرف على الأقل.',
      pw_done: 'تم تغيير كلمة المرور.', sign_all_q: 'تسجيل الخروج من كل الأجهزة بما فيها هذا الجهاز؟', actions: 'إجراءات',
      s_total: 'المشتركون النشطون', s_new: 'جدد خلال ٣٠ يومًا', s_en: 'الإنجليزية', s_ar: 'العربية', s_off: 'ألغوا الاشتراك', active: 'نشط', unsub: 'ألغى الاشتراك',
      do_unsub: 'إلغاء الاشتراك', do_resub: 'إعادة التفعيل', copied: 'تم نسخ %d عنوان بريد', none_subs: 'لا يوجد مشتركون بعد. ستظهر هنا الاشتراكات من نموذج الموقع.',
      no_match: 'لا يوجد مشتركون مطابقون.', need_subj: 'اكتب الموضوع والرسالة.', no_aud: 'لا يوجد مشتركون نشطون في هذه المجموعة.', batch: 'المجموعة %d: من %a إلى %b',
      gmail: 'فتح في Gmail', mailapp: 'فتح في تطبيق البريد', batch_note: 'افتح كل مجموعة وراجع الرسالة ثم اضغط إرسال.', dup: 'هذا البريد موجود بالفعل في القائمة.', bad_email: 'تأكد من عنوان البريد.',
      foot_en: 'You are receiving this email because you subscribed to Breathe Easy Clinic news at breatheeasyclinic.com. To stop these emails, reply with "unsubscribe".',
      foot_ar: 'تصلك هذه الرسالة لأنك اشتركت في أخبار عيادة تنفّس بسهولة على breatheeasyclinic.com. لإيقاف هذه الرسائل، رُد بكلمة «إلغاء الاشتراك».', no_news: 'لا يوجد خبر بعد.' }
  };
  var lang = 'en';
  try { lang = localStorage.getItem('be-admin-lang') || ((navigator.language || '').slice(0, 2) === 'ar' ? 'ar' : 'en'); } catch (e) {}
  var qLang = (location.search.match(/[?&]lang=(en|ar)\b/) || [])[1]; if (qLang) lang = qLang;
  Object.assign(M.en, { tab_schedule: 'Schedule' }); Object.assign(M.ar, { tab_schedule: 'الجدول' });
  Object.assign(M.en, { vprov: 'Video service', vp_auto: 'Automatic', vp_free: 'Free Jitsi, opens in a new window', vprov_p: 'Calls open inside breatheeasyclinic.com with Daily or Jitsi (8x8) once that service\'s key is set in Supabase. Automatic uses Daily first, then Jitsi (8x8). With no key set, calls open on free Jitsi in a new window.' });
  Object.assign(M.ar, { vprov: 'خدمة الفيديو', vp_auto: 'تلقائي', vp_free: 'Jitsi المجاني، يفتح في نافذة جديدة', vprov_p: 'تعمل المكالمات داخل موقع breatheeasyclinic.com عبر Daily أو Jitsi (8x8) بعد إضافة مفتاح الخدمة في Supabase. الوضع التلقائي يستخدم Daily أولًا ثم Jitsi (8x8). بدون مفتاح تفتح المكالمة على Jitsi المجاني في نافذة جديدة.' });
  Object.assign(AR_T, { vopen: 'يمكن للمريض الدخول', vo5: 'قبل الموعد بـ ٥ دقائق', vo10: 'قبل الموعد بـ ١٠ دقائق', vo15: 'قبل الموعد بـ ١٥ دقيقة', vo30: 'قبل الموعد بـ ٣٠ دقيقة', vo45: 'قبل الموعد بـ ٤٥ دقيقة', vo60: 'قبل الموعد بساعة' });
  Object.assign(AR_T, { vprov: M.ar.vprov, vp_auto: M.ar.vp_auto, vp_free: M.ar.vp_free, vprov_p: M.ar.vprov_p });
  Object.assign(M.en, { vid_h: 'Video call hours', vid_p: 'When each doctor takes video calls. Patients can only book these times online. Any part that falls inside the same doctor\'s clinic hours is left out automatically, so clinic and video visits never overlap.', vid_add: 'Add video time', vid_none: 'No video hours yet: video calls cannot be booked online.', vid_bad: 'Check the video time on %s: the end must be after the start.', vid_overlap: 'Saved. Note: part of a video time on %s is inside the clinic hours and will not be offered.' });
  Object.assign(M.ar, { vid_h: 'مواعيد مكالمات الفيديو', vid_p: 'الأوقات التي يستقبل فيها كل طبيب مكالمات الفيديو. يمكن للمرضى حجز هذه الأوقات فقط عبر الموقع. أي جزء يقع داخل مواعيد عيادة الطبيب نفسه يُستبعد تلقائيًا، فلا تتداخل زيارات العيادة والفيديو.', vid_add: 'إضافة وقت فيديو', vid_none: 'لا توجد مواعيد فيديو بعد: لا يمكن حجز مكالمات فيديو عبر الموقع.', vid_bad: 'راجع وقت الفيديو يوم %s: يجب أن تكون النهاية بعد البداية.', vid_overlap: 'تم الحفظ. ملاحظة: جزء من وقت الفيديو يوم %s داخل مواعيد العيادة ولن يُعرض للحجز.' });
  Object.assign(M.en, { r_doctor: 'Doctor', r_owner: 'Owner', r_admin: 'Admin', r_supervisor: 'Supervisor', r_viewer: 'Viewer', role: 'Role', t_active: 'Active', t_pending: 'Invite sent', t_you: 'you', t_remove: 'Remove', t_removed: 'Removed', t_rm_q: 'Remove %s from the team? They will lose access to the admin console.', t_invited: 'Invite sent to %s as %r. They should open the email from Supabase (check Spam) and choose a password.', t_updated: '%s already had an account: they are now %r and can sign in.', ro_note: 'You have view-only access. Ask an admin if you need to change something.', inv_h: 'Welcome! Choose your password', inv_p: 'You were invited to the Breathe Easy admin console. Use at least 10 characters.' });
  Object.assign(M.ar, { r_doctor: 'طبيب', r_owner: 'مالك', r_admin: 'مسؤول', r_supervisor: 'مشرف', r_viewer: 'مُشاهد', role: 'الدور', t_active: 'نشط', t_pending: 'تم إرسال الدعوة', t_you: 'أنت', t_remove: 'إزالة', t_removed: 'تمت الإزالة', t_rm_q: 'إزالة %s من الفريق؟ سيفقد الوصول إلى لوحة التحكم.', t_invited: 'تم إرسال دعوة إلى %s بدور %r. يجب أن يفتح رسالة Supabase (وراجع Spam) ويختار كلمة مرور.', t_updated: 'لدى %s حساب بالفعل: أصبح الآن %r ويمكنه تسجيل الدخول.', ro_note: 'لديك صلاحية المشاهدة فقط. اطلب من المسؤول إذا احتجت لتغيير شيء.', inv_h: 'أهلًا بك! اختر كلمة المرور', inv_p: 'تمت دعوتك إلى لوحة تحكم عيادة تنفّس بسهولة. استخدم ١٠ أحرف على الأقل.' });
  Object.assign(M.en, { reset_sent: 'Done. If this email belongs to an admin, a reset link is on its way. Open the NEWEST email from Supabase (check Spam) and click the link.', pw_saved: 'Password saved. Welcome back!', reset_bad: 'This reset link has expired or was already used. Ask for a new one.' });
  Object.assign(M.ar, { reset_sent: 'تم. إذا كان هذا البريد لحساب مسؤول فسيصلك رابط إعادة التعيين. افتح أحدث رسالة من Supabase (وراجع Spam) واضغط الرابط.', pw_saved: 'تم حفظ كلمة المرور. أهلًا بعودتك!', reset_bad: 'انتهت صلاحية رابط إعادة التعيين أو تم استخدامه. اطلب رابطًا جديدًا.' });
  var m = function (k) { return M[lang][k] || k; };
  function setLang(l) {
    lang = l; try { localStorage.setItem('be-admin-lang', l); } catch (e) {}
    document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    $$('[data-t]').forEach(function (el) { var k = el.getAttribute('data-t'); el.textContent = (l === 'ar' ? AR_T[k] : EN_T[k]) || EN_T[k]; });
    $$('[data-lang-toggle]').forEach(function (b) { b.textContent = l === 'ar' ? 'English' : 'العربية'; });
    if (lastStats) renderStats(lastStats);
    syncPhone();
    if (sb && !$('#app').hidden) { loadNews(); loadPhotos(); renderSubs(); if (hoursState) renderWeek(); renderClosed(); renderVid(); if (acctUser) renderAccount(); if (ROLE) { applyRole(); renderTeam(); } }
  }
  $$('[data-lang-toggle]').forEach(function (b) { b.addEventListener('click', function () { setLang(lang === 'ar' ? 'en' : 'ar'); }); });

  var toastT;
  function toast(msg, bad) { var t = $('#toast'); t.textContent = msg; t.className = 'toast show' + (bad ? ' err' : ''); clearTimeout(toastT); toastT = setTimeout(function () { t.className = 'toast'; }, 2600); }
  function fail(e) { toast(m('err') + ((e && e.message) || e), true); console.error(e); }
  var nf = function (n) { return Number(n || 0).toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-GB'); };

  /* ---------- start ---------- */
  var sb = null, lastStats = null, ME = '';
  setLang(lang);
  if (!cfg.url || !cfg.key || !window.supabase) { $('#scrSetup').hidden = false; return; }
  sb = window.supabase.createClient(cfg.url, cfg.key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'implicit' } });
  window.BE_ADMIN = { sb: sb, url: cfg.url.replace(/\/$/, ''), key: cfg.key, toast: toast, fail: fail,
    role: function () { return ROLE; }, can: function (r) { return can(r); }, applyRole: function () { if (ROLE) applyRole(); } };
  var recovering = /type=(recovery|invite)/.test(location.hash), inviting = /type=invite/.test(location.hash);
  var recoveryErr = /error_code=|error=/.test(location.hash);
  sb.auth.onAuthStateChange(function (ev, session) {
    if (ev === 'PASSWORD_RECOVERY') { recovering = true; showReset(); return; }
    if (ev === 'SIGNED_IN' && session && $('#app').hidden && !recovering) enter(session.user);
    if (ev === 'SIGNED_IN' && session && inviting && recovering) showReset();
  });
  function showCard(id) { ['loginForm', 'forgotForm', 'resetForm'].forEach(function (x) { $('#' + x).hidden = x !== id; }); }
  function showReset() { $('#app').hidden = true; $('#scrLogin').hidden = false; showCard('resetForm'); if (inviting) { $('#resetForm h1').textContent = m('inv_h'); $('#resetForm p.muted').textContent = m('inv_p'); } $('#resetForm').pw1.focus(); }

  function showLogin(msg) { $('#app').hidden = true; $('#scrLogin').hidden = false; showCard('loginForm'); $('#loginMsg').textContent = msg || ''; }
  function enter(user) {
    sb.rpc('is_admin').then(function (r) {
      if (r.error || r.data !== true) { var em = user.email || ''; sb.auth.signOut(); showLogin(m('not_admin') + ' (' + em + ')'); return; }
      try { localStorage.setItem('be-notrack', '1'); } catch (e) {}
      $('#scrLogin').hidden = true; $('#app').hidden = false;
      ME = user.email || ''; $('#whoami').textContent = m('signed') + ME;
      loadRole(function () { loadStats(); loadNews(); loadPhotos(); loadSettings(); if (can('supervisor')) loadSubs(); loadHours(); loadAnn(); loadAccount(); });
    });
  }
  sb.auth.getSession().then(function (r) {
    var s = r.data && r.data.session;
    if (recovering && s) showReset();
    else if (s) enter(s.user);
    else { showLogin(recoveryErr ? m('reset_bad') : ''); if (recoveryErr) { $('#loginMsg').className = 'form-msg err'; history.replaceState(null, '', location.pathname + location.search); } }
  });

  /* forgot password -> email with a reset link -> back here with type=recovery -> choose a new password */
  $('#forgotBtn').addEventListener('click', function () {
    var em = $('#loginForm').email.value.trim(); showCard('forgotForm');
    var f = $('#forgotForm'); f.email.value = em; $('#forgotMsg').textContent = ''; (em ? $('button[type=submit]', f) : f.email).focus();
  });
  $('#backLogin').addEventListener('click', function () { showCard('loginForm'); });
  $('#forgotForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, email = f.email.value.trim(), msg = $('#forgotMsg'), btn = $('button[type=submit]', f);
    msg.className = 'form-msg';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.className = 'form-msg err'; msg.textContent = m('need_email'); f.email.focus(); return; }
    btn.disabled = true; msg.textContent = m('sending');
    sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + '/admin/' }).then(function (r) {
      btn.disabled = false;
      if (r.error) { msg.className = 'form-msg err'; msg.textContent = m('err') + r.error.message; return; }
      msg.className = 'form-msg ok'; msg.textContent = m('reset_sent');
    });
  });
  $('#showPw').addEventListener('change', function () { var t = this.checked ? 'text' : 'password'; var f = $('#resetForm'); f.pw1.type = t; f.pw2.type = t; });
  $('#resetForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, a = f.pw1.value, b = f.pw2.value, msg = $('#resetMsg'), btn = $('button[type=submit]', f);
    msg.className = 'form-msg err';
    if (a.length < 10) { msg.textContent = m('pw_short'); f.pw1.focus(); return; }
    if (a !== b) { msg.textContent = m('pw_mismatch'); f.pw2.focus(); return; }
    btn.disabled = true; msg.className = 'form-msg'; msg.textContent = m('sending');
    sb.auth.updateUser({ password: a }).then(function (r) {
      btn.disabled = false;
      if (r.error) { msg.className = 'form-msg err'; msg.textContent = m('err') + r.error.message; return; }
      f.pw1.value = ''; f.pw2.value = ''; recovering = false; history.replaceState(null, '', location.pathname + location.search);
      toast(m('pw_saved')); enter(r.data.user);
    });
  });

  $('#loginForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, btn = $('button[type=submit]', f);
    if (!f.email.value.trim() || !f.password.value) { $('#loginMsg').className = 'form-msg err'; $('#loginMsg').textContent = m('bad_login'); return; }
    btn.disabled = true; $('#loginMsg').className = 'form-msg err'; $('#loginMsg').textContent = '';
    sb.auth.signInWithPassword({ email: f.email.value.trim(), password: f.password.value }).then(function (r) {
      btn.disabled = false; f.password.value = '';
      if (r.error) { $('#loginMsg').textContent = m('bad_login'); return; }
      enter(r.data.user);
    });
  });
  $('#linkBtn').addEventListener('click', function () {
    var f = $('#loginForm'), email = f.email.value.trim(), btn = $('#linkBtn'), msg = $('#loginMsg');
    msg.className = 'form-msg';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.textContent = m('need_email'); f.email.focus(); return; }
    btn.disabled = true; msg.textContent = m('sending');
    sb.auth.signInWithOtp({ email: email, options: { emailRedirectTo: location.origin + '/admin/', shouldCreateUser: true } }).then(function (r) {
      btn.disabled = false;
      if (r.error) { msg.className = 'form-msg err'; msg.textContent = m('err') + r.error.message; return; }
      msg.className = 'form-msg ok'; msg.textContent = m('link_sent2'); $('#codeBox').hidden = false;
    });
  });
  EN_T.code_lbl = 'Or type the 6-digit code from the email'; EN_T.code_btn = 'Sign in with code';
  $('#codeBtn').addEventListener('click', function () {
    var f = $('#loginForm'), code = f.code.value.replace(/\D/g, ''), msg = $('#loginMsg'), btn = $('#codeBtn');
    if (code.length < 6) { msg.className = 'form-msg err'; msg.textContent = m('need_code'); return; }
    btn.disabled = true;
    sb.auth.verifyOtp({ email: f.email.value.trim(), token: code, type: 'email' }).then(function (r) {
      btn.disabled = false;
      if (r.error) { msg.className = 'form-msg err'; msg.textContent = m('bad_code'); return; }
      enter(r.data.user);
    });
  });
  $('#signOut').addEventListener('click', function () { sb.auth.signOut().then(function () { showLogin(); }); });


  /* ---------- roles & team ---------- */
  var ROLE = '', RANK = { owner: 4, admin: 3, supervisor: 2, viewer: 1, doctor: 1 };
  var can = function (min) { return (RANK[ROLE] || 0) >= RANK[min]; };
  function applyRole() {
    document.body.setAttribute('data-role', ROLE);
    var b = $('#myRole'); b.className = 'rb r-' + ROLE; b.textContent = ROLE ? m('r_' + ROLE) : '';
    var lock = function (sel, off) { $$(sel + ' input,' + sel + ' select,' + sel + ' textarea,' + sel + ' button').forEach(function (el) { el.disabled = off; }); };
    lock('.edit-sup', !can('supervisor')); lock('.edit-adm', !can('admin'));
    var note = $('#roNote');
    if (!note) { note = document.createElement('p'); note.id = 'roNote'; note.className = 'ro-note'; $('.main').insertBefore(note, $('.main').firstChild); }
    note.hidden = can('supervisor') || ROLE === 'doctor'; note.textContent = m('ro_note');
    var sel = $('#teamRole');
    if (sel) {
      sel.innerHTML = ['viewer', 'doctor:wael', 'doctor:hedya', 'supervisor', 'admin', 'owner'].filter(function (r) { return r !== 'owner' || ROLE === 'owner'; })
        .map(function (r) { return '<option value="' + r + '"' + (r === 'supervisor' ? ' selected' : '') + '>' + esc(r.indexOf('doctor:') === 0 ? m('r_doctor') + ' · ' + m('doc_' + r.slice(7)) : m('r_' + r)) + '</option>'; }).join('');
    }
    var on = $('.tabs button.on');
    if (on && getComputedStyle(on).display === 'none') $('.tabs button[data-tab=' + (ROLE === 'doctor' ? 'schedule' : 'dash') + ']').click();
  }
  function loadRole(then) {
    sb.rpc('my_role').then(function (r) { ROLE = (r && r.data) || 'viewer'; applyRole(); if (then) then(); if (can('admin')) loadTeam(); document.dispatchEvent(new Event('be:role')); });
  }
  Object.assign(M.en, { t_accepted: 'Accepted', t_not_yet: 'Not accepted yet', t_sent_on: 'Sent' });
  Object.assign(M.ar, { t_accepted: 'تم القبول', t_not_yet: 'لم تُقبل بعد', t_sent_on: 'أُرسلت' });
  Object.assign(M.en, { t_resend: 'Resend invitation', t_resent: 'Invitation sent again. Check the inbox and spam folder.' });
  Object.assign(M.ar, { t_resend: 'إعادة إرسال الدعوة', t_resent: 'تم إعادة إرسال الدعوة. تحقق من الوارد ومن الرسائل غير المرغوب فيها.' });
  var teamRows = [];
  function loadTeam() {
    if (!can('admin')) return;
    sb.rpc('team_list').then(function (r) { if (r.error) return fail(r.error); teamRows = r.data || []; renderTeam(); });
  }
  function renderTeam() {
    var f = function (t) { return t ? new Date(t).toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Africa/Cairo' }) : '—'; };
    var editable = function (x) { return !x.is_me && (ROLE === 'owner' || x.role !== 'owner'); };
    var opts = function (cur, doc) {
      var v = cur === 'doctor' ? 'doctor:' + (doc || '') : cur;
      return ['viewer', 'doctor:wael', 'doctor:hedya', 'supervisor', 'admin', 'owner'].filter(function (r) { return r !== 'owner' || ROLE === 'owner'; })
        .map(function (r) { return '<option value="' + r + '"' + (r === v ? ' selected' : '') + '>' + esc(r.indexOf('doctor:') === 0 ? m('r_doctor') + ' · ' + m('doc_' + r.slice(7)) : m('r_' + r)) + '</option>'; }).join('')
        + (v === 'doctor:' ? '<option value="doctor:" selected>' + esc(m('r_doctor')) + '</option>' : '');
    };
    $('#teamRows').innerHTML = teamRows.map(function (x) {
      var role = editable(x) ? '<select data-uid="' + x.user_id + '" aria-label="' + esc(m('role')) + '">' + opts(x.role, x.doctor_id) + '</select>' : '<span class="rb r-' + x.role + '">' + esc(m('r_' + x.role)) + (x.role === 'doctor' && x.doctor_id ? ' · ' + esc(m('doc_' + x.doctor_id)) : '') + '</span>';
      var st = x.confirmed
        ? '<span class="pill">' + esc(m('t_accepted')) + '</span><br><small class="muted">' + esc(f(x.accepted_at || x.last_sign_in_at)) + '</small>'
        : '<span class="pill off">' + esc(m('t_not_yet')) + '</span><br><small class="muted">' + (x.sent_at ? esc(m('t_sent_on')) + ' ' + esc(f(x.sent_at)) : '') + '</small>';
      var del = editable(x) ? '<button class="btn sm danger" type="button" data-rm="' + x.user_id + '" data-em="' + esc(x.email) + '">' + esc(m('t_remove')) + '</button>' : '';
      var rs = '<button class="btn sm ghost" type="button" data-resend="' + esc(x.email) + '">' + esc(m('t_resend')) + '</button>';
      return '<tr><td dir="ltr">' + esc(x.email) + (x.is_me ? '<span class="you">(' + esc(m('t_you')) + ')</span>' : '') + '</td><td>' + role + '</td><td>' + st + '</td><td>' + esc(f(x.last_sign_in_at)) + '</td><td>' + rs + ' ' + del + '</td></tr>';
    }).join('');
  }
  $('#teamRows').addEventListener('change', function (e) {
    var s = e.target.closest('select[data-uid]'); if (!s) return;
    var v = s.value, doc = v.indexOf('doctor:') === 0 ? v.slice(7) : null, role = doc !== null ? 'doctor' : v;
    sb.rpc('team_set_role', { p_user: s.dataset.uid, p_role: role }).then(function (r) {
      if (r.error) { fail(r.error); return loadTeam(); }
      if (!doc) { toast(m('saved')); return loadTeam(); }
      sb.rpc('team_set_doctor', { p_user: s.dataset.uid, p_doctor: doc }).then(function (r2) { if (r2.error) fail(r2.error); else toast(m('saved')); loadTeam(); });
    });
  });
  $('#teamRows').addEventListener('click', function (e) {
    var rs = e.target.closest('button[data-resend]');
    if (rs) {
      toast(m('sending'));
      sb.auth.getSession().then(function (s) {
        var tok = s.data && s.data.session && s.data.session.access_token;
        return fetch(cfg.url.replace(/\/$/, '') + '/functions/v1/team-resend', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: cfg.key, Authorization: 'Bearer ' + tok }, body: JSON.stringify({ email: rs.dataset.resend }) });
      }).then(function (r) { return r.json(); }).then(function (j) {
        if (j && j.ok) toast(m('t_resent')); else toast((j && j.error) || m('err'), true);
      }).catch(function (err) { fail(err); });
      return;
    }
    var b = e.target.closest('button[data-rm]'); if (!b) return;
    if (!confirm(m('t_rm_q').replace('%s', b.dataset.em))) return;
    sb.rpc('team_remove', { p_user: b.dataset.rm }).then(function (r) { if (r.error) return fail(r.error); toast(m('t_removed')); loadTeam(); });
  });
  $('#teamReload').addEventListener('click', loadTeam);
  $('#teamForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, msg = $('#teamMsg'), btn = $('button[type=submit]', f), email = f.email.value.trim().toLowerCase(), role = f.role.value;
    msg.className = 'form-msg';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.className = 'form-msg err'; msg.textContent = m('bad_email'); return; }
    btn.disabled = true; msg.textContent = m('sending');
    sb.auth.getSession().then(function (s) {
      var tok = s.data && s.data.session && s.data.session.access_token;
      return fetch(cfg.url.replace(/\/$/, '') + '/functions/v1/team-invite', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: cfg.key, Authorization: 'Bearer ' + tok }, body: JSON.stringify(role.indexOf('doctor:') === 0 ? { email: email, role: 'doctor', doctor: role.slice(7) } : { email: email, role: role }) })
        .then(function (r) { return r.json(); });
    }).then(function (j) {
      btn.disabled = false;
      if (!j || !j.ok) { msg.className = 'form-msg err'; msg.textContent = (j && j.error) || m('err'); return; }
      msg.className = 'form-msg ok'; msg.textContent = (j.invited ? m('t_invited') : m('t_updated')).replace('%s', email).replace('%r', m('r_' + j.role));
      f.email.value = ''; loadTeam();
    }).catch(function (er) { btn.disabled = false; msg.className = 'form-msg err'; msg.textContent = m('err') + (er && er.message || er); });
  });

  /* ---------- tabs ---------- */
  $$('.tabs button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.tabs button').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
      $$('.panel').forEach(function (p) { p.hidden = p.id !== 'tab-' + b.dataset.tab; });
      if (b.dataset.tab === 'dash') loadStats();
      if (b.dataset.tab === 'subs') loadSubs();
      if (b.dataset.tab === 'account') loadAccount();
      if (b.dataset.tab === 'team') loadTeam();
    });
  });

  /* ---------- phone app shell (<= 760px): top bar, bottom tab bar, "More" sheet ----------
     The bottom bar and the sheet reuse the sidebar's own tab buttons (same handlers, same role rules);
     the sheet IS the sidebar, shown as a bottom sheet. Desktop never sees any of this (CSS). */
  var phoneBar = null, phoneTop = null, PHONE_TABS = ['today', 'schedule', 'bookings'];
  EN_T.m_more = 'More'; AR_T.m_more = 'المزيد'; if (!AR_T.tab_schedule) AR_T.tab_schedule = 'الجدول';
  var isPhone = function () { return window.matchMedia('(max-width:760px)').matches; };
  if (window.navigator.standalone === true) document.documentElement.classList.add('ios-pwa');
  function sheet(open) {
    document.body.classList.toggle('m-more', !!open);
    if (phoneBar) $('[data-m=more]', phoneBar).setAttribute('aria-expanded', open ? 'true' : 'false');
    syncPhone();
  }
  function syncPhone() {
    if (!phoneBar) return;
    var on = $('.tabs button.on'), tab = on ? on.dataset.tab : '', open = document.body.classList.contains('m-more');
    $('#mTitle').textContent = on ? ($('span', on) || on).textContent : '';
    $$('button[data-m]', phoneBar).forEach(function (x) {
      var me = x.dataset.m === 'more' ? (open || PHONE_TABS.indexOf(tab) < 0) : (!open && x.dataset.m === tab);
      x.classList.toggle('on', me); if (x.dataset.m !== 'more') x.setAttribute('aria-current', me ? 'page' : 'false');
    });
  }
  (function phoneShell() {
    var app = $('#app'); if (!app) return;
    var T = function (k) { return (lang === 'ar' ? AR_T[k] : EN_T[k]) || EN_T[k] || k; };
    phoneTop = document.createElement('header'); phoneTop.className = 'm-top';
    phoneTop.innerHTML = '<img src="../assets/logo-mark.png" alt="" width="28" height="29"><b id="mTitle"></b><button class="link m-lang" type="button" data-lang-toggle>' + (lang === 'ar' ? 'English' : 'العربية') + '</button>';
    app.insertBefore(phoneTop, app.firstChild);
    $('.m-lang', phoneTop).addEventListener('click', function () { setLang(lang === 'ar' ? 'en' : 'ar'); });
    phoneBar = document.createElement('nav'); phoneBar.className = 'm-bar'; phoneBar.setAttribute('aria-label', 'Main');
    var moreIco = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>';
    phoneBar.innerHTML = PHONE_TABS.map(function (t) {
      var src = $('.tabs button[data-tab=' + t + ']'), ico = src ? $('svg', src) : null, sp = src ? $('span', src) : null, k = sp ? sp.getAttribute('data-t') : '';
      return '<button type="button" data-m="' + t + '">' + (ico ? ico.outerHTML : '') + '<span data-t="' + esc(k) + '">' + esc(T(k)) + '</span></button>';
    }).join('') + '<button type="button" data-m="more" aria-haspopup="true" aria-expanded="false">' + moreIco + '<span data-t="m_more">' + esc(T('m_more')) + '</span></button>';
    app.appendChild(phoneBar);
    var back = document.createElement('div'); back.className = 'm-back'; app.appendChild(back);
    back.addEventListener('click', function () { sheet(false); });
    phoneBar.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-m]'); if (!b) return;
      if (b.dataset.m === 'more') return sheet(!document.body.classList.contains('m-more'));
      var src = $('.tabs button[data-tab=' + b.dataset.m + ']');
      sheet(false); if (src && !src.classList.contains('on')) src.click(); else window.scrollTo(0, 0);
    });
    /* in the sheet, hide the tabs that are already on the bottom bar (not display:none: applyRole checks that) */
    PHONE_TABS.forEach(function (t) { var s = $('.tabs button[data-tab=' + t + ']'); if (s) s.classList.add('m-dup'); });
    $$('.tabs button').forEach(function (b) { b.addEventListener('click', function () { if (isPhone()) { sheet(false); window.scrollTo(0, 0); } else syncPhone(); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.body.classList.contains('m-more')) sheet(false); });
    window.matchMedia('(max-width:760px)').addListener(function (q) { if (!q.matches) sheet(false); });
    /* on a phone, admins land on Today instead of Visitors (doctors already land on Schedule) */
    var landed = false;
    document.addEventListener('be:role', function () {
      if (landed) return; landed = true;
      setTimeout(function () {
        var on = $('.tabs button.on'), t = $('.tabs button[data-tab=today]');
        if (isPhone() && ROLE !== 'doctor' && on && on.dataset.tab === 'dash' && t) t.click();
        syncPhone();
      }, 0);
    });
    syncPhone();
  })();

  /* ---------- dashboard ---------- */
  var days = 30;
  $$('#range button').forEach(function (b) {
    b.addEventListener('click', function () { days = +b.dataset.days; $$('#range button').forEach(function (x) { x.classList.toggle('on', x === b); }); loadStats(); });
  });
  function loadStats() {
    sb.rpc('admin_stats', { p_days: days }).then(function (r) { if (r.error) return fail(r.error); lastStats = r.data; renderStats(r.data); });
  }
  function renderStats(s) {
    var lastLbl = m('last').replace('%d', nf(days));
    $('#kpis').innerHTML = [
      ['live', m('live'), s.live, ''],
      ['', m('today'), s.today.visitors, nf(s.today.views) + ' ' + m('views_today')],
      ['', m('period_v'), s.period.visitors, lastLbl],
      ['', m('period_p'), s.period.views, lastLbl],
      ['', m('newv'), s.period.new, lastLbl],
      ['', m('all'), s.all.visitors, nf(s.all.views) + ' ' + m('views_today')]
    ].map(function (k) { return '<div class="kpi ' + k[0] + '"><small>' + esc(k[1]) + '</small><b>' + nf(k[2]) + '</b><span>' + esc(k[3]) + '</span></div>'; }).join('');
    drawChart(s.daily || []);
    renderActions(s);
    bars('#bPages', s.pages, function (k) { return k === '/' ? (lang === 'ar' ? 'الرئيسية (إنجليزي)' : 'Home (English)') : k === '/ar/' ? (lang === 'ar' ? 'الرئيسية (عربي)' : 'Home (Arabic)') : k; });
    bars('#bRefs', s.refs, function (k) { return k === 'direct' ? m('direct') : k; });
    bars('#bDev', s.devices, function (k) { return m(k); });
    bars('#bLang', s.langs, function (k) { return m(k); });
  }
  function bars(sel, rows, label) {
    rows = rows || [];
    if (!rows.length) { $(sel).innerHTML = '<p class="empty">' + esc(m('none')) + '</p>'; return; }
    var max = Math.max.apply(null, rows.map(function (r) { return r.n; })), tot = rows.reduce(function (a, r) { return a + r.n; }, 0);
    $(sel).innerHTML = rows.map(function (r) {
      return '<div class="brow"><span class="k" title="' + esc(r.k) + '">' + esc(label(r.k)) + '</span><span class="n">' + nf(r.n) + ' · ' + Math.round(r.n / tot * 100) + '%</span><span class="track"><span class="fill" style="width:' + (r.n / max * 100).toFixed(1) + '%"></span></span></div>';
    }).join('');
  }
  function drawChart(data) {
    var box = $('#chart'), W = box.clientWidth || 600, H = 240, pl = 34, pr = 6, pt = 10, pb = 26;
    var total = data.reduce(function (a, d) { return a + d.visitors; }, 0);
    var peak = data.reduce(function (a, d) { return d.visitors > a.visitors ? d : a; }, data[0] || { visitors: 0, day: '' });
    $('#chartSum').textContent = peak.visitors ? m('peak') + ' ' + nf(peak.visitors) + ' · ' + peak.day : '';
    $('#chartTable').innerHTML = '<table><thead><tr><th>' + esc(m('day')) + '</th><th class="n">' + esc(m('visitors')) + '</th><th class="n">' + esc(m('views')) + '</th></tr></thead><tbody>' +
      data.slice().reverse().map(function (d) { return '<tr><td>' + esc(d.day) + '</td><td class="n">' + nf(d.visitors) + '</td><td class="n">' + nf(d.views) + '</td></tr>'; }).join('') + '</tbody></table>';
    if (!total) { box.innerHTML = '<p class="empty">' + esc(m('none')) + '</p>'; return; }
    var max = Math.max(1, Math.max.apply(null, data.map(function (d) { return d.visitors; })));
    var step = Math.pow(10, Math.floor(Math.log10(max))), nice = Math.ceil(max / step) * step; if (nice / step > 5) step *= 2; nice = Math.ceil(max / step) * step;
    var n = data.length, cw = (W - pl - pr) / n, bw = Math.max(2, cw - 2), ih = H - pt - pb;
    var rtl = lang === 'ar', X = function (i) { return rtl ? W - pr - (i + 1) * cw : pl + i * cw; };
    if (rtl) { pl = 6; pr = 34; X = function (i) { return W - pr - (i + 1) * cw; }; }
    var y = function (v) { return pt + ih - v / nice * ih; };
    var g = '<g class="grid">', ax = '<g class="axis">';
    for (var t = 0; t <= nice; t += step) { g += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + y(t) + '" y2="' + y(t) + '"/>'; ax += '<text x="' + (rtl ? W - pr + 6 : pl - 6) + '" y="' + (y(t) + 4) + '" text-anchor="' + (rtl ? 'start' : 'end') + '">' + nf(t) + '</text>'; }
    var every = Math.ceil(n / 8), bars = '';
    data.forEach(function (d, i) {
      var x = X(i) + 1, h = d.visitors / nice * ih, top = pt + ih - h, r = Math.min(4, bw / 2, h);
      var path = h > 0 ? 'M' + x + ',' + (pt + ih) + 'V' + (top + r) + 'Q' + x + ',' + top + ' ' + (x + r) + ',' + top + 'H' + (x + bw - r) + 'Q' + (x + bw) + ',' + top + ' ' + (x + bw) + ',' + (top + r) + 'V' + (pt + ih) + 'Z' : '';
      bars += '<rect class="hit" data-i="' + i + '" x="' + X(i) + '" y="' + pt + '" width="' + cw + '" height="' + ih + '"/>' + (path ? '<path class="bar" data-b="' + i + '" d="' + path + '"/>' : '');
      if (i % every === 0 || (i === n - 1 && (n - 1) % every >= every / 2)) ax += '<text x="' + (X(i) + cw / 2) + '" y="' + (H - 6) + '" text-anchor="middle">' + esc(d.day.slice(5).replace('-', '/')) + '</text>';
    });
    box.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(m('visitors')) + '">' + g + '</g>' + ax + '</g>' + bars + '</svg><div class="tip" hidden></div>';
    var tip = $('.tip', box);
    $$('.hit', box).forEach(function (h) {
      h.addEventListener('mouseenter', function () {
        var i = +h.dataset.i, d = data[i];
        $$('.bar', box).forEach(function (b) { b.classList.toggle('hov', +b.dataset.b === i); });
        tip.innerHTML = '<b>' + esc(d.day) + '</b><br>' + esc(m('visitors')) + ': ' + nf(d.visitors) + ' · ' + esc(m('views')) + ': ' + nf(d.views) + (d.actions ? '<br>' + esc(m('actions')) + ': ' + nf(d.actions) : '');
        tip.hidden = false; tip.style.left = (X(i) + cw / 2) / W * 100 + '%'; tip.style.top = y(d.visitors) + 'px';
      });
      h.addEventListener('mouseleave', function () { tip.hidden = true; $$('.bar', box).forEach(function (b) { b.classList.remove('hov'); }); });
    });
  }
  var AIC = {
    call: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    whatsapp: '<path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.4z"/><path d="M9 9.5c.3 1.6 1.9 3.6 4 4.5l1.2-1.2 2 .9c-.2 1-1.1 1.8-2.2 1.8-3.3 0-6.5-3.2-6.5-6.5 0-1.1.8-2 1.8-2.2l.9 2z"/>',
    directions: '<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    subscribe: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    email: '<path d="M4 4h16v16H4z"/><path d="m4 6 8 7 8-7"/>',
    social: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>'
  };
  function renderActions(s) {
    var a = s.actions || {}, g = function (k) { return a[k] || { n: 0, people: 0 }; };
    var soc = { n: g('facebook').n + g('instagram').n, people: g('facebook').people + g('instagram').people };
    var list = [['call', g('call')], ['whatsapp', g('whatsapp')], ['directions', g('directions')], ['subscribe', g('subscribe')], ['email', g('email')], ['social', soc]];
    var total = list.reduce(function (t, x) { return t + x[1].n; }, 0);
    $('#actSum').textContent = m('a_sum').replace('%a', nf(total)).replace('%t', nf(s.actions_today || 0)) + ' · ' + m('last').replace('%d', nf(days));
    $('#actGrid').innerHTML = list.map(function (x) {
      return '<div class="act"><i><svg viewBox="0 0 24 24">' + AIC[x[0]] + '</svg></i><div><b>' + nf(x[1].n) + '</b><small>' + esc(m('a_' + x[0])) + '</small><small>' + esc(m('a_people').replace('%d', nf(x[1].people))) + '</small></div></div>';
    }).join('');
  }
  var rT; window.addEventListener('resize', function () { clearTimeout(rT); rT = setTimeout(function () { if (lastStats) drawChart(lastStats.daily || []); }, 200); });

  /* ---------- news ---------- */
  var newsRows = [];
  function loadNews() {
    sb.from('news').select('*').order('sort').order('created_at', { ascending: false }).then(function (r) {
      if (r.error) return fail(r.error);
      newsRows = r.data || [];
      $('#newsList').innerHTML = newsRows.length ? newsRows.map(function (n) {
        var expired = n.ends_at && new Date(n.ends_at) < new Date(), on = n.active && !expired;
        return '<div class="item' + (on ? '' : ' off') + '"><div><p>' + esc(n.text_en) + '</p>' + (n.text_ar ? '<p class="ar">' + esc(n.text_ar) + '</p>' : '') +
          '<p class="meta"><span class="pill' + (on ? '' : ' off') + '">' + esc(on ? m('on') : m('off')) + '</span>' + (n.ends_at ? ' · ' + esc(m('until')) + ' ' + esc(n.ends_at.slice(0, 10)) : '') + (n.link ? ' · ' + esc(n.link) : '') + '</p></div>' +
          '<div class="acts"><button class="btn sm ghost" data-act="edit" data-id="' + n.id + '">' + esc(m('edit')) + '</button><button class="btn sm ghost" data-act="toggle" data-id="' + n.id + '">' + esc(n.active ? m('hide') : m('show')) + '</button><button class="btn sm danger" data-act="del" data-id="' + n.id + '">' + esc(m('del')) + '</button></div></div>';
      }).join('') : '<p class="empty">—</p>';
    });
  }
  $('#newsList').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var id = +b.dataset.id, n = newsRows.filter(function (x) { return x.id === id; })[0]; if (!n) return;
    if (b.dataset.act === 'edit') {
      var f = $('#newsForm'); f.elements.id.value = n.id; f.text_en.value = n.text_en; f.text_ar.value = n.text_ar; f.link.value = n.link || '';
      f.ends_at.value = n.ends_at ? n.ends_at.slice(0, 10) : ''; f.sort.value = n.sort; f.active.checked = n.active; f.text_en.focus();
    } else if (b.dataset.act === 'toggle') {
      sb.from('news').update({ active: !n.active }).eq('id', id).then(function (r) { if (r.error) return fail(r.error); toast(m('saved')); loadNews(); });
    } else if (b.dataset.act === 'del' && confirm(m('confirm_del'))) {
      sb.from('news').delete().eq('id', id).then(function (r) { if (r.error) return fail(r.error); toast(m('deleted')); loadNews(); });
    }
  });
  function resetNews() { var f = $('#newsForm'); f.reset(); f.elements.id.value = ''; f.active.checked = true; $('#newsMsg').textContent = ''; }
  $('#newsReset').addEventListener('click', resetNews);
  $('#newsForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, msg = $('#newsMsg');
    var row = { text_en: f.text_en.value.trim(), text_ar: f.text_ar.value.trim(), link: f.link.value.trim() || null, sort: +f.sort.value || 0, active: f.active.checked,
      ends_at: f.ends_at.value ? new Date(f.ends_at.value + 'T23:59:59+02:00').toISOString() : null };
    if (!row.text_en && !row.text_ar) { msg.className = 'form-msg err'; msg.textContent = m('need_text'); return; }
    if (row.link && !/^(https:\/\/|#|\/)/.test(row.link)) { msg.className = 'form-msg err'; msg.textContent = m('bad_url'); return; }
    var q = f.elements.id.value ? sb.from('news').update(row).eq('id', +f.elements.id.value) : sb.from('news').insert(row);
    q.then(function (r) { if (r.error) return fail(r.error); toast(m('saved')); resetNews(); loadNews(); });
  });

  /* ---------- photos ---------- */
  var photoRows = [];
  var fileIn = $('#photoForm input[type=file]'), prev = $('.drop-prev');
  fileIn.addEventListener('change', function () {
    var file = fileIn.files[0]; if (!file) { prev.hidden = true; return; }
    prev.src = URL.createObjectURL(file); prev.hidden = false;
  });
  ['dragenter', 'dragover'].forEach(function (ev) { $('#drop').addEventListener(ev, function () { $('#drop').classList.add('over'); }); });
  ['dragleave', 'drop'].forEach(function (ev) { $('#drop').addEventListener(ev, function () { $('#drop').classList.remove('over'); }); });
  function shrink(file) {
    return new Promise(function (res, rej) {
      var img = new Image();
      img.onload = function () {
        var s = Math.min(1, 1600 / Math.max(img.width, img.height)), c = document.createElement('canvas');
        c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        c.toBlob(function (b) { b ? res(b) : rej(new Error('image')); }, 'image/webp', 0.84);
      };
      img.onerror = function () { rej(new Error('image')); };
      img.src = URL.createObjectURL(file);
    });
  }
  $('#photoForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, msg = $('#photoMsg'), file = fileIn.files[0], btn = $('button[type=submit]', f);
    if (!file) { msg.className = 'form-msg err'; msg.textContent = m('need_file'); return; }
    btn.disabled = true; msg.className = 'form-msg'; msg.textContent = m('uploading');
    var path = new Date().toISOString().slice(0, 7) + '/' + (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36)) + '.webp';
    shrink(file).then(function (blob) {
      return sb.storage.from('gallery').upload(path, blob, { contentType: 'image/webp', cacheControl: '31536000', upsert: false });
    }).then(function (r) {
      if (r.error) throw r.error;
      var url = sb.storage.from('gallery').getPublicUrl(path).data.publicUrl;
      return sb.from('photos').insert({ path: path, url: url, caption_en: f.caption_en.value.trim(), caption_ar: f.caption_ar.value.trim() });
    }).then(function (r) {
      if (r.error) throw r.error;
      btn.disabled = false; msg.textContent = ''; f.reset(); prev.hidden = true; toast(m('saved')); loadPhotos();
    }).catch(function (err) { btn.disabled = false; msg.textContent = ''; fail(err); });
  });
  function loadPhotos() {
    sb.from('photos').select('*').order('sort').order('created_at', { ascending: false }).then(function (r) {
      if (r.error) return fail(r.error);
      photoRows = r.data || [];
      $('#photoList').innerHTML = photoRows.length ? photoRows.map(function (p) {
        return '<div class="ph-card' + (p.active ? '' : ' off') + '"><img src="' + esc(p.url) + '" alt="" loading="lazy"><div class="pb"><p>' + esc(p.caption_en || '—') + '</p>' + (p.caption_ar ? '<p dir="rtl">' + esc(p.caption_ar) + '</p>' : '') +
          '<div class="acts"><button class="btn sm ghost" data-act="toggle" data-id="' + p.id + '">' + esc(p.active ? m('hide') : m('show')) + '</button><button class="btn sm danger" data-act="del" data-id="' + p.id + '">' + esc(m('del')) + '</button></div></div></div>';
      }).join('') : '<p class="empty">—</p>';
    });
  }
  $('#photoList').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var id = +b.dataset.id, p = photoRows.filter(function (x) { return x.id === id; })[0]; if (!p) return;
    if (b.dataset.act === 'toggle') sb.from('photos').update({ active: !p.active }).eq('id', id).then(function (r) { if (r.error) return fail(r.error); toast(m('saved')); loadPhotos(); });
    else if (b.dataset.act === 'del' && confirm(m('confirm_del'))) {
      sb.storage.from('gallery').remove([p.path]).then(function () { return sb.from('photos').delete().eq('id', id); })
        .then(function (r) { if (r.error) return fail(r.error); toast(m('deleted')); loadPhotos(); });
    }
  });

  /* ---------- subscribers ---------- */
  var subRows = [];
  function loadSubs() {
    sb.from('subscribers').select('*').order('created_at', { ascending: false }).then(function (r) {
      if (r.error) return fail(r.error);
      subRows = r.data || []; renderSubs();
    });
  }
  function fmtDate(t) { return new Date(t).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); }
  function visibleSubs() {
    var q = ($('#subSearch').value || '').trim().toLowerCase(), f = $('#subFilter').value;
    return subRows.filter(function (x) {
      if (f === 'active' && !x.active) return false;
      if (f === 'off' && x.active) return false;
      return !q || x.email.indexOf(q) > -1 || (x.name || '').toLowerCase().indexOf(q) > -1;
    });
  }
  function renderSubs() {
    if (!$('#subRows')) return;
    var act = subRows.filter(function (x) { return x.active; }), since = Date.now() - 30 * 864e5;
    $('#subKpis').innerHTML = [
      [m('s_total'), act.length, nf(subRows.length - act.length) + ' ' + m('s_off')],
      [m('s_new'), act.filter(function (x) { return new Date(x.created_at) > since; }).length, ''],
      [m('s_en'), act.filter(function (x) { return x.lang === 'en'; }).length, ''],
      [m('s_ar'), act.filter(function (x) { return x.lang === 'ar'; }).length, '']
    ].map(function (k) { return '<div class="kpi"><small>' + esc(k[0]) + '</small><b>' + nf(k[1]) + '</b><span>' + esc(k[2]) + '</span></div>'; }).join('');
    var rows = visibleSubs();
    $('#subRows').innerHTML = rows.length ? rows.map(function (x) {
      return '<tr class="' + (x.active ? '' : 'off') + '"><td class="em"><a href="mailto:' + esc(x.email) + '">' + esc(x.email) + '</a></td><td>' + esc(x.name || '—') + '</td><td>' + esc(m(x.lang)) + '</td><td>' + esc(fmtDate(x.created_at)) + '</td>' +
        '<td><span class="pill' + (x.active ? '' : ' off') + '">' + esc(x.active ? m('active') : m('unsub')) + '</span></td>' +
        '<td class="act"><button class="btn sm ghost" type="button" data-act="toggle" data-id="' + x.id + '">' + esc(x.active ? m('do_unsub') : m('do_resub')) + '</button><button class="btn sm danger" type="button" data-act="del" data-id="' + x.id + '">' + esc(m('del')) + '</button></td></tr>';
    }).join('') : '<tr><td colspan="6" class="empty">' + esc(subRows.length ? m('no_match') : m('none_subs')) + '</td></tr>';
  }
  $('#subSearch').addEventListener('input', renderSubs);
  $('#subFilter').addEventListener('change', renderSubs);
  $('#subRows').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var id = +b.dataset.id, x = subRows.filter(function (r) { return r.id === id; })[0]; if (!x) return;
    if (b.dataset.act === 'toggle') sb.from('subscribers').update({ active: !x.active }).eq('id', id).then(function (r) { if (r.error) return fail(r.error); toast(m('saved')); loadSubs(); });
    else if (b.dataset.act === 'del' && confirm(m('confirm_del') + '\n' + x.email)) sb.from('subscribers').delete().eq('id', id).then(function (r) { if (r.error) return fail(r.error); toast(m('deleted')); loadSubs(); });
  });
  $('#subCopy').addEventListener('click', function () {
    var list = visibleSubs().map(function (x) { return x.email; });
    var done = function () { toast(m('copied').replace('%d', nf(list.length))); };
    if (navigator.clipboard) navigator.clipboard.writeText(list.join(', ')).then(done, function () { prompt('', list.join(', ')); });
    else prompt('', list.join(', '));
  });
  $('#subCsv').addEventListener('click', function () {
    var q = function (v) { return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'; };
    var csv = '﻿' + ['email,name,language,subscribed,status'].concat(visibleSubs().map(function (x) {
      return [x.email, x.name, x.lang, x.created_at.slice(0, 10), x.active ? 'active' : 'unsubscribed'].map(q).join(',');
    })).join('\r\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.download = 'breathe-easy-subscribers-' + new Date().toISOString().slice(0, 10) + '.csv'; document.body.appendChild(a); a.click(); a.remove();
  });
  $('#addSub').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, em = f.email.value.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) return toast(m('bad_email'), true);
    sb.from('subscribers').insert({ email: em, name: f.elements.name.value.trim(), lang: f.elements.lang.value, source: 'admin' }).then(function (r) {
      if (r.error) return r.error.code === '23505' ? toast(m('dup'), true) : fail(r.error);
      f.reset(); toast(m('saved')); loadSubs();
    });
  });
  /* compose: subscribers go in BCC, split into groups so the link stays short enough for Gmail and mail apps */
  $('#useNews').addEventListener('click', function () {
    var n = newsRows.filter(function (x) { return x.active; })[0] || newsRows[0], f = $('#mailForm');
    if (!n) return toast(m('no_news'), true);
    var aud = f.aud.value, txt = aud === 'ar' ? (n.text_ar || n.text_en) : aud === 'en' ? (n.text_en || n.text_ar) : [n.text_ar, n.text_en].filter(Boolean).join('\n\n');
    if (!f.subject.value) f.subject.value = aud === 'en' ? 'News from Breathe Easy Clinic' : aud === 'ar' ? 'أخبار عيادة تنفّس بسهولة' : 'أخبار عيادة تنفّس بسهولة | Breathe Easy Clinic news';
    f.body.value = txt + (n.link ? '\n\n' + (/^https?:/.test(n.link) ? n.link : 'https://breatheeasyclinic.com/' + n.link.replace(/^\//, '')) : '') + '\n\nhttps://breatheeasyclinic.com';
  });
  $('#mkMail').addEventListener('click', function () {
    var f = $('#mailForm'), out = $('#mailBatches'), aud = f.aud.value, subj = f.subject.value.trim(), body = f.body.value.trim();
    out.innerHTML = '';
    if (!subj || !body) { $('#mailMsg').className = 'form-msg err'; $('#mailMsg').textContent = m('need_subj'); return; }
    var list = subRows.filter(function (x) { return x.active && (aud === 'all' || x.lang === aud); }).map(function (x) { return x.email; });
    if (!list.length) { $('#mailMsg').className = 'form-msg err'; $('#mailMsg').textContent = m('no_aud'); return; }
    $('#mailMsg').className = 'form-msg'; $('#mailMsg').textContent = m('batch_note');
    if (f.footer.checked) body += '\n\n—\n' + (aud === 'en' ? M.en.foot_en : aud === 'ar' ? M.ar.foot_ar : M.ar.foot_ar + '\n' + M.en.foot_en);
    var to = ME, SIZE = 40, html = '', enc = encodeURIComponent;
    for (var i = 0; i < list.length; i += SIZE) {
      var bcc = list.slice(i, i + SIZE).join(',');
      var gm = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + enc(to) + '&bcc=' + enc(bcc) + '&su=' + enc(subj) + '&body=' + enc(body);
      var mt = 'mailto:' + enc(to) + '?bcc=' + enc(bcc) + '&subject=' + enc(subj) + '&body=' + enc(body);
      html += '<div class="batch"><b>' + esc(m('batch').replace('%d', i / SIZE + 1).replace('%a', nf(i + 1)).replace('%b', nf(Math.min(i + SIZE, list.length)))) + '</b>' +
        '<a class="btn sm" target="_blank" rel="noopener" href="' + esc(gm) + '">' + esc(m('gmail')) + '</a><a class="btn sm ghost" href="' + esc(mt) + '">' + esc(m('mailapp')) + '</a></div>';
    }
    out.innerHTML = html;
  });

  /* ---------- doctors & hours ---------- */
  var ORDER = [6, 0, 1, 2, 3, 4, 5], hoursState = null, closedState = [], vidState = [];
  function todayIso() { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo' }).format(new Date()); }
  function loadHours() {
    sb.from('settings').select('value').eq('key', 'schedule').maybeSingle().then(function (r) {
      if (r.error) return fail(r.error);
      var v = (r.data && r.data.value) || {};
      hoursState = JSON.parse(JSON.stringify(v.days || DEF.schedule || {}));
      closedState = (v.closed || []).slice();
      vidState = Array.isArray(v.video) ? v.video.slice() : [];
      renderWeek(); renderClosed(); renderVid();
    });
    sb.from('settings').select('value').eq('key', 'video').maybeSingle().then(function (r) {
      var vv = (r.data && r.data.value) || {};
      if (!r.error) { $('#vidProv').value = vv.provider || 'auto'; $('#vidOpen').value = String(vv.open_min == null ? 15 : vv.open_min); }
    });
  }
  function readWeek() {
    $$('#weekGrid .wrow').forEach(function (row) {
      var d = row.dataset.d, id = $('select', row).value, ins = $$('input', row);
      hoursState[d] = id ? { id: id, from: ins[0].value, to: ins[1].value } : null;
    });
  }
  function renderWeek() {
    if (!hoursState) return;
    $('#weekGrid').innerHTML = ORDER.map(function (d) {
      var x = hoursState[String(d)] || null, id = x ? x.id : '';
      return '<div class="wrow' + (id ? '' : ' off') + '" data-d="' + d + '"><span class="dn">' + esc(m('days')[d]) + '</span>' +
        '<select aria-label="' + esc(m('days')[d]) + '"><option value=""' + (id ? '' : ' selected') + '>' + esc(m('closed_opt')) + '</option><option value="hedya"' + (id === 'hedya' ? ' selected' : '') + '>' + esc(m('doc_hedya')) + '</option><option value="wael"' + (id === 'wael' ? ' selected' : '') + '>' + esc(m('doc_wael')) + '</option></select>' +
        '<input type="time" step="900" aria-label="' + esc(m('t_from')) + '" value="' + esc(x ? x.from : '16:00') + '"' + (id ? '' : ' disabled') + '>' +
        '<input type="time" step="900" aria-label="' + esc(m('t_to')) + '" value="' + esc(x ? x.to : '19:00') + '"' + (id ? '' : ' disabled') + '></div>';
    }).join('');
  }
  $('#weekGrid').addEventListener('change', function (e) {
    if (e.target.tagName !== 'SELECT') return;
    var row = e.target.closest('.wrow'), on = !!e.target.value;
    row.classList.toggle('off', !on); $$('input', row).forEach(function (i) { i.disabled = !on; });
  });
  function renderVid() {
    if (!$('#vidList')) return;
    var dOpt = function (cur) { return ORDER.map(function (d) { return '<option value="' + d + '"' + (+cur === d ? ' selected' : '') + '>' + esc(m('days')[d]) + '</option>'; }).join(''); };
    $('#vidList').innerHTML = vidState.length ? vidState.map(function (x, i) {
      return '<div class="wrow vrow" data-i="' + i + '"><select aria-label="' + esc(m('t_from')) + '">' + dOpt(x.dow) + '</select>' +
        '<select><option value="hedya"' + (x.id === 'hedya' ? ' selected' : '') + '>' + esc(m('doc_hedya')) + '</option><option value="wael"' + (x.id === 'wael' ? ' selected' : '') + '>' + esc(m('doc_wael')) + '</option></select>' +
        '<input type="time" step="900" aria-label="' + esc(m('t_from')) + '" value="' + esc(x.from) + '"><input type="time" step="900" aria-label="' + esc(m('t_to')) + '" value="' + esc(x.to) + '">' +
        '<button class="btn sm danger" type="button" data-vdel="' + i + '">' + esc(m('del')) + '</button></div>';
    }).join('') : '<p class="empty">' + esc(m('vid_none')) + '</p>';
  }
  function readVid() {
    $$('#vidList .vrow').forEach(function (row) {
      var sel = $$('select', row), ins = $$('input', row);
      vidState[+row.dataset.i] = { dow: +sel[0].value, id: sel[1].value, from: ins[0].value, to: ins[1].value };
    });
  }
  $('#addVid').addEventListener('click', function () { readVid(); vidState.push({ dow: 0, id: 'wael', from: '20:00', to: '21:00' }); renderVid(); });
  $('#vidList').addEventListener('click', function (e) { var b = e.target.closest('button[data-vdel]'); if (!b) return; readVid(); vidState.splice(+b.dataset.vdel, 1); renderVid(); });
  function renderClosed() {
    var t = todayIso(), fmt = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
    closedState.sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    $('#closedList').innerHTML = closedState.length ? closedState.map(function (c, i) {
      var past = c.date < t;
      return '<div class="closed-item' + (past ? ' past' : '') + '"><b>' + esc(fmt.format(new Date(c.date + 'T00:00:00Z'))) + (past ? ' · ' + esc(m('past')) : '') + '</b><span>' + esc([c.note_en, c.note_ar].filter(Boolean).join(' · ') || '—') + '</span>' +
        '<button class="btn sm danger" type="button" data-i="' + i + '">' + esc(m('del')) + '</button></div>';
    }).join('') : '<p class="empty">' + esc(m('no_closed')) + '</p>';
  }
  $('#closedList').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; closedState.splice(+b.dataset.i, 1); renderClosed(); });
  $('#addClosed').addEventListener('click', function () {
    var d = $('#cDate').value;
    if (!d) return toast(m('need_date'), true);
    if (closedState.some(function (c) { return c.date === d; })) return toast(m('date_dup'), true);
    closedState.push({ date: d, note_en: $('#cNoteEn').value.trim(), note_ar: $('#cNoteAr').value.trim() });
    $('#cDate').value = ''; $('#cNoteEn').value = ''; $('#cNoteAr').value = ''; renderClosed();
  });
  $('#hoursForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var msg = $('#hoursMsg'); readWeek(); readVid();
    for (var j = 0; j < vidState.length; j++) { var vx = vidState[j]; if (!/^\d\d:\d\d$/.test(vx.from) || !/^\d\d:\d\d$/.test(vx.to) || vx.from >= vx.to) { msg.className = 'form-msg err'; msg.textContent = m('vid_bad').replace('%s', m('days')[vx.dow]); return; } }
    var clash = vidState.filter(function (vx) { var c = hoursState[String(vx.dow)]; return c && c.id === vx.id && vx.from < c.to && vx.to > c.from; })[0];
    for (var k in hoursState) {
      var x = hoursState[k];
      if (x && (!/^\d\d:\d\d$/.test(x.from) || !/^\d\d:\d\d$/.test(x.to) || x.from >= x.to)) { msg.className = 'form-msg err'; msg.textContent = m('bad_time').replace('%s', m('days')[+k]); return; }
    }
    var days = {}; Object.keys(hoursState).forEach(function (k) { if (hoursState[k]) days[k] = hoursState[k]; });
    var t = todayIso(), closed = closedState.filter(function (c) { return c.date >= t; });
    msg.className = 'form-msg'; msg.textContent = '';
    sb.from('settings').upsert({ key: 'video', value: { provider: $('#vidProv').value, open_min: parseInt($('#vidOpen').value, 10) }, updated_at: new Date().toISOString() }).then(function (r) { if (r.error) fail(r.error); });
    sb.from('settings').upsert({ key: 'schedule', value: { days: days, closed: closed, video: vidState }, updated_at: new Date().toISOString() }).then(function (r) {
      if (r.error) return fail(r.error);
      closedState = closed; renderClosed(); msg.className = 'form-msg ok'; msg.textContent = clash ? m('vid_overlap').replace('%s', m('days')[clash.dow]) : m('saved') + ' ✓'; toast(m('saved'));
    });
  });
  $('#hoursReset').addEventListener('click', function () {
    if (!confirm(m('reset_q'))) return;
    sb.from('settings').delete().eq('key', 'schedule').then(function (r) { if (r.error) return fail(r.error); toast(m('saved')); loadHours(); });
  });

  /* ---------- announcement ---------- */
  var ANN = ['style', 'start', 'end', 'title_en', 'title_ar', 'text_en', 'text_ar', 'btn_en', 'btn_ar', 'link'];
  function loadAnn() {
    sb.from('settings').select('value').eq('key', 'announce').maybeSingle().then(function (r) {
      if (r.error) return fail(r.error);
      var v = (r.data && r.data.value) || {}, f = $('#annForm');
      f.elements.active.checked = !!v.active;
      ANN.forEach(function (k) { if (f.elements[k]) f.elements[k].value = v[k] || (k === 'style' ? 'popup' : ''); });
    });
  }
  $('#annForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, msg = $('#annMsg'), v = { active: f.elements.active.checked, v: Date.now().toString(36) };
    ANN.forEach(function (k) { v[k] = f.elements[k].value.trim(); });
    if (v.active && !v.title_en && !v.title_ar && !v.text_en && !v.text_ar) { msg.className = 'form-msg err'; msg.textContent = m('ann_need'); return; }
    if (v.link && !/^(https:\/\/|tel:|#|\/)/.test(v.link)) { msg.className = 'form-msg err'; msg.textContent = m('bad_link'); return; }
    msg.className = 'form-msg'; msg.textContent = '';
    sb.from('settings').upsert({ key: 'announce', value: v, updated_at: new Date().toISOString() }).then(function (r) {
      if (r.error) return fail(r.error);
      msg.className = 'form-msg ok'; msg.textContent = m('saved') + ' ✓'; toast(m('saved'));
    });
  });

  /* ---------- account ---------- */
  var acctUser = null;
  function loadAccount() { sb.auth.getUser().then(function (r) { if (r.data && r.data.user) { acctUser = r.data.user; renderAccount(); } }); }
  function renderAccount() {
    var f = function (t) { return t ? new Date(t).toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Africa/Cairo' }) : '—'; };
    $('#acctInfo').innerHTML = '<dt>' + esc(m('acc_email')) + '</dt><dd dir="ltr">' + esc(acctUser.email) + '</dd><dt>' + esc(m('acc_created')) + '</dt><dd>' + esc(f(acctUser.created_at)) + '</dd><dt>' + esc(m('acc_last')) + '</dt><dd>' + esc(f(acctUser.last_sign_in_at)) + '</dd>';
  }
  $('#pwForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, msg = $('#pwMsg'), a = f.pw1.value, b = f.pw2.value, btn = $('button[type=submit]', f);
    if (a.length < 10) { msg.className = 'form-msg err'; msg.textContent = m('pw_short'); return; }
    if (a !== b) { msg.className = 'form-msg err'; msg.textContent = m('pw_mismatch'); return; }
    btn.disabled = true; msg.className = 'form-msg'; msg.textContent = '';
    sb.auth.updateUser({ password: a }).then(function (r) {
      btn.disabled = false; f.reset();
      if (r.error) { msg.className = 'form-msg err'; msg.textContent = m('err') + r.error.message; return; }
      msg.className = 'form-msg ok'; msg.textContent = m('pw_done'); toast(m('pw_done'));
    });
  });
  $('#signAll').addEventListener('click', function () {
    if (!confirm(m('sign_all_q'))) return;
    sb.auth.signOut({ scope: 'global' }).then(function () { showLogin(); });
  });

  /* ---------- settings ---------- */
  var FIELDS = ['email', 'whatsapp', 'facebook', 'instagram', 'addr_1_en', 'addr_1_ar', 'addr_2_en', 'addr_2_ar', 'landmark_en', 'landmark_ar', 'map_url'];
  function loadSettings() {
    var f = $('#setForm');
    f.phone1.placeholder = (DEF.phones || [])[0] || ''; f.phone2.placeholder = (DEF.phones || [])[1] || '';
    FIELDS.forEach(function (k) { if (f[k]) f[k].placeholder = DEF[k] || ''; });
    sb.from('settings').select('value').eq('key', 'site').maybeSingle().then(function (r) {
      if (r.error) return fail(r.error);
      var v = (r.data && r.data.value) || {};
      f.phone1.value = (v.phones || [])[0] || ''; f.phone2.value = (v.phones || [])[1] || '';
      FIELDS.forEach(function (k) { if (f[k]) f[k].value = v[k] || ''; });
    });
  }
  $('#setForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, msg = $('#setMsg'), v = {}, bad = '';
    var p1 = f.phone1.value.replace(/[^\d]/g, ''), p2 = f.phone2.value.replace(/[^\d]/g, ''), wa = f.whatsapp.value.replace(/[^\d]/g, '');
    [p1, p2, wa].forEach(function (p) { if (p && !/^01\d{9}$/.test(p)) bad = m('bad_phone'); });
    ['facebook', 'instagram', 'map_url'].forEach(function (k) { var u = f[k].value.trim(); if (u && !/^https:\/\//.test(u)) bad = m('bad_url'); });
    if (bad) { msg.className = 'form-msg err'; msg.textContent = bad; return; }
    if (p1 || p2) v.phones = [p1, p2];
    FIELDS.forEach(function (k) { var x = f[k].value.trim(); if (x) v[k] = k === 'whatsapp' ? wa : x; });
    msg.className = 'form-msg'; msg.textContent = '';
    sb.from('settings').upsert({ key: 'site', value: v, updated_at: new Date().toISOString() }).then(function (r) {
      if (r.error) return fail(r.error);
      msg.className = 'form-msg ok'; msg.textContent = m('saved') + ' ✓'; toast(m('saved'));
    });
  });
})();
