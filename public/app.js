/* =====================================================================
   E TECH OFC — single-page app controller (no framework, no build step)
   - showView() router: hash (#/dashboard) + pretty paths (/settings)
   - wires the original chrome (sidebar, drawer, theme, language)
   - login state + every API call of server.js
   ===================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------ helpers */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function on(el, ev, fn) { if (el) el.addEventListener(ev, fn); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function nl2br(s) { return esc(s).replace(/\n/g, '<br/>'); }
  function digits(s) { return String(s == null ? '' : s).replace(/\D/g, ''); }
  function nfmt(n) { return Number(n || 0).toLocaleString(); }
  function fmtDate(v) {
    if (!v) return '';
    var d = new Date(v);
    if (isNaN(d.getTime())) return String(v);
    return d.toLocaleString();
  }
  function setText(id, value) { var el = document.getElementById(id); if (el) el.textContent = value == null ? '' : String(value); }
  function val(id) { var el = document.getElementById(id); return el ? el.value : ''; }
  function checked(id) { var el = document.getElementById(id); return !!(el && el.checked); }

  /* --------------------------------------------------------- app state */
  var TOKEN_KEY = 'et_token';
  var token = '';
  try { token = localStorage.getItem(TOKEN_KEY) || ''; } catch (e) { token = ''; }

  var VIEWS = ['home', 'auth', 'admin', 'dashboard', 'pair', 'profile', 'about', 'api', 'apipage', 'service', 'contact', 'feedback', 'fulldp', 'react', 'vote'];
  var VIEW_PATHS = {
    '/': 'home', '/index.html': 'home', '/index': 'home', '/home': 'home',
    '/bot': 'pair', '/pair': 'pair', '/create-bot': 'pair',
    '/settings': 'dashboard', '/dashboard': 'dashboard',
    '/profile': 'profile', '/about': 'about', '/api': 'api', '/apipage': 'apipage',
    '/service': 'service', '/services': 'service', '/contact': 'contact', '/feedback': 'feedback',
    '/fulldp': 'fulldp', '/whatsapp/react': 'react', '/whatsapp/vote': 'vote',
    '/announcement': 'announcement', '/announcements': 'announcement', '/news': 'announcement',
    '/chat': 'chat', '/community': 'chat', '/community-chat': 'chat',
    '/gifts': 'gifts', '/gift': 'gifts', '/leaderboard': 'gifts',
    '/login': 'auth', '/register': 'auth', '/signup': 'auth', '/auth': 'auth',
    '/admin': 'admin', '/admin-panel': 'admin'
  };

  var state = {
    user: null,
    view: '',
    gifts: [],
    gift: null,
    chatTimer: null,
    pairTimer: null,
    pairSession: null,
    admin: { users: [], anns: [], slots: [], gifts: [], chat: [] },
    adminLoaded: false
  };

  /* --------------------------------------------------------------- api */
  function api(path, opts) {
    opts = opts || {};
    var headers = Object.assign({ Accept: 'application/json' }, opts.headers || {});
    if (opts.body !== undefined) headers['Content-Type'] = 'application/json';
    if (token) headers.Authorization = 'Bearer ' + token;
    return fetch(path, {
      method: opts.method || 'GET',
      headers: headers,
      body: opts.body === undefined ? undefined : JSON.stringify(opts.body)
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (!res.ok || data.success === false) {
          var err = new Error(data.error || ('Request failed (' + res.status + ')'));
          err.status = res.status;
          throw err;
        }
        return data;
      });
    });
  }

  /* ------------------------------------------------------------- toast */
  var toastTimer = null;
  function toast(msg, bad) {
    var t = document.getElementById('etToast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'etToast';
      t.className = 'et-toast';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.className = 'et-toast show' + (bad ? ' bad' : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.className = 'et-toast'; }, 2800);
  }

  /* ------------------------------------------------------------ router */
  function viewFromHref(href) {
    if (!href) return null;
    var h = String(href).trim();
    if (h.indexOf('#/') === 0) return h.slice(2).split('?')[0];
    if (h.charAt(0) !== '/' || h.indexOf('//') === 0) return null;
    var p = h.split('?')[0].split('#')[0];
    return VIEW_PATHS[p] || null;
  }

  var onEnter = {};

  function render(name, force) {
    if (VIEWS.indexOf(name) < 0) name = 'home';
    if (!force && state.view === name) return;
    var prev = state.view;
    if (prev === 'chat') stopChatPoll();
    if (prev === 'pair') stopPairPoll();
    state.view = name;
    $$('#etech-main-content > section.view').forEach(function (s) {
      if (s.getAttribute('data-view') === name) s.removeAttribute('hidden');
      else s.setAttribute('hidden', '');
    });
    document.body.setAttribute('data-view', name);
    var sec = $('#etech-main-content > section.view[data-view="' + name + '"]');
    var label = sec ? sec.getAttribute('data-label') : '';
    document.title = (label ? label + ' — ' : '') + 'E TECH OFC';
    try { history.replaceState(null, '', '#/' + name); } catch (e) { /* ignore */ }
    $$('.nav-item, .d-item').forEach(function (a) {
      if (viewFromHref(a.getAttribute('href')) === name) a.classList.add('active');
      else a.classList.remove('active');
    });
    $$('#etBottomNav a').forEach(function (a) {
      if (a.getAttribute('data-go') === name) a.classList.add('active');
      else a.classList.remove('active');
    });
    closeDrawer();
    window.scrollTo(0, 0);
    if (onEnter[name]) onEnter[name]();
  }

  function go(name) {
    if (VIEWS.indexOf(name) < 0) name = 'home';
    if (state.view === name) { window.scrollTo(0, 0); return; }
    render(name);
  }

  function route() {
    var h = location.hash || '';
    var name = null;
    if (h.indexOf('#/') === 0) name = h.slice(2).split('?')[0];
    else if (h.length > 1 && h.charAt(0) === '#') name = VIEW_PATHS[h.slice(1)];
    if (!name) name = VIEW_PATHS[location.pathname] || null;
    if (VIEWS.indexOf(name) < 0) name = 'home';
    if (name !== state.view) render(name, true);
  }

  /* ------------------------------------------------------- link clicks */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;

    var goEl = t.closest('[data-go]');
    if (goEl) {
      e.preventDefault();
      go(goEl.getAttribute('data-go'));
      return;
    }

    var a = t.closest('a[href]');
    if (a) {
      var href = a.getAttribute('href') || '';
      if (href.indexOf('#/') === 0) { closeDrawer(); return; }        // normal hash navigation
      var v = viewFromHref(href);
      if (v) { e.preventDefault(); go(v); return; }
    }
  });

  /* ----------------------------------------------------- chrome wiring */
  function closeDrawer() { document.body.classList.remove('et-drawer-open'); }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme === 'light' ? 'light' : 'dark');
    try { localStorage.setItem('et_theme', theme === 'light' ? 'light' : 'dark'); } catch (e) { /* ignore */ }
    $$('.nt-theme-btn').forEach(function (b) {
      b.classList.toggle('is-light', theme === 'light');
      b.classList.toggle('is-dark', theme !== 'light');
    });
  }


  /* ------------------------------------------------------ site language */
  var ET_LANG_KEY = 'et_lang';
  var ET_TRANSLATIONS = {
    sw: {
      'Home':'Nyumbani','Dashboard':'Dashibodi','Pair Bot':'Unganisha Bot','Pair Code':'Msimbo wa kuunganisha','QR Scanner':'Kisoma QR',
      'Profile':'Wasifu','About':'Kuhusu','Bot Settings':'Mipangilio ya Bot','Feedback':'Maoni','Contact':'Mawasiliano','Explore':'Gundua',
      'Main':'Mkuu','Bot System':'Mfumo wa Bot','Service & Tools':'Huduma na zana','Support':'Usaidizi','Community':'Jumuiya',
      'English':'Kiingereza','Kiswahili':'Kiswahili','Arabic':'Kiarabu','🇬🇧 English':'🇬🇧 English','🇰🇪 Kiswahili':'🇰🇪 Kiswahili','🇸🇦 العربية':'🇸🇦 العربية',
      'Welcome to':'Karibu','Next Generation WhatsApp Automation':'Uendeshaji wa WhatsApp wa kizazi kipya',
      'Automate Your':'Fanya WhatsApp yako iwe otomatiki','WhatsApp':'WhatsApp',
      'A modern, secure and high-performance WhatsApp automation platform built for speed, control and effortless bot management.':'Jukwaa la kisasa na salama la kuendesha WhatsApp, lililoundwa kwa kasi, udhibiti na usimamizi rahisi wa bot.',
      'System Settings':'Mipangilio ya mfumo','Fast Pairing':'Uunganishaji wa haraka','Easy Control':'Udhibiti rahisi',
      'BOT STATUS':'HALI YA BOT','ALL SYSTEMS NORMAL':'MIFUMO YOTE INAENDELEA VIZURI','ACTIVE CONTROL CENTER':'KITUO HAI CHA UDHIBITI',
      'Bot Availability':'Upatikanaji wa Bot','Fast Response':'Majibu ya haraka','System Monitoring':'Ufuatiliaji wa mfumo','Smart Platform':'Jukwaa mahiri',
      'WHY E-TECH':'KWA NINI E-TECH','Built for speed.':'Imeundwa kwa kasi.','Designed for control.':'Imeundwa kwa udhibiti.',
      'Everything you need for a modern WhatsApp automation experience.':'Kila kitu unachohitaji kwa matumizi ya kisasa ya uendeshaji wa WhatsApp.',
      'Ultra Fast':'Ya kasi sana','Always Ready':'Tayari kila wakati','Stable':'Imara','Active':'Inatumika','Protected':'Imelindwa',
      'Launch System':'Fungua mfumo','General Settings':'Mipangilio ya jumla','Auto Replies':'Majibu ya kiotomatiki',
      'System Configuration':'Usanidi wa mfumo','Global Work Type':'Aina ya kazi ya jumla','Private':'Faragha','Bot Language':'Lugha ya Bot',
      'Command Prefix':'Kiambishi awali cha amri','Change Prefix':'Badilisha kiambishi awali','Status Automation':'Uendeshaji wa hali kiotomatiki',
      'Auto Status Seen':'Kuona hali kiotomatiki','View contacts statuses instantly':'Tazama hali za watu mara moja',
      'Auto Status React':'Kujibu hali kiotomatiki','React to statuses automatically':'Jibu hali kiotomatiki','Status Save':'Hifadhi hali',
      'Online':'Mtandaoni','Offline':'Nje ya mtandao','Create Bot':'Tengeneza Bot','Create free bot':'Tengeneza Bot bila malipo',
      'Start with your free bot':'Anza na Bot yako ya bila malipo','Open bot tools':'Fungua zana za Bot','Username':'Jina la mtumiaji',
      'Coins':'Sarafu','Pair bot':'Unganisha Bot','Services':'Huduma','WhatsApp Channel':'Kituo cha WhatsApp',
      'Channel Tools':'Zana za kituo','Tech Content':'Maudhui ya teknolojia','Soon':'Hivi karibuni','In development':'Inaendelezwa',
      'Open Full DP':'Fungua picha kamili','Full DP':'Picha kamili','Group':'Kikundi','Inbox':'Kikasha pokezi',
      'Upload':'Pakia','Upload Image':'Pakia picha','Save Footer':'Hifadhi sehemu ya chini','Set':'Weka','Public':'Hadharani',
      'Change Emoji':'Badilisha emoji','Auto Sticker React':'Majibu ya vibandiko kiotomatiki','All Chats':'Soga zote',
      'WhatsApp Number':'Nambari ya WhatsApp','Include country code without +':'Weka msimbo wa nchi bila +',
      'Generate Pair Code':'Tengeneza msimbo wa kuunganisha','Enter your WhatsApp number to get an 8-digit link code.':'Weka nambari yako ya WhatsApp ili upate msimbo wa kuunganisha wenye tarakimu 8.',
      'GET PAIRING CODE':'PATA MSIMBO WA KUUNGANISHA','Link on WhatsApp':'Unganisha kwenye WhatsApp',
      'Go to WhatsApp → Linked Devices → Link with phone number and paste the code.':'Nenda WhatsApp → Vifaa vilivyounganishwa → Unganisha kwa nambari ya simu na ubandike msimbo.',
      'Connecting':'Inaunganisha','Collapse':'Kunja','Create account':'Fungua akaunti','Sign in':'Ingia',
      'Welcome back':'Karibu tena','Password':'Nenosiri','Save':'Hifadhi','Cancel':'Ghairi','Search':'Tafuta',
      'Loading...':'Inapakia...','No feedback yet.':'Bado hakuna maoni.','Send':'Tuma','Submit':'Wasilisha',
      'Settings':'Mipangilio','Logout':'Toka','Sign out':'Toka','Announcement':'Tangazo','Announcements':'Matangazo',
      'Community':'Jumuiya','Gift':'Zawadi','Gifts':'Zawadi','Leaderboard':'Ubao wa washindi','Notifications':'Arifa'
    },
    ar: {
      'Home':'الرئيسية','Dashboard':'لوحة التحكم','Pair Bot':'ربط البوت','Pair Code':'رمز الربط','QR Scanner':'ماسح QR',
      'Profile':'الملف الشخصي','About':'حول','Bot Settings':'إعدادات البوت','Feedback':'الملاحظات','Contact':'اتصل بنا','Explore':'استكشف',
      'Main':'الرئيسية','Bot System':'نظام البوت','Service & Tools':'الخدمات والأدوات','Support':'الدعم','Community':'المجتمع',
      'English':'الإنجليزية','Kiswahili':'السواحيلية','Arabic':'العربية','🇬🇧 English':'🇬🇧 الإنجليزية','🇰🇪 Kiswahili':'🇰🇪 السواحيلية','🇸🇦 العربية':'🇸🇦 العربية',
      'Welcome to':'مرحباً بك في','Next Generation WhatsApp Automation':'أتمتة واتساب من الجيل التالي',
      'Automate Your':'قم بأتمتة','WhatsApp':'واتساب',
      'A modern, secure and high-performance WhatsApp automation platform built for speed, control and effortless bot management.':'منصة حديثة وآمنة وعالية الأداء لأتمتة واتساب، مصممة للسرعة والتحكم وإدارة البوت بسهولة.',
      'System Settings':'إعدادات النظام','Fast Pairing':'ربط سريع','Easy Control':'تحكم سهل',
      'BOT STATUS':'حالة البوت','ALL SYSTEMS NORMAL':'جميع الأنظمة تعمل بشكل طبيعي','ACTIVE CONTROL CENTER':'مركز التحكم النشط',
      'Bot Availability':'توفر البوت','Fast Response':'استجابة سريعة','System Monitoring':'مراقبة النظام','Smart Platform':'منصة ذكية',
      'WHY E-TECH':'لماذا E-TECH','Built for speed.':'مصمم للسرعة.','Designed for control.':'مصمم للتحكم.',
      'Everything you need for a modern WhatsApp automation experience.':'كل ما تحتاجه لتجربة أتمتة واتساب عصرية.',
      'Ultra Fast':'سريع للغاية','Always Ready':'جاهز دائماً','Stable':'مستقر','Active':'نشط','Protected':'محمي',
      'Launch System':'تشغيل النظام','General Settings':'الإعدادات العامة','Auto Replies':'الردود التلقائية',
      'System Configuration':'تهيئة النظام','Global Work Type':'نوع العمل العام','Private':'خاص','Bot Language':'لغة البوت',
      'Command Prefix':'بادئة الأوامر','Change Prefix':'تغيير البادئة','Status Automation':'أتمتة الحالة',
      'Auto Status Seen':'مشاهدة الحالات تلقائياً','View contacts statuses instantly':'عرض حالات جهات الاتصال فوراً',
      'Auto Status React':'التفاعل مع الحالات تلقائياً','React to statuses automatically':'التفاعل مع الحالات تلقائياً','Status Save':'حفظ الحالة',
      'Online':'متصل','Offline':'غير متصل','Create Bot':'إنشاء بوت','Create free bot':'إنشاء بوت مجاني',
      'Start with your free bot':'ابدأ باستخدام البوت المجاني','Open bot tools':'فتح أدوات البوت','Username':'اسم المستخدم',
      'Coins':'العملات','Pair bot':'ربط البوت','Services':'الخدمات','WhatsApp Channel':'قناة واتساب',
      'Channel Tools':'أدوات القناة','Tech Content':'محتوى تقني','Soon':'قريباً','In development':'قيد التطوير',
      'Open Full DP':'فتح الصورة كاملة','Full DP':'الصورة كاملة','Group':'مجموعة','Inbox':'الوارد',
      'Upload':'رفع','Upload Image':'رفع صورة','Save Footer':'حفظ التذييل','Set':'تعيين','Public':'عام',
      'Change Emoji':'تغيير الرمز التعبيري','Auto Sticker React':'تفاعل الملصقات تلقائياً','All Chats':'كل المحادثات',
      'WhatsApp Number':'رقم واتساب','Include country code without +':'أدخل رمز الدولة بدون +',
      'Generate Pair Code':'إنشاء رمز الربط','Enter your WhatsApp number to get an 8-digit link code.':'أدخل رقم واتساب للحصول على رمز ربط مكون من 8 أرقام.',
      'GET PAIRING CODE':'الحصول على رمز الربط','Link on WhatsApp':'الربط عبر واتساب',
      'Go to WhatsApp → Linked Devices → Link with phone number and paste the code.':'انتقل إلى واتساب ← الأجهزة المرتبطة ← الربط برقم الهاتف ثم أدخل الرمز.',
      'Connecting':'جارٍ الاتصال','Collapse':'طي','Create account':'إنشاء حساب','Sign in':'تسجيل الدخول',
      'Welcome back':'مرحباً بعودتك','Password':'كلمة المرور','Save':'حفظ','Cancel':'إلغاء','Search':'بحث',
      'Loading...':'جارٍ التحميل...','No feedback yet.':'لا توجد ملاحظات بعد.','Send':'إرسال','Submit':'إرسال',
      'Settings':'الإعدادات','Logout':'تسجيل الخروج','Sign out':'تسجيل الخروج','Announcement':'إعلان','Announcements':'الإعلانات',
      'Community':'المجتمع','Gift':'هدية','Gifts':'الهدايا','Leaderboard':'لوحة المتصدرين','Notifications':'الإشعارات'
    }
  };

  Object.assign(ET_TRANSLATIONS.sw, {"Instant control": "Udhibiti wa papo hapo", "CORE ONLINE": "KIINI KIKO MTANDAONI", "Dashboard Login": "Ingia kwenye dashibodi", "Access your E TECH bot control center.": "Fikia kituo cha udhibiti wa bot cha E TECH.", "SECURE CHANNEL": "KITUO SALAMA", "Use the WhatsApp number linked with your bot.": "Tumia nambari ya WhatsApp iliyounganishwa na bot yako.", "DASHBOARD PASSWORD": "NENOSIRI LA DASHIBODI", "Keep your dashboard credentials private.": "Weka taarifa zako za kuingia kwenye dashibodi kuwa za siri.", "ACCESS DASHBOARD": "FIKIA DASHIBODI", "Don't have a bot?": "Huna bot?", "Create one first and manage it from this portal.": "Tengeneza moja kwanza na uidhibiti kupitia tovuti hii.", "CREATE": "TENGENEZA", "Control Your": "Dhibiti", "WhatsApp Bot.": "Bot ya WhatsApp.", "Enter your bot credentials to access the E TECH control center with a secure and seamless experience.": "Weka taarifa za bot yako ili ufikie kituo cha udhibiti cha E TECH kwa usalama na urahisi.", "Pair Code": "Msimbo wa kuunganisha", "QR Scanner": "Kisoma QR", "Generate Pair Code": "Tengeneza msimbo wa kuunganisha", "Quick Deployment Guide": "Mwongozo wa haraka wa kuanzisha", "QUICK DEPLOYMENT GUIDE": "MWONGOZO WA HARAKA WA KUANZISHA", "NOTICE": "TAARIFA", "Bot Configuration & Web Settings": "Usanidi wa Bot na mipangilio ya tovuti", "Manage command prefix, auto-status view & react, AI chatbot, and active bot sessions.": "Dhibiti kiambishi cha amri, kutazama na kujibu hali kiotomatiki, chatbot ya AI na vipindi hai vya bot.", "Open Web Settings": "Fungua mipangilio ya tovuti", "Dashboard": "Dashibodi"});
  Object.assign(ET_TRANSLATIONS.ar, {"Instant control": "تحكم فوري", "CORE ONLINE": "النواة متصلة", "Dashboard Login": "تسجيل الدخول إلى لوحة التحكم", "Access your E TECH bot control center.": "ادخل إلى مركز التحكم ببوت E TECH.", "SECURE CHANNEL": "قناة آمنة", "Use the WhatsApp number linked with your bot.": "استخدم رقم واتساب المرتبط بالبوت.", "DASHBOARD PASSWORD": "كلمة مرور لوحة التحكم", "Keep your dashboard credentials private.": "حافظ على سرية بيانات دخول لوحة التحكم.", "ACCESS DASHBOARD": "الدخول إلى لوحة التحكم", "Don't have a bot?": "ليس لديك بوت؟", "Create one first and manage it from this portal.": "أنشئ بوتاً أولاً ثم أدره من هذه البوابة.", "CREATE": "إنشاء", "Control Your": "تحكم في", "WhatsApp Bot.": "بوت واتساب.", "Enter your bot credentials to access the E TECH control center with a secure and seamless experience.": "أدخل بيانات البوت للوصول إلى مركز تحكم E TECH بأمان وسلاسة.", "Pair Code": "رمز الربط", "QR Scanner": "ماسح QR", "Generate Pair Code": "إنشاء رمز الربط", "Quick Deployment Guide": "دليل النشر السريع", "QUICK DEPLOYMENT GUIDE": "دليل النشر السريع", "NOTICE": "تنبيه", "Bot Configuration & Web Settings": "إعداد البوت وإعدادات الموقع", "Manage command prefix, auto-status view & react, AI chatbot, and active bot sessions.": "إدارة بادئة الأوامر ومشاهدة الحالات والتفاعل معها تلقائياً وروبوت الدردشة وجلسات البوت النشطة.", "Open Web Settings": "فتح إعدادات الموقع", "Dashboard": "لوحة التحكم"});
  function etLangCode() {
    try { var code = localStorage.getItem(ET_LANG_KEY); return code === 'sw' || code === 'ar' ? code : 'en'; }
    catch (e) { return 'en'; }
  }
  function etTranslateText(value, code) {
    var dict = ET_TRANSLATIONS[code];
    if (!dict) return value;
    var key = String(value || '').replace(/\s+/g, ' ').trim();
    if (dict[key]) return dict[key];
    // Preserve surrounding whitespace when a text node is translated.
    return value;
  }
  function applyLanguage(code) {
    code = code === 'sw' || code === 'ar' ? code : 'en';
    try { localStorage.setItem(ET_LANG_KEY, code); } catch (e) {}
    var isArabic = code === 'ar';
    document.documentElement.lang = code === 'sw' ? 'sw' : code;
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.body.setAttribute('dir', isArabic ? 'rtl' : 'ltr');
    document.documentElement.classList.toggle('et-rtl', isArabic);
    document.body.classList.toggle('et-rtl', isArabic);

    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var node, nodes = [];
    while ((node = walker.nextNode())) nodes.push(node);
    nodes.forEach(function (n) {
      if (!n.__etOriginalText) n.__etOriginalText = n.nodeValue;
      n.nodeValue = code === 'en' ? n.__etOriginalText : etTranslateText(n.__etOriginalText, code);
    });
    $$('input[placeholder],textarea[placeholder],button[aria-label],a[aria-label],[title]').forEach(function (el) {
      ['placeholder','aria-label','title'].forEach(function (attr) {
        var original = el.getAttribute('data-et-original-' + attr);
        if (original === null) { original = el.getAttribute(attr); if (original !== null) el.setAttribute('data-et-original-' + attr, original); }
        if (original !== null) el.setAttribute(attr, code === 'en' ? original : etTranslateText(original, code));
      });
    });

    $$('.nt-lang-short').forEach(function (el) { el.textContent = code === 'ar' ? 'AR' : code === 'sw' ? 'SW' : 'EN'; });
    $$('.nt-lang-btn').forEach(function (el) {
      el.setAttribute('aria-label', code === 'ar' ? 'اللغة' : code === 'sw' ? 'Lugha' : 'Language');
    });
    $$('.lang-item').forEach(function (el) {
      var itemCode = el.getAttribute('data-language') || (/العربية/.test(el.textContent) ? 'ar' : /Kiswahili|සිංහල/.test(el.textContent) ? 'sw' : 'en');
      el.classList.toggle('active', itemCode === code);
      el.setAttribute('aria-selected', itemCode === code ? 'true' : 'false');
    });
    $$('.mobile-lang-item').forEach(function (el) {
      var itemCode = el.getAttribute('data-language') || (/العربية/.test(el.textContent) ? 'ar' : /Kiswahili|සිංහල/.test(el.textContent) ? 'sw' : 'en');
      el.classList.toggle('active', itemCode === code);
    });
    var menu = $('.lang-menu');
    if (menu) { menu.setAttribute('hidden', ''); menu.classList.remove('open'); }
    $$('.nt-lang-btn').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });

    // RTL is applied to the page shell while preserving phone numbers, codes and
    // code-like controls in their natural left-to-right direction.
    $$('.hb,.sb,.drawer,.view,.panel-container,.nh-page,.bot-container,.ab,.svc,.ct,.fd-page').forEach(function (el) {
      el.setAttribute('dir', isArabic ? 'rtl' : 'ltr');
    });
    $$('input[type="tel"],input[type="number"],input[type="email"],input[type="password"],code,pre,.number-input').forEach(function (el) { el.setAttribute('dir','ltr'); });
  }

  var etLanguageObserver = null;
  function watchLanguageChanges() {
    if (etLanguageObserver || !window.MutationObserver) return;
    etLanguageObserver = new MutationObserver(function (records) {
      var code = etLangCode();
      if (code === 'en') return;
      records.forEach(function (record) {
        record.addedNodes && record.addedNodes.forEach(function (added) {
          if (added.nodeType !== 1) return;
          var walker = document.createTreeWalker(added, NodeFilter.SHOW_TEXT), n;
          while ((n = walker.nextNode())) {
            if (!n.__etOriginalText) n.__etOriginalText = n.nodeValue;
            n.nodeValue = etTranslateText(n.__etOriginalText, code);
          }
          if (added.matches && added.matches('input[placeholder],textarea[placeholder],[title]')) {
            ['placeholder','title'].forEach(function (attr) {
              var orig = added.getAttribute('data-et-original-' + attr);
              if (orig === null) { orig = added.getAttribute(attr); if (orig !== null) added.setAttribute('data-et-original-' + attr, orig); }
              if (orig !== null) added.setAttribute(attr, etTranslateText(orig, code));
            });
          }
        });
      });
    });
    etLanguageObserver.observe(document.body, { childList: true, subtree: true });
  }

  function wireChrome() {
    var saved = 'dark';
    try { saved = localStorage.getItem('et_theme') || 'dark'; } catch (e) { /* ignore */ }
    applyTheme(saved);

    $$('.nt-theme-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        applyTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
      });
    });

    // Language menu: delegate clicks so taps on the icon, label, or chevron
    // all toggle the same menu reliably on touch devices.
    document.addEventListener('click', function (e) {
      var langButton = e.target.closest ? e.target.closest('.nt-lang-btn') : null;
      if (langButton) {
        e.preventDefault();
        e.stopPropagation();
        var wrap = langButton.closest('.lang');
        var menu = wrap ? wrap.querySelector('.lang-menu') : null;
        if (!menu) return;
        var opening = menu.hasAttribute('hidden') || !menu.classList.contains('open');
        if (opening) {
          menu.removeAttribute('hidden');
          menu.classList.add('open');
          langButton.classList.add('open');
          langButton.setAttribute('aria-expanded', 'true');
        } else {
          menu.setAttribute('hidden', '');
          menu.classList.remove('open');
          langButton.classList.remove('open');
          langButton.setAttribute('aria-expanded', 'false');
        }
        return;
      }
      if (!e.target.closest('.lang')) {
        $$('.lang-menu').forEach(function (m) { m.setAttribute('hidden', ''); m.classList.remove('open'); });
        $$('.nt-lang-btn').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); b.classList.remove('open'); });
      }
    });
    function chooseLanguage(item) {
      var code = item.getAttribute('data-language');
      if (!code) {
        var t = (item.textContent || '').trim();
        code = /العربية/.test(t) ? 'ar' : /Kiswahili|සිංහල/.test(t) ? 'sw' : 'en';
      }
      applyLanguage(code);
    }
    $$('.d-lang button').forEach(function (item, index) {
      item.setAttribute('data-language', index === 1 ? 'sw' : index === 2 ? 'ar' : 'en');
      item.classList.add('mobile-lang-item');
      item.addEventListener('click', function () { chooseLanguage(item); });
    });
    $$('.lang-item,.mobile-lang-item').forEach(function (item) {
      item.addEventListener('click', function () { chooseLanguage(item); });
      item.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); chooseLanguage(item); }
      });
    });
    applyLanguage(etLangCode());

    $$('.hb-collapse, .sb-collapse').forEach(function (b) {
      b.addEventListener('click', function () { document.body.classList.toggle('et-sb-collapsed'); });
    });

    $$('.hamburger-btn').forEach(function (b) {
      b.addEventListener('click', function () { document.body.classList.add('et-drawer-open'); });
    });
    $$('.drawer-close, .drawer-overlay').forEach(function (b) {
      b.addEventListener('click', closeDrawer);
    });
    $$('.drawer a').forEach(function (a) { a.addEventListener('click', closeDrawer); });
  }

  /* -------------------------------------------------------- bottom nav */
  function buildBottomNav() {
    if (document.getElementById('etBottomNav')) return;
    var items = [
      ['home', 'Home', 'M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z'],
      ['dashboard', 'Dashboard', 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z'],
      ['pair', 'Pair', 'M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1'],
      ['chat', 'Chat', 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z'],
      ['gifts', 'Gifts', 'M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8S10 3 7.5 4.5 8 8 12 8zM12 8s2-5 4.5-3.5S16 8 12 8z']
    ];
    var nav = document.createElement('nav');
    nav.id = 'etBottomNav';
    nav.className = 'et-bottom-nav';
    nav.setAttribute('aria-label', 'Primary');
    nav.innerHTML = items.map(function (it) {
      return '<a href="#/' + it[0] + '" data-go="' + it[0] + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + it[2] + '"/></svg><span>' + it[1] + '</span></a>';
    }).join('');
    document.body.appendChild(nav);
  }

  /* ------------------------------------------------------- install (PWA) */
  var deferredPrompt = null;
  function buildInstall() {
    if (document.getElementById('etInstallBtn')) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.id = 'etInstallBtn';
    b.className = 'et-install-btn';
    b.setAttribute('hidden', '');
    b.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg> Install App';
    b.addEventListener('click', function () {
      if (!deferredPrompt) { toast('Use your browser menu → “Add to Home screen”'); return; }
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function (res) {
        if (res && res.outcome === 'accepted') toast('App installed 🎉');
        deferredPrompt = null;
        b.setAttribute('hidden', '');
      }).catch(function () { deferredPrompt = null; });
    });
    document.body.appendChild(b);
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
    var b = document.getElementById('etInstallBtn');
    if (b) b.removeAttribute('hidden');
  });
  window.addEventListener('appinstalled', function () {
    var b = document.getElementById('etInstallBtn');
    if (b) b.setAttribute('hidden', '');
    toast('E TECH OFC installed 🎉');
  });

  function registerSW() {
    if (!('serviceWorker' in navigator)) return;
    if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js').catch(function () { /* offline shell unavailable */ });
    });
  }

  /* --------------------------------------------------------- auth state */
  function saveToken(t) {
    token = t || '';
    try { if (token) localStorage.setItem(TOKEN_KEY, token); else localStorage.removeItem(TOKEN_KEY); } catch (e) { /* ignore */ }
  }

  function refreshAuth() {
    if (!token) { state.user = null; renderAuthUI(); return Promise.resolve(null); }
    return api('/api/auth/me').then(function (d) {
      state.user = d.user || null;
      if (!state.user) saveToken('');
      renderAuthUI();
      return state.user;
    }).catch(function () { state.user = null; renderAuthUI(); return null; });
  }

  function renderAuthUI() {
    // Reuse the existing Google/GitHub account dashboard on the Profile screen.
    var profileGuest = document.querySelector('[data-view="profile"] [data-auth="guest"]');
    var authCard = document.querySelector('[data-view="auth"] .et-auth-card');
    if (profileGuest && authCard && !profileGuest.dataset.providersReady) {
      var providerCard = authCard.cloneNode(true);
      var closeLink = providerCard.querySelector('.et-auth-close');
      if (closeLink) closeLink.remove();
      profileGuest.appendChild(providerCard);
      profileGuest.dataset.providersReady = '1';
    }
    var profileView = document.querySelector('[data-view="profile"]');
    if (profileView) profileView.classList.toggle('profile-guest', !state.user);
    $$('[data-auth="guest"]').forEach(function (n) { if (state.user) n.setAttribute('hidden', ''); else n.removeAttribute('hidden'); });
    $$('[data-auth="user"]').forEach(function (n) { if (state.user) n.removeAttribute('hidden'); else n.setAttribute('hidden', ''); });
    $$('[data-admin-link]').forEach(function (n) {
      if (state.user && state.user.role === 'admin') n.removeAttribute('hidden'); else n.setAttribute('hidden', '');
    });

    var chip = document.getElementById('etUserChip');
    if (!chip) {
      chip = document.createElement('a');
      chip.id = 'etUserChip';
      chip.className = 'et-user-chip';
      var host = $('.hb-right') || $('header.hb') || $('#etech-locked-header');
      if (host) host.appendChild(chip);
    }
    if (state.user) {
      chip.setAttribute('href', '#/profile');
      chip.innerHTML = '<span class="et-chip-dot"></span><span>' + esc(state.user.username || 'Profile') + '</span>';
    } else {
      chip.setAttribute('href', '#/auth');
      chip.innerHTML = '<span class="et-chip-login">Sign in</span>';
    }

    var hint = document.getElementById('chatHint');
    if (hint) hint.textContent = state.user ? 'Chatting as ' + (state.user.username || 'you') : 'Sign in to join the conversation.';
    var apiCoins = document.getElementById('apiCoins');
    if (apiCoins) apiCoins.textContent = state.user ? nfmt(state.user.coins) : '—';
  }

  function authMsg(text, bad) {
    var el = document.getElementById('authMsg');
    if (!el) return;
    el.textContent = text || '';
    el.className = 'et-msg' + (bad ? ' bad' : '');
  }

  function setAuthTab(tab) {
    $$('[data-auth-tab]').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-auth-tab') === tab); });
    $$('[data-auth-panel]').forEach(function (p) { if (p.getAttribute('data-auth-panel') === tab) p.removeAttribute('hidden'); else p.setAttribute('hidden', ''); });
  }

  function wireAuth() {
    $$('[data-auth-tab]').forEach(function (b) {
      b.addEventListener('click', function () { setAuthTab(b.getAttribute('data-auth-tab')); authMsg(''); });
    });

    on(document.getElementById('loginForm'), 'submit', function (e) {
      e.preventDefault();
      var phone = digits(val('loginPhone'));
      var password = val('loginPassword');
      if (!phone || !password) { authMsg('Enter your phone number and password.', true); return; }
      authMsg('Signing in…');
      api('/api/auth/login', { method: 'POST', body: { phone: phone, password: password } }).then(function (d) {
        saveToken(d.token);
        state.user = d.user;
        renderAuthUI();
        authMsg('Welcome back, ' + d.user.username + '!');
        toast('Signed in as ' + d.user.username);
        go('dashboard');
      }).catch(function (err) { authMsg(err.message, true); });
    });

    on(document.getElementById('registerForm'), 'submit', function (e) {
      e.preventDefault();
      var payload = { username: val('regUsername'), phone: digits(val('regPhone')), password: val('regPassword') };
      if (!payload.username || payload.username.length < 3) { authMsg('Username must be at least 3 characters.', true); return; }
      if (payload.phone.length < 7) { authMsg('Enter a valid phone number with country code.', true); return; }
      if (payload.password.length < 6) { authMsg('Password must be at least 6 characters.', true); return; }
      authMsg('Creating your account…');
      api('/api/auth/register', { method: 'POST', body: payload }).then(function (d) {
        saveToken(d.token);
        state.user = d.user;
        renderAuthUI();
        authMsg('Account created — welcome, ' + d.user.username + '!');
        toast('Welcome to E TECH OFC, ' + d.user.username);
        go('dashboard');
      }).catch(function (err) { authMsg(err.message, true); });
    });

    on(document.getElementById('profLogout'), 'click', function () {
      saveToken('');
      state.user = null;
      renderAuthUI();
      toast('Signed out');
      go('home');
    });
  }

  /* ----------------------------------------------------------- dashboard */
  function loadDashboard() {
    if (!state.user) {
      if (token) refreshAuth().then(function (u) { if (u) loadDashboard(); });
      return;
    }
    api('/api/users/me').then(function (d) {
      state.user = d.user;
      renderAuthUI();
      setText('dashCoins', nfmt(d.user.coins));
      setText('dashBotStatus', d.user.botStatus || 'offline');
      setText('dashPaired', d.user.pairedBot || '—');
      setText('dashRank', d.stats && d.stats.rank ? '#' + d.stats.rank : '—');
      var s = d.user.settings || {};
      if ($('#setPrefix')) $('#setPrefix').value = s.prefix || '.';
      if ($('#setLang')) $('#setLang').value = s.language || 'en';
      if ($('#setWelcome')) $('#setWelcome').value = s.welcome || '';
      if ($('#setAutoReply')) $('#setAutoReply').checked = s.autoReply !== false;
      var box = document.getElementById('dashPairs');
      if (box) {
        var pairs = d.pairs || [];
        box.innerHTML = pairs.length ? pairs.map(function (p) {
          var cls = p.status === 'connected' ? 'ok' : p.status === 'expired' ? 'bad' : 'warn';
          return '<div class="et-item"><div class="et-item-top"><strong>' + esc(p.number || 'QR session') + '</strong>' +
            '<span class="et-badge ' + cls + '">' + esc(p.status) + '</span></div>' +
            '<p>' + esc(p.code || 'QR') + ' · ' + esc(fmtDate(p.created_at)) + '</p></div>';
        }).join('') : '<div class="et-empty">No pairing sessions yet.</div>';
      }
    }).catch(function (err) { toast(err.message, true); });
  }

  function wireDashboard() {
    on(document.getElementById('dashSettingsForm'), 'submit', function (e) {
      e.preventDefault();
      if (!state.user) { go('auth'); return; }
      var settings = {
        prefix: val('setPrefix') || '.',
        language: val('setLang') || 'en',
        welcome: val('setWelcome') || '',
        autoReply: checked('setAutoReply')
      };
      api('/api/users/me', { method: 'PUT', body: { settings: settings } }).then(function (d) {
        state.user = d.user;
        toast('Settings saved ✓');
      }).catch(function (err) { toast(err.message, true); });
    });
  }

  /* ------------------------------------------------------------- profile */
  function loadProfile() {
    if (!state.user) {
      if (token) refreshAuth().then(function (u) { if (u) loadProfile(); });
      return;
    }
    api('/api/users/me').then(function (d) {
      state.user = d.user;
      renderAuthUI();
      setText('profName', d.user.username);
      setText('profPhone', d.user.phone || '—');
      setText('profRole', d.user.role);
      setText('profCoins', nfmt(d.user.coins));
      setText('profBot', d.user.pairedBot || 'not paired');
      setText('profJoined', fmtDate(d.user.createdAt));
      setText('profGiftsSent', d.stats.giftsSent);
      setText('profGiftsGot', d.stats.giftsReceived);
      setText('profRank', '#' + d.stats.rank);
      if ($('#profUsername')) $('#profUsername').value = d.user.username || '';
    }).catch(function (err) { toast(err.message, true); });
  }

  function wireProfile() {
    on(document.getElementById('profForm'), 'submit', function (e) {
      e.preventDefault();
      if (!state.user) { go('auth'); return; }
      api('/api/users/me', { method: 'PUT', body: { username: val('profUsername') } }).then(function (d) {
        state.user = d.user;
        renderAuthUI();
        loadProfile();
        toast('Profile updated ✓');
      }).catch(function (err) { toast(err.message, true); });
    });
  }

  /* ------------------------------------------------------ announcements */
  function loadAnnouncements() {
    var box = document.getElementById('annList');
    if (!box) return;
    api('/api/announcement').then(function (d) {
      var list = d.announcements || [];
      box.innerHTML = list.length ? list.map(function (a) {
        return '<article class="et-item"><div class="et-item-top"><strong>' + (a.pinned ? '📌 ' : '') + esc(a.title) +
          '</strong><time>' + esc(fmtDate(a.created_at)) + '</time></div><p>' + nl2br(a.body) + '</p></article>';
      }).join('') : '<div class="et-empty">No announcements yet.</div>';
    }).catch(function (err) {
      box.innerHTML = '<div class="et-empty">Could not load announcements: ' + esc(err.message) + '</div>';
    });
  }

  /* ---------------------------------------------------------------- chat */
  function chatHtml(m) {
    var mine = state.user && Number(m.user_id) === Number(state.user.id);
    return '<div class="et-msg' + (mine ? ' mine' : '') + '"><span class="who">' + esc(m.username || 'User') + '</span>' +
      esc(m.text) + '<span class="when">' + esc(fmtDate(m.created_at)) + '</span></div>';
  }

  function loadChat() {
    var box = document.getElementById('chatBox');
    if (!box) return Promise.resolve();
    return api('/api/chat?limit=80').then(function (d) {
      var msgs = d.messages || [];
      var nearBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 90;
      box.innerHTML = msgs.length ? msgs.map(chatHtml).join('') : '<div class="et-empty">No messages yet. Say hello 👋</div>';
      if (nearBottom || box.getAttribute('data-fresh') !== '1') { box.scrollTop = box.scrollHeight; box.setAttribute('data-fresh', '1'); }
      setText('chatOnline', msgs.length ? 'Community chat · ' + msgs.length + ' messages' : 'Community chat');
    }).catch(function (err) {
      if (!box.getAttribute('data-fresh')) box.innerHTML = '<div class="et-empty">Chat unavailable: ' + esc(err.message) + '</div>';
    });
  }

  function startChatPoll() {
    stopChatPoll();
    state.chatTimer = setInterval(function () { if (state.view === 'chat') loadChat(); }, 7000);
  }
  function stopChatPoll() {
    if (state.chatTimer) { clearInterval(state.chatTimer); state.chatTimer = null; }
  }

  function wireChat() {
    on(document.getElementById('chatForm'), 'submit', function (e) {
      e.preventDefault();
      var input = document.getElementById('chatInput');
      var text = input ? input.value.trim() : '';
      if (!text) return;
      if (!state.user) { toast('Sign in to chat', true); go('auth'); return; }
      api('/api/chat', { method: 'POST', body: { text: text } }).then(function () {
        if (input) input.value = '';
        loadChat();
      }).catch(function (err) { toast(err.message, true); });
    });
    on(document.getElementById('chatRefresh'), 'click', function () { loadChat(); });
  }

  /* --------------------------------------------------------------- gifts */
  function renderLeaderboard(d) {
    function rows(list, kind) {
      if (!list || !list.length) return '<div class="et-empty">Nothing here yet.</div>';
      return list.map(function (r, i) {
        return '<div class="et-lb-row"><span class="rank">' + (i + 1) + '</span><span class="who">' + esc(r.username || 'User') + '</span>' +
          '<span class="val">' + (kind === 'richest' ? nfmt(r.coins) + ' coins' : nfmt(r.total) + ' coins') + '</span></div>';
      }).join('');
    }
    var sent = document.getElementById('lbSent');
    var recv = document.getElementById('lbReceived');
    var rich = document.getElementById('lbRichest');
    if (sent) sent.innerHTML = rows(d.sent, 'sent');
    if (recv) recv.innerHTML = rows(d.received, 'received');
    if (rich) rich.innerHTML = rows(d.richest, 'richest');
  }

  function loadGifts() {
    api('/api/gifts').then(function (d) {
      state.gifts = d.gifts || [];
      var grid = document.getElementById('giftGrid');
      if (grid) {
        grid.innerHTML = state.gifts.length ? state.gifts.map(function (g) {
          var sel = state.gift && state.gift.id === g.id ? ' selected' : '';
          return '<button type="button" class="et-gift' + sel + '" data-gift="' + g.id + '"><span class="emoji">' + esc(g.emoji) + '</span>' +
            '<span class="name">' + esc(g.name) + '</span><span class="price">' + nfmt(g.price) + ' coins</span></button>';
        }).join('') : '<div class="et-empty">No gifts in the catalogue yet.</div>';
      }
      var recent = document.getElementById('giftRecent');
      if (recent) {
        recent.innerHTML = (d.recent || []).length ? d.recent.map(function (ev) {
          return '<div class="et-item"><div class="et-item-top"><strong>' + esc(ev.emoji) + ' ' + esc(ev.from_name) + ' → ' + esc(ev.to_name) +
            '</strong><time>' + esc(fmtDate(ev.created_at)) + '</time></div>' + (ev.message ? '<p>' + esc(ev.message) + '</p>' : '') + '</div>';
        }).join('') : '<div class="et-empty">No gifts sent yet.</div>';
      }
    }).catch(function (err) { toast(err.message, true); });

    api('/api/gifts/leaderboard').then(renderLeaderboard).catch(function () { /* ignore */ });

    if (token) {
      api('/api/users/me').then(function (d) {
        state.user = d.user;
        renderAuthUI();
        setText('giftCoins', nfmt(d.user.coins));
        setText('giftSentCount', d.stats.giftsSent);
        setText('giftGotCount', d.stats.giftsReceived);
        setText('giftClock', new Date().toLocaleTimeString());
      }).catch(function () { /* ignore */ });
    } else {
      setText('giftCoins', '—');
    }
  }

  function wireGifts() {
    var grid = document.getElementById('giftGrid');
    if (grid) {
      grid.addEventListener('click', function (e) {
        var b = e.target.closest ? e.target.closest('[data-gift]') : null;
        if (!b) return;
        var id = Number(b.getAttribute('data-gift'));
        state.gift = state.gifts.filter(function (g) { return Number(g.id) === id; })[0] || null;
        $$('.et-gift', grid).forEach(function (g) { g.classList.toggle('selected', g === b); });
        var picked = document.getElementById('giftPicked');
        if (picked && state.gift) picked.textContent = 'Selected: ' + state.gift.emoji + ' ' + state.gift.name + ' — ' + state.gift.price + ' coins';
      });
    }

    on(document.getElementById('giftForm'), 'submit', function (e) {
      e.preventDefault();
      if (!state.user) { toast('Sign in to send gifts', true); go('auth'); return; }
      if (!state.gift) { toast('Pick a gift first', true); return; }
      var to = digits(val('giftTo'));
      if (to.length < 7) { toast('Enter the recipient phone number', true); return; }
      api('/api/gifts/send', { method: 'POST', body: { giftId: state.gift.id, toPhone: to, message: val('giftMsg') } }).then(function (d) {
        toast('Gift sent ✓');
        var f = document.getElementById('giftForm');
        if (f) f.reset();
        if (d.coins !== undefined) setText('giftCoins', nfmt(d.coins));
        loadGifts();
      }).catch(function (err) { toast(err.message, true); });
    });

    $$('#lbTabs [data-lb]').forEach(function (b) {
      b.addEventListener('click', function () {
        var which = b.getAttribute('data-lb');
        $$('#lbTabs [data-lb]').forEach(function (x) { x.classList.toggle('active', x === b); });
        $$('[data-lbpanel]').forEach(function (p) { if (p.getAttribute('data-lbpanel') === which) p.removeAttribute('hidden'); else p.setAttribute('hidden', ''); });
      });
    });
  }

  /* ------------------------------------------------------- api / react */
  function loadApiView() {
    if (state.user) { setText('apiCoins', nfmt(state.user.coins)); return; }
    if (token) refreshAuth().then(function (u) { if (u) setText('apiCoins', nfmt(u.coins)); });
  }

  function wireReact() {
    on(document.getElementById('reactForm'), 'submit', function (e) {
      e.preventDefault();
      if (!state.user) { toast('Sign in first', true); go('auth'); return; }
      var settings = { autoReactChannel: val('reactChannel'), autoReactEmoji: val('reactEmoji') || '🔥' };
      api('/api/users/me', { method: 'PUT', body: { settings: settings } }).then(function (d) {
        state.user = d.user;
        toast('Channel saved ✓');
      }).catch(function (err) { toast(err.message, true); });
    });
  }

  /* ---------------------------------------------------------------- pair */
  function pairMsg(html, bad) {
    var box = document.getElementById('etPairResult');
    if (!box) return;
    box.style.display = 'block';
    box.innerHTML = '<div class="et-item' + (bad ? '' : '') + '">' + html + '</div>';
  }


  function copyPairCode(code) {
    var value = String(code || '').trim();
    if (!value) return Promise.resolve(false);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(value).then(function () { return true; }).catch(function () { return fallbackCopy(value); });
    }
    return Promise.resolve(fallbackCopy(value));
  }

  function fallbackCopy(value) {
    var field = document.createElement('textarea');
    field.value = value;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed'; field.style.opacity = '0';
    document.body.appendChild(field); field.select();
    var copied = false;
    try { copied = document.execCommand('copy'); } catch (e) { copied = false; }
    field.remove();
    return copied;
  }

  function stopPairPoll() {
    if (state.pairTimer) { clearInterval(state.pairTimer); state.pairTimer = null; }
  }

  function startPairPoll(sessionId) {
    stopPairPoll();
    state.pairSession = sessionId;
    state.pairTimer = setInterval(function () {
      api('/api/pair/status/' + encodeURIComponent(sessionId)).then(function (d) {
        var st = d.status || (d.session && d.session.status);
        var el = document.getElementById('etPairStatus');
        if (el) el.textContent = st;
        if (st === 'connected') {
          stopPairPoll();
          toast('Bot connected 🎉');
          var box = document.getElementById('etPairResult');
          if (box) box.innerHTML = '<div class="et-item"><div class="et-item-top"><strong>✅ Bot connected</strong><span class="et-badge ok">connected</span></div><p>The number is now linked to your account.</p><div class="et-row"><a class="et-btn sm" href="#/dashboard">Open dashboard</a></div></div>';
          if (state.user) refreshAuth();
        } else if (st === 'expired') {
          stopPairPoll();
          var b2 = document.getElementById('etPairResult');
          if (b2) b2.innerHTML = '<div class="et-item"><div class="et-item-top"><strong>Session expired</strong><span class="et-badge bad">expired</span></div><p>Request a new pairing code.</p></div>';
        }
      }).catch(function () { /* keep polling */ });
    }, 3000);
  }

  function wirePair() {
    var sec = $('section[data-view="pair"]');
    if (!sec || sec.getAttribute('data-pair-wired') === '1') return;
    sec.setAttribute('data-pair-wired', '1');

    var tel = sec.querySelector('input[type="tel"]') || sec.querySelector('input');
    var primary = sec.querySelector('button.primary-btn');
    var numberLabel = tel ? tel.closest('.number-input') : null;
    var numberHint = tel ? tel.closest('.number-input') : null;
    if (numberLabel) numberLabel = numberLabel.previousElementSibling;
    if (tel && tel.closest('.card-content')) {
      var content = tel.closest('.card-content');
      numberHint = content.querySelector('.number-hint');
    }
    var heading = sec.querySelector('.card-header h2');
    var description = sec.querySelector('.card-header p');

    if (tel) {
      tel.value = '';
      tel.readOnly = false;
      tel.removeAttribute('readonly');
      tel.setAttribute('placeholder', 'Example: 254726476468');
      tel.setAttribute('aria-label', 'WhatsApp number with country code');
      tel.setAttribute('inputmode', 'numeric');
      tel.setAttribute('autocomplete', 'tel');
    }
    if (primary) {
      primary.disabled = false;
      primary.removeAttribute('disabled');
      primary.setAttribute('aria-disabled', 'false');
    }

    var result = document.createElement('div');
    result.id = 'etPairResult';
    result.style.display = 'none';
    if (primary && primary.parentNode) primary.parentNode.insertBefore(result, primary);
    else sec.appendChild(result);

    var modeSwitcher = sec.querySelector('.mode-switcher');
    var tabButtons = modeSwitcher ? Array.prototype.slice.call(modeSwitcher.querySelectorAll('button')) :
      $$('button', sec).filter(function (b) {
        return /pair code|qr scanner/i.test((b.textContent || '').replace(/\s+/g, ' ').trim());
      });
    var pairTab = tabButtons.find(function (b) { return /pair code/i.test(b.textContent || ''); });
    var qrTab = tabButtons.find(function (b) { return /qr scanner/i.test(b.textContent || ''); });
    var currentMode = 'pair';

    function setMode(mode) {
      currentMode = mode;
      tabButtons.forEach(function (b) { b.classList.toggle('active', b === (mode === 'qr' ? qrTab : pairTab)); });
      if (tel) {
        var wrap = tel.closest('.number-input');
        if (wrap) wrap.style.display = mode === 'qr' ? 'none' : '';
        tel.style.display = mode === 'qr' ? 'none' : '';
      }
      if (numberLabel) numberLabel.style.display = mode === 'qr' ? 'none' : '';
      if (numberHint) numberHint.style.display = mode === 'qr' ? 'none' : '';
      if (primary) primary.style.display = mode === 'qr' ? 'none' : '';
      if (heading) heading.textContent = mode === 'qr' ? 'Scan QR Code' : 'Generate Pair Code';
      if (description) description.textContent = mode === 'qr'
        ? 'Open WhatsApp → Linked devices and scan the live QR code.'
        : 'Enter your WhatsApp number to get an 8-digit link code.';
      if (mode === 'pair') {
        stopPairPoll();
        result.style.display = 'none';
      }
    }

    function showQr() {
      setMode('qr');
      result.style.display = 'block';
      pairMsg('<div class="et-item-top"><strong>Scan QR Code</strong><span class="et-badge warn">CONNECTING</span></div><p>Connecting to your bot server and preparing a scannable WhatsApp image.</p>');
      requestQr();
    }

    function requestQr() {
      result.style.display = 'block';
      api('/api/pair/qr', { method: 'POST', body: {} }).then(function (d) {
        var image = typeof d.qrImage === 'string' ? d.qrImage.trim() : '';
        // Never render the raw QR payload as text. The API must return an image URL/data URI.
        if (!image || (!/^data:image\//i.test(image) && !/^https?:\/\//i.test(image))) {
          throw new Error('The bot server did not return a QR image. Please check the bot server QR endpoint.');
        }
        pairMsg(
          '<div class="et-item-top"><strong>Scan the QR with WhatsApp</strong><span class="et-badge warn" id="etPairStatus">' + esc(d.status || 'waiting') + '</span></div>' +
          '<p>Open WhatsApp → Linked devices → Link a device, then scan this image.</p>' +
          '<div style="display:flex;justify-content:center;margin:16px auto;padding:10px;background:#fff;border-radius:16px;width:min(320px,100%);box-sizing:border-box">' +
          '<img id="etLiveQrImage" alt="Live WhatsApp linking QR code" src="' + esc(image) + '" style="display:block;width:100%;height:auto;max-width:300px;image-rendering:pixelated" />' +
          '</div><button type="button" id="etRefreshQr" class="et-btn sm">↻ REFRESH QR CODE</button>' +
          '<p class="et-small et-muted">Scan this QR using WhatsApp → Linked devices. The QR session expires; refresh to request a new one.</p>'
        );
        var refresh = document.getElementById('etRefreshQr');
        if (refresh) refresh.addEventListener('click', function () {
          stopPairPoll();
          refresh.disabled = true;
          refresh.textContent = 'GENERATING…';
          requestQr();
        });
        startPairPoll(d.sessionId);
      }).catch(function (err) {
        pairMsg('<strong>Could not load QR image</strong><p>' + esc(err.message || 'QR request failed.') + '</p><button type="button" id="etRetryQr" class="et-btn sm">↻ TRY AGAIN</button>', true);
        var retry = document.getElementById('etRetryQr');
        if (retry) retry.addEventListener('click', requestQr);
      });
    }

    tabButtons.forEach(function (b) {
      b.addEventListener('click', function (event) {
        if (event) event.preventDefault();
        if (/qr scanner/i.test(b.textContent || '')) showQr();
        else setMode('pair');
      });
    });

    if (primary) {
      primary.addEventListener('click', function (event) {
        if (event) event.preventDefault();
        if (currentMode !== 'pair' || primary.dataset.requesting === '1') return;
        var number = digits(tel ? tel.value : '');
        if (number.length < 7 || number.length > 15) {
          pairMsg('<strong>Enter a valid WhatsApp number</strong><p>Include your country code without +. Example: 254726476468</p>', true);
          if (tel) tel.focus();
          return;
        }
        primary.dataset.requesting = '1';
        primary.disabled = true;
        primary.setAttribute('aria-disabled', 'true');
        primary.dataset.originalLabel = primary.innerHTML;
        primary.innerHTML = '<span>REQUESTING CODE…</span>';
        api('/api/pair/start', { method: 'POST', body: { number: number } }).then(function (d) {
          if (!d.code) throw new Error('The bot server did not return a pairing code.');
          pairMsg('<div class="et-pair-result-card">' +
            '<div class="et-pair-result-heading"><span class="et-pair-ready-icon" aria-hidden="true">✓</span>' +
            '<div class="et-pair-result-title"><strong>CODE GENERATED</strong><p class="et-pair-ready">Ready to link device</p></div>' +
            '<span class="et-badge ok">READY</span></div>' +
            '<div class="et-pair-code-panel"><p id="etGeneratedPairCode" class="et-pair-code">' + esc(d.code) + '</p>' +
            '<div id="etCopyPairFeedback" class="et-pair-copy-status">✓ &nbsp; COPIED TO CLIPBOARD</div></div>' +
            '<p class="et-small et-muted et-pair-instructions"><span aria-hidden="true">▯</span> &nbsp; Open WhatsApp → Linked Devices → Link with phone number and enter the code.</p>' +
            '</div>');
          // Copy automatically; the green status strip mirrors the supplied reference screenshot.
          copyPairCode(d.code).then(function (ok) {
            var feedback = document.getElementById('etCopyPairFeedback');
            if (feedback) {
              feedback.textContent = ok ? '✓  COPIED TO CLIPBOARD' : 'SELECT THE CODE TO COPY';
              feedback.classList.toggle('is-copied', !!ok);
              feedback.classList.toggle('copy-unavailable', !ok);
            }
          });
          startPairPoll(d.sessionId);
        }).catch(function (err) {
          pairMsg('<strong>Could not create a pairing code</strong><p>' + esc(err.message) + '</p>', true);
        }).then(function () {
          primary.dataset.requesting = '0';
          primary.disabled = false;
          primary.setAttribute('aria-disabled', 'false');
          if (primary.dataset.originalLabel) primary.innerHTML = primary.dataset.originalLabel;
        });
      });
    }

    setMode('pair');
    $$('button', sec).forEach(function (b) {
      if (b.classList.contains('btn-dashboard') || b.classList.contains('btn-settings')) b.addEventListener('click', function () { go('dashboard'); });
      if (b.classList.contains('footer-pill')) b.addEventListener('click', function () { go(b.classList.contains('accent') ? 'dashboard' : 'home'); });
    });
  }

  /* --------------------------------------------------------------- admin */
  function adminTab(tab) {
    $$('#adminTabs [data-atab]').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-atab') === tab); });
    $$('.et-admin-panel').forEach(function (p) { if (p.getAttribute('data-panel') === tab) p.removeAttribute('hidden'); else p.setAttribute('hidden', ''); });
  }

  function adminGuard(html) {
    var guard = document.getElementById('adminGuard');
    var body = document.getElementById('adminApp');
    if (guard) { guard.innerHTML = html; guard.removeAttribute('hidden'); }
    if (body) body.setAttribute('hidden', '');
  }

  function ensureAdminView() {
    var main = document.getElementById('etech-main-content');
    if (!main || document.querySelector('section.view[data-view="admin"]')) return;
    var sec = document.createElement('section');
    sec.className = 'view et-view'; sec.setAttribute('data-view', 'admin'); sec.setAttribute('data-label', 'Admin Panel'); sec.hidden = true;
    sec.innerHTML = '<div class="et-wrap"><header class="et-head"><span class="et-eyebrow">OWNER CONTROL</span><h1>Admin Panel</h1><p>Owner account details and administrator access.</p></header><div id="adminGuard" class="et-card" hidden></div><div id="adminApp"><div class="et-card" style="margin-bottom:16px"><h2>Owner information</h2><div class="et-grid"><div><span class="et-muted et-small">MY WHATSAPP NUMBER</span><strong>254726476468</strong></div><div><span class="et-muted et-small">OWNER EMAIL</span><strong>affiliateguru547@gmail.com</strong></div><div><span class="et-muted et-small">SECOND EMAIL</span><strong>kingredbot73@gmail.com</strong></div><div><span class="et-muted et-small">GITHUB USERNAME</span><strong id="adminGithubName">Configure GITHUB_USERNAME</strong></div></div><p class="et-muted et-small" style="margin-top:14px">Passwords and OAuth secrets are never displayed in the admin panel. Set ADMIN_PASSWORD, GITHUB_CLIENT_SECRET and GOOGLE_CLIENT_SECRET in your hosting environment variables.</p></div><div id="adminStats" class="et-grid et-grid-4"></div><div class="et-card"><h2>Account administration</h2><p class="et-muted">Use the existing user-management tools in your database/admin API. OAuth sign-in is enabled after provider credentials are configured.</p><p><a class="et-btn ghost" href="#/dashboard">Dashboard login</a></p></div></div></div>';
    main.appendChild(sec);
  }

  function enterAdmin() {
    ensureAdminView();
    if (!state.user) {
      adminGuard('<h3>Admin area</h3><p class="et-muted">Sign in with an administrator account to open this page.</p><div class="et-row"><a class="et-btn" href="#/dashboard">Sign in</a></div>');
      return;
    }
    if (state.user.role !== 'admin') {
      adminGuard('<h3>Access denied</h3><p class="et-muted">This page is only available for administrators.</p><div class="et-row"><a class="et-btn ghost" href="#/home">Back to home</a></div>');
      return;
    }
    var guard = document.getElementById('adminGuard');
    var body = document.getElementById('adminApp');
    if (guard) guard.setAttribute('hidden', '');
    if (body) body.removeAttribute('hidden');
    adminTab('overview');
    loadAdminStats();
    api('/api/admin/owner').then(function (d) { var name = document.getElementById('adminGithubName'); if (name) name.textContent = d.githubUsername || 'dms124210-design'; }).catch(function () {});
    loadAdminUsers();
    loadAdminAnns();
    loadAdminSlots();
    loadAdminGifts();
    loadAdminChat();
    loadAdminSettings();
  }

  function loadAdminStats() {
    api('/api/admin/stats').then(function (d) {
      var s = d.stats || {};
      var cards = [
        ['Total users', s.users], ['New (7d)', s.newUsers], ['Active (24h)', s.activeUsers],
        ['Paired bots', s.pairedBots], ['Online bots', s.onlineBots], ['Announcements', s.announcements],
        ['Chat messages', s.chats], ['Gifts sent', s.gifts], ['Slots', s.slots], ['Auto-reply rules', s.autoreply]
      ];
      var box = document.getElementById('adminStats');
      if (box) box.innerHTML = cards.map(function (c) {
        return '<div class="et-card et-stat"><span class="et-stat-label">' + esc(c[0]) + '</span><strong>' + nfmt(c[1]) + '</strong></div>';
      }).join('');
    }).catch(function (err) { toast(err.message, true); });
  }

  function loadAdminUsers(q) {
    api('/api/admin/users' + (q ? '?q=' + encodeURIComponent(q) : '')).then(function (d) {
      state.admin.users = d.users || [];
      var tb = document.getElementById('adminUsersBody');
      if (!tb) return;
      tb.innerHTML = state.admin.users.map(function (u) {
        var st = u.banned ? '<span class="et-badge bad">banned</span>' : '<span class="et-badge ok">active</span>';
        return '<tr><td>' + u.id + '</td><td><strong>' + esc(u.username) + '</strong></td><td>' + esc(u.phone || '—') + '</td><td>' + esc(u.role) + '</td>' +
          '<td>' + nfmt(u.coins) + '</td><td>' + esc(u.botStatus || 'offline') + '</td><td>' + st + '</td>' +
          '<td><div class="et-row"><button class="et-btn ghost sm" data-act="u-ban" data-id="' + u.id + '">' + (u.banned ? 'Unban' : 'Ban') + '</button>' +
          '<button class="et-btn ghost sm" data-act="u-role" data-id="' + u.id + '">' + (u.role === 'admin' ? 'Make user' : 'Make admin') + '</button>' +
          '<button class="et-btn ghost sm" data-act="u-coins" data-id="' + u.id + '">Coins</button>' +
          '<button class="et-btn danger sm" data-act="u-del" data-id="' + u.id + '">Delete</button></div></td></tr>';
      }).join('') || '<tr><td colspan="8"><div class="et-empty">No users found.</div></td></tr>';
    }).catch(function (err) { toast(err.message, true); });
  }

  function loadAdminAnns() {
    api('/api/announcement').then(function (d) {
      state.admin.anns = d.announcements || [];
      var box = document.getElementById('adminAnnList');
      if (!box) return;
      box.innerHTML = state.admin.anns.length ? state.admin.anns.map(function (a) {
        return '<div class="et-item"><div class="et-item-top"><strong>' + (a.pinned ? '📌 ' : '') + esc(a.title) + '</strong><time>' + esc(fmtDate(a.created_at)) + '</time></div>' +
          '<p>' + nl2br(a.body) + '</p><div class="et-row" style="margin-top:8px">' +
          '<button class="et-btn ghost sm" data-act="a-pin" data-id="' + a.id + '" data-v="' + (a.pinned ? '0' : '1') + '">' + (a.pinned ? 'Unpin' : 'Pin') + '</button>' +
          '<button class="et-btn danger sm" data-act="a-del" data-id="' + a.id + '">Delete</button></div></div>';
      }).join('') : '<div class="et-empty">No announcements.</div>';
    }).catch(function (err) { toast(err.message, true); });
  }

  function loadAdminSlots() {
    api('/api/admin/slots').then(function (d) {
      state.admin.slots = d.slots || [];
      var box = document.getElementById('adminSlots');
      if (!box) return;
      box.innerHTML = state.admin.slots.length ? state.admin.slots.map(function (s) {
        return '<div class="et-item"><div class="et-item-top"><strong>' + esc(s.name) + '</strong><span class="et-badge ' + (s.active ? 'ok' : 'bad') + '">' + (s.active ? 'active' : 'off') + '</span></div>' +
          '<p>' + esc(s.region) + ' · ' + nfmt(s.used) + '/' + nfmt(s.capacity) + ' used</p><div class="et-row" style="margin-top:8px">' +
          '<button class="et-btn ghost sm" data-act="s-toggle" data-id="' + s.id + '" data-v="' + (s.active ? '0' : '1') + '">' + (s.active ? 'Disable' : 'Enable') + '</button>' +
          '<button class="et-btn danger sm" data-act="s-del" data-id="' + s.id + '">Delete</button></div></div>';
      }).join('') : '<div class="et-empty">No slots.</div>';
    }).catch(function (err) { toast(err.message, true); });
  }

  function loadAdminGifts() {
    api('/api/admin/gifts').then(function (d) {
      state.admin.gifts = d.gifts || [];
      var box = document.getElementById('adminGiftList');
      if (box) box.innerHTML = state.admin.gifts.length ? state.admin.gifts.map(function (g) {
        return '<div class="et-item"><div class="et-item-top"><strong>' + esc(g.emoji) + ' ' + esc(g.name) + '</strong><span class="et-badge ' + (g.active ? 'ok' : 'bad') + '">' + nfmt(g.price) + ' coins</span></div>' +
          '<div class="et-row" style="margin-top:8px"><button class="et-btn ghost sm" data-act="g-toggle" data-id="' + g.id + '" data-v="' + (g.active ? '0' : '1') + '">' + (g.active ? 'Disable' : 'Enable') + '</button>' +
          '<button class="et-btn danger sm" data-act="g-del" data-id="' + g.id + '">Delete</button></div></div>';
      }).join('') : '<div class="et-empty">No gifts.</div>';
      var ev = document.getElementById('adminGiftEvents');
      if (ev) ev.innerHTML = (d.events || []).length ? d.events.map(function (e) {
        return '<div class="et-item"><div class="et-item-top"><strong>' + esc(e.emoji) + ' ' + esc(e.from_name) + ' → ' + esc(e.to_name) + '</strong><time>' + esc(fmtDate(e.created_at)) + '</time></div>' +
          '<p>' + nfmt(e.amount) + ' coins' + (e.message ? ' · ' + esc(e.message) : '') + '</p></div>';
      }).join('') : '<div class="et-empty">No gift events.</div>';
    }).catch(function (err) { toast(err.message, true); });
  }

  function loadAdminChat() {
    api('/api/admin/chat').then(function (d) {
      state.admin.chat = d.messages || [];
      var box = document.getElementById('adminChatList');
      if (!box) return;
      box.innerHTML = state.admin.chat.length ? state.admin.chat.map(function (m) {
        return '<div class="et-item"><div class="et-item-top"><strong>' + esc(m.username) + ' <span class="et-muted et-small">#' + m.id + '</span></strong><time>' + esc(fmtDate(m.created_at)) + '</time></div>' +
          '<p>' + esc(m.text) + '</p><div class="et-row" style="margin-top:8px"><button class="et-btn danger sm" data-act="c-del" data-id="' + m.id + '">Delete message</button></div></div>';
      }).join('') : '<div class="et-empty">No chat messages.</div>';
    }).catch(function (err) { toast(err.message, true); });
  }

  function loadAdminSettings() {
    api('/api/admin/settings').then(function (d) {
      var s = d.settings || {};
      if ($('#cfgSiteName')) $('#cfgSiteName').value = s.siteName || '';
      if ($('#cfgTagline')) $('#cfgTagline').value = s.tagline || '';
      if ($('#cfgReward')) $('#cfgReward').value = s.activationReward || 10;
      if ($('#cfgSupport')) $('#cfgSupport').value = s.supportWhatsapp || '';
      if ($('#cfgMaintenance')) $('#cfgMaintenance').checked = s.maintenance === 'true';
      if ($('#cfgRegistration')) $('#cfgRegistration').checked = s.registrationOpen !== 'false';
      if ($('#cfgChat')) $('#cfgChat').checked = s.chatEnabled !== 'false';
      if ($('#cfgGifts')) $('#cfgGifts').checked = s.giftsEnabled !== 'false';
    }).catch(function (err) { toast(err.message, true); });
  }

  function wireAdmin() {
    $$('#adminTabs [data-atab]').forEach(function (b) {
      b.addEventListener('click', function () { adminTab(b.getAttribute('data-atab')); });
    });

    on(document.getElementById('adminUserSearchBtn'), 'click', function () { loadAdminUsers(val('adminUserSearch')); });
    on(document.getElementById('adminUserSearch'), 'keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); loadAdminUsers(val('adminUserSearch')); } });

    on(document.getElementById('adminAnnForm'), 'submit', function (e) {
      e.preventDefault();
      api('/api/announcement', { method: 'POST', body: { title: val('annTitle'), body: val('annBody'), pinned: checked('annPinned') } }).then(function () {
        toast('Announcement published ✓');
        var f = document.getElementById('adminAnnForm');
        if (f) f.reset();
        loadAdminAnns();
      }).catch(function (err) { toast(err.message, true); });
    });

    on(document.getElementById('adminSlotForm'), 'submit', function (e) {
      e.preventDefault();
      api('/api/admin/slots', { method: 'POST', body: { name: val('slotName'), region: val('slotRegion'), capacity: Number(val('slotCapacity')) || 10 } }).then(function () {
        toast('Slot added ✓');
        var f = document.getElementById('adminSlotForm');
        if (f) f.reset();
        loadAdminSlots();
      }).catch(function (err) { toast(err.message, true); });
    });

    on(document.getElementById('adminGiftForm'), 'submit', function (e) {
      e.preventDefault();
      api('/api/admin/gifts', { method: 'POST', body: { name: val('giftName'), emoji: val('giftEmoji'), price: Number(val('giftPrice')) || 0 } }).then(function () {
        toast('Gift added ✓');
        var f = document.getElementById('adminGiftForm');
        if (f) f.reset();
        if ($('#giftEmoji')) $('#giftEmoji').value = '🎁';
        loadAdminGifts();
      }).catch(function (err) { toast(err.message, true); });
    });

    on(document.getElementById('adminSettingsForm'), 'submit', function (e) {
      e.preventDefault();
      api('/api/admin/settings', {
        method: 'PUT',
        body: {
          siteName: val('cfgSiteName'), tagline: val('cfgTagline'), activationReward: val('cfgReward'), supportWhatsapp: val('cfgSupport'),
          maintenance: checked('cfgMaintenance'), registrationOpen: checked('cfgRegistration'), chatEnabled: checked('cfgChat'), giftsEnabled: checked('cfgGifts')
        }
      }).then(function () { toast('Settings saved ✓'); }).catch(function (err) { toast(err.message, true); });
    });
  }

  /* ----------------------------------------------------- admin actions */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var b = t.closest('[data-act]');
    if (!b) return;
    var act = b.getAttribute('data-act');
    var id = Number(b.getAttribute('data-id'));
    var v = b.getAttribute('data-v');
    if (!state.user || state.user.role !== 'admin') { toast('Admin only', true); return; }

    var findUser = function () { return state.admin.users.filter(function (u) { return Number(u.id) === id; })[0]; };

    if (act === 'u-ban') {
      var u = findUser();
      if (!u) return;
      api('/api/admin/users/' + id, { method: 'PUT', body: { banned: !u.banned } }).then(function () { toast('User updated ✓'); loadAdminUsers(val('adminUserSearch')); }).catch(function (err) { toast(err.message, true); });
    } else if (act === 'u-role') {
      var u2 = findUser();
      if (!u2) return;
      api('/api/admin/users/' + id, { method: 'PUT', body: { role: u2.role === 'admin' ? 'user' : 'admin' } }).then(function () { toast('Role updated ✓'); loadAdminUsers(val('adminUserSearch')); }).catch(function (err) { toast(err.message, true); });
    } else if (act === 'u-coins') {
      var current = findUser() ? findUser().coins : 0;
      var next = window.prompt('Set coin balance for this user:', String(current));
      if (next === null) return;
      api('/api/admin/users/' + id, { method: 'PUT', body: { coins: Number(next) } }).then(function () { toast('Coins updated ✓'); loadAdminUsers(val('adminUserSearch')); }).catch(function (err) { toast(err.message, true); });
    } else if (act === 'u-del') {
      if (!window.confirm('Delete this user permanently?')) return;
      api('/api/admin/users/' + id, { method: 'DELETE' }).then(function () { toast('User deleted'); loadAdminUsers(val('adminUserSearch')); }).catch(function (err) { toast(err.message, true); });
    } else if (act === 'a-del') {
      api('/api/announcement/' + id, { method: 'DELETE' }).then(function () { toast('Announcement deleted'); loadAdminAnns(); }).catch(function (err) { toast(err.message, true); });
    } else if (act === 'a-pin') {
      var a = state.admin.anns.filter(function (x) { return Number(x.id) === id; })[0];
      api('/api/announcement/' + id, { method: 'PUT', body: { pinned: v === '1', title: a ? a.title : undefined, body: a ? a.body : undefined } }).then(function () { toast('Announcement updated'); loadAdminAnns(); }).catch(function (err) { toast(err.message, true); });
    } else if (act === 's-toggle') {
      api('/api/admin/slots/' + id, { method: 'PUT', body: { active: v === '1' } }).then(function () { toast('Slot updated'); loadAdminSlots(); }).catch(function (err) { toast(err.message, true); });
    } else if (act === 's-del') {
      api('/api/admin/slots/' + id, { method: 'DELETE' }).then(function () { toast('Slot deleted'); loadAdminSlots(); }).catch(function (err) { toast(err.message, true); });
    } else if (act === 'g-toggle') {
      api('/api/admin/gifts/' + id, { method: 'PUT', body: { active: v === '1' } }).then(function () { toast('Gift updated'); loadAdminGifts(); }).catch(function (err) { toast(err.message, true); });
    } else if (act === 'g-del') {
      api('/api/admin/gifts/' + id, { method: 'DELETE' }).then(function () { toast('Gift deleted'); loadAdminGifts(); }).catch(function (err) { toast(err.message, true); });
    } else if (act === 'c-del') {
      api('/api/admin/chat/' + id, { method: 'DELETE' }).then(function () { toast('Message deleted'); loadAdminChat(); }).catch(function (err) { toast(err.message, true); });
    }
  });

  /* ------------------------------------------- dashboard (original /settings page) */
  function enterDashboard() {
    var gate = document.getElementById('etDashGate');
    var app = document.getElementById('etDashApp');
    if (!gate || !app) return;
    wireGate();
    if (state.user) { gate.setAttribute('hidden', ''); app.removeAttribute('hidden'); }
    else { gate.removeAttribute('hidden'); app.setAttribute('hidden', ''); }
  }

  function wireGate() {
    var gate = document.getElementById('etDashGate');
    if (!gate || gate.getAttribute('data-wired') === '1') return;
    gate.setAttribute('data-wired', '1');
    var form = gate.querySelector('form.login-form');
    var tel = gate.querySelector('input[type="tel"]');
    var pass = gate.querySelector('input[type="password"]');
    var note = document.createElement('div');
    note.className = 'et-inline-msg';
    note.style.cssText = 'margin:10px 0 0;color:#ff6b6b;font-size:13px;text-align:center';
    if (form) form.appendChild(note);
    var submitButton = form ? form.querySelector('button[type="submit"]') : null;
    function updateLoginButton() {
      if (submitButton) submitButton.disabled = !(tel && digits(tel.value).length >= 7 && pass && String(pass.value || '').length > 0);
    }
    on(tel, 'input', updateLoginButton);
    on(pass, 'input', updateLoginButton);
    updateLoginButton();
    on(form, 'submit', function (e) {
      e.preventDefault();
      var phone = digits(tel ? tel.value : '');
      var pw = pass ? pass.value : '';
      note.textContent = '';
      if (!phone || !pw) { note.textContent = 'Enter your WhatsApp number and dashboard password.'; return; }
      var btn = form.querySelector('button[type="submit"]');
      if (btn) btn.disabled = true;
      api('/api/auth/login', { method: 'POST', body: { phone: phone, password: pw } }).then(function (d) {
        saveToken(d.token); state.user = d.user; renderAuthUI();
        var app = document.getElementById('etDashApp');
        if (app) app.removeAttribute('hidden');
        gate.setAttribute('hidden', '');
        toast('Welcome back, ' + d.user.username);
      }).catch(function (err) {
        note.textContent = err.message || 'Authentication failed. Please verify your credentials.';
        updateLoginButton();
      });
    });
    var create = gate.querySelector('.create-strip button');
    on(create, 'click', function () { go('pair'); });
  }

  /* ------------------------------------------------------------ feedback */
  function enterFeedback() {
    var sec = $('section[data-view="feedback"]');
    if (!sec || document.getElementById('etFeedbackBox')) { loadFeedback(); return; }
    var box = document.createElement('div');
    box.id = 'etFeedbackBox';
    box.className = 'et-card';
    box.innerHTML = '<h3>Leave feedback</h3>' +
      '<div class="et-field"><label for="etFbText">Your message</label><textarea class="et-textarea" id="etFbText" rows="3" maxlength="1000" placeholder="Tell us what you think…"></textarea></div>' +
      '<div class="et-field"><label for="etFbRating">Rating</label><select class="et-select" id="etFbRating"><option value="5">★★★★★</option><option value="4">★★★★</option><option value="3">★★★</option><option value="2">★★</option><option value="1">★</option></select></div>' +
      '<div class="et-row"><button class="et-btn" type="button" id="etFbSend">Send feedback</button></div>' +
      '<div id="etFeedbackList" class="et-list" style="margin-top:14px"></div>';
    sec.insertBefore(box, sec.firstChild);
    on(document.getElementById('etFbSend'), 'click', function () {
      var text = (val('etFbText') || '').trim();
      if (!text) { toast('Write your feedback first', true); return; }
      api('/api/feedback', { method: 'POST', body: { text: text, rating: Number(val('etFbRating')) || 5 } }).then(function () {
        toast('Thanks for the feedback ✓');
        var t = document.getElementById('etFbText');
        if (t) t.value = '';
        loadFeedback();
      }).catch(function (err) { toast(err.message, true); });
    });
    loadFeedback();
  }

  function loadFeedback() {
    var box = document.getElementById('etFeedbackList');
    if (!box) return;
    api('/api/feedback').then(function (d) {
      var list = d.feedback || [];
      box.innerHTML = list.length ? list.map(function (f) {
        return '<div class="et-item"><div class="et-item-top"><strong>' + esc(f.name || 'Guest') + '</strong><time>' + esc(fmtDate(f.created_at)) + '</time></div><p>' + esc(f.text) + '</p></div>';
      }).join('') : '<div class="et-empty">No feedback yet.</div>';
    }).catch(function () { /* feedback list is optional */ });
  }

  /* ------------------------------------------------------------ onEnter */
  onEnter.dashboard = enterDashboard;
  onEnter.profile = loadProfile;
  onEnter.pair = wirePair;
  onEnter.api = loadApiView;
  onEnter.feedback = enterFeedback;

  /* --------------------------------------------------------------- boot */
  var etOverlaysHidden = false;
  function hideOverlays() {
    if (etOverlaysHidden) return;
    etOverlaysHidden = true;
    $$('.premium-loader-overlay').forEach(function (n) {
      n.classList.remove('show');
      n.style.opacity = '0';
      n.style.pointerEvents = 'none';
      setTimeout(function () { n.classList.add('et-hidden'); n.style.display = 'none'; }, 450);
    });
    $$('.nti-intro-master').forEach(function (n) {
      n.classList.add('nti-intro-exit');
      n.style.pointerEvents = 'none';
      setTimeout(function () { n.classList.add('et-hidden'); n.style.display = 'none'; }, 500);
    });
  }

  function boot() {
    // OAuth providers return a short-lived session token in the hash query.
    try {
      var oauthParams = new URLSearchParams((location.hash.split('?')[1] || ''));
      var oauthToken = oauthParams.get('oauth');
      var oauthError = oauthParams.get('oauth_error');
      if (oauthToken) { saveToken(oauthToken); history.replaceState(null, '', '/#/dashboard'); }
      if (oauthError) { history.replaceState(null, '', '/#/dashboard'); setTimeout(function () { toast(oauthError, true); }, 300); }
    } catch (e) { /* ignore malformed callback parameters */ }
    // Start the intro dismissal timer before initializing optional features.
    // A setup error in any later initializer must not leave the loading screen stuck.
    var loaderFallback = setTimeout(hideOverlays, 12500);
    window.addEventListener('load', function () { setTimeout(function () { clearTimeout(loaderFallback); hideOverlays(); }, 11500); }, { once: true });

    ensureAdminView();
    wireChrome();
    watchLanguageChanges();
    if (document.readyState === 'complete') setTimeout(hideOverlays, 11500);
    buildInstall();
    wireAuth();
    wireDashboard();
    wireProfile();
    wireChat();
    wireGifts();
    wireReact();
    wirePair();
    wireAdmin();
    registerSW();

    window.addEventListener('hashchange', route);
    window.addEventListener('popstate', route);

    route();
    refreshAuth().then(function () {
      if (state.view === 'dashboard' || state.view === 'profile' || state.view === 'admin' || state.view === 'gifts') {
        render(state.view, true);
      }
    });

    var ann = document.getElementById('annRefresh');
    if (ann) ann.addEventListener('click', loadAnnouncements);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  /* expose a tiny console API for debugging: ETECH.go('chat') */
  window.ETECH = { go: go, view: function () { return state.view; }, user: function () { return state.user; } };
})();
