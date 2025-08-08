(function(){
  const CONTACT = {
    discordUrl: 'http://discordapp.com/users/1100001240261349468',
    phone: ''
  };

  // Pricing base in EGP (as provided), convert to USD for default display
  const PRICING = {
    egp: { basicMonth: 200, primeMonth: 500, basicLife: 800, primeLife: 1350 },
    egpPerUsd: 50 // 1 USD ≈ 50 EGP (edit this to your preferred live rate)
  };

  // Promo
  const PROMO = {
    codes: [
      { code: 'SMILE10', message: '10% off Prime this hour' },
      { code: 'BASIC5', message: 'Save E£5 on Basic monthly' },
      { code: 'GOLD7', message: '7% off Lifetime today' }
    ],
    showChance: 0.25, // 25% chance to show on load
    minIntervalMin: 25 // show at most every ~25 minutes
  };

  const i18n = {
    en: {
      nav: { features: 'Features', plans: 'Plans', contact: 'Contact' },
      cta: { buyNow: 'Buy Now', getPrime: 'Get Prime', viewPlans: 'View Plans', chooseBasic: 'Choose Basic', choosePrime: 'Choose Prime' },
      hero: { subtitle: 'Premium toolkit by SmileX. Clean UI, powerful features, and Discord integration.' },
      sections: { features: 'App Features', plans: 'Plans', contact: 'Contact', comparison: 'Comparison', faq: 'FAQ' },
      features: { intro: 'Explore SmileX core capabilities.' },
      plans: { intro: 'Choose what fits you best.', basic: { tag: 'For everyone' }, prime: { tag: 'Everything unlocked' } },
      contact: { discordDesc: 'Reach us on Discord for support and purchases.', phone: 'Phone', copyNumber: 'Copy number', openDiscord: 'Open Discord' },
      footer: { rights: 'All rights reserved.' },
      purchase: { title: 'How would you like to contact us?', discordDesc: 'Open Discord and message us to complete your purchase.', openDiscord: 'Contact on Discord', copyPhone: 'Copy phone number' },
      pricing: { perMonth: '/ month', lifetime: 'Lifetime' },
      stats: { lastHour: 'purchases last hour', onlineNow: 'browsing now' },
      comparison: {
        feature: 'Feature', filter: 'Filter',
        filters: { all: 'All', gameplay: 'Gameplay', visuals: 'Visuals', network: 'Network', tools: 'Tools' },
        primeOnly: 'Prime Only'
      },
      faq: [
        { q: 'How do I activate after purchase?', a: 'Contact us on Discord. You will receive your activation key and quick steps to log in via KeyAuth.' },
        { q: 'How do updates work?', a: 'Updates are shipped regularly. Use the in-app download button for DLLs and features; the site will announce major changes.' },
        { q: 'What support do I get?', a: 'Priority support on Discord, setup guidance, and troubleshooting. Prime gets faster response windows.' }
      ]
    },
    ar: {
      nav: { features: 'المميزات', plans: 'الاشتراكات', contact: 'التواصل' },
      cta: { buyNow: 'اشتري الآن', getPrime: 'احصل على برايم', viewPlans: 'عرض الباقات', chooseBasic: 'اختر Basic', choosePrime: 'اختر Prime' },
      hero: { subtitle: 'أداة احترافية من SmileX بواجهة نظيفة ومميزات قوية وتكامل Discord.' },
      sections: { features: 'مميزات التطبيق', plans: 'الاشتراكات', contact: 'التواصل', comparison: 'المقارنة', faq: 'الأسئلة الشائعة' },
      features: { intro: 'اكتشف قدرات SmileX الأساسية.' },
      plans: { intro: 'اختر ما يناسبك.', basic: { tag: 'متاحة للجميع' }, prime: { tag: 'كل شيء غير مقيد' } },
      contact: { discordDesc: 'تواصل معنا على ديسكورد للدعم والشراء.', phone: 'الهاتف', copyNumber: 'نسخ الرقم', openDiscord: 'فتح ديسكورد' },
      footer: { rights: 'جميع الحقوق محفوظة.' },
      purchase: { title: 'كيف تحب أن تتواصل معنا؟', discordDesc: 'افتح ديسكورد وأرسل لنا رسالة لإكمال عملية الشراء.', openDiscord: 'تواصل عبر ديسكورد', copyPhone: 'نسخ رقم الهاتف' },
      pricing: { perMonth: '/ شهر', lifetime: 'مدى الحياة' },
      stats: { lastHour: 'عملية شراء في آخر ساعة', onlineNow: 'يتصفحون الآن' },
      comparison: {
        feature: 'الميزة', filter: 'فلتر',
        filters: { all: 'الكل', gameplay: 'لعب', visuals: 'مرئي', network: 'شبكة', tools: 'أدوات' },
        primeOnly: 'Prime فقط'
      },
      faq: [
        { q: 'كيف أفعل بعد الشراء؟', a: 'تواصل معنا على ديسكورد. سنرسل لك مفتاح التفعيل وخطوات تسجيل الدخول عبر KeyAuth.' },
        { q: 'كيف تصلني التحديثات؟', a: 'التحديثات دورية. من داخل التطبيق يمكنك تنزيل ملفات DLL والميزات؛ وسنعلن عن التغييرات الكبيرة على الموقع.' },
        { q: 'ما نوع الدعم المتاح؟', a: 'دعم عبر ديسكورد، ومساعدة في الإعداد وحل المشاكل. مشتركو Prime يحصلون على أولوية أعلى.' }
      ]
    }
  };

  const featuresData = {
    en: [
      { title: 'Login / Register', items: [
        'Login via KeyAuth API',
        'Register new user with activation key',
        'Instant success/failure notifications'
      ]},
      { title: 'Subscriptions & Permissions', items: [
        'Check subscription type (Basic/Prime)',
        'Prime unlocks extra features',
        'Show account info (username, sub, expiry, IP, HWID)'
      ]},
      { title: 'Avatars', items: [
        'Change avatar from multiple presets',
        'Some avatars are Prime-only',
        'Save and restore from config'
      ]},
      { title: 'Discord Rich Presence', items: [
        'Show account and subscription presence',
        'Toggle on/off and save preference'
      ]},
      { title: 'Discord Messaging', items: [
        'Send messages to a Discord channel via Webhook'
      ]},
      { title: 'Emulator Choice', items: [
        'Bluestacks 5 and MSI 5 supported',
        'Save and auto-restore selection'
      ]},
      { title: 'DLL Download & Update', items: [
        'Auto download DLLs for visuals (Chams, Skins, ...)',
        'One-click update'
      ]},
      { title: 'Game Hacks', items: [
        'Aimbot: Head, Neck, Body, Drag, Scope, FOV (some Prime-only)',
        'Sniper & Scope: custom scope, fast switch',
        'Wallhack, Magic Bullet, Speed, Teleport, No Recoil, Fast Reload',
        'Visuals/Chams: RGB, 3D, Hologram, Cilindro, Fire, Black, Glow, BoxRgb, 2D Skins, Party, SpiderMan, HDR Map, PizaHouse',
        'Regedit tweaks for aim/recoil',
        'FakeLag & Ghost Mode via WinDivert with timers'
      ]},
      { title: 'Advanced Notifications', items: [
        'In-app toasts with colors and progress bars'
      ]},
      { title: 'Core / Settings', items: [
        'Stream Mode to hide from recording software',
        'Accent color customization',
        'Keyboard shortcuts: Insert (hide), Delete (close)'
      ]},
      { title: 'Cleanup', items: [
        'Delete temp DLLs (Deep Purge)',
        'Remove opengl32.dll from emulator paths'
      ]},
      { title: 'Visual Effects', items: [
        'Animated backgrounds (Particles, Triangles)',
        'Custom mouse cursor with shadow effects'
      ]}
    ],
    ar: [
      { title: 'تسجيل الدخول/التسجيل', items: [
        'تسجيل الدخول عبر KeyAuth API',
        'تسجيل مستخدم جديد بمفتاح تفعيل',
        'إشعارات فورية للنجاح/الفشل'
      ]},
      { title: 'الاشتراكات والصلاحيات', items: [
        'التحقق من نوع الاشتراك (Basic/Prime)',
        'فتح مزايا إضافية لمشتركي Prime',
        'عرض معلومات الحساب (الاسم، الاشتراك، الانتهاء، IP، HWID)'
      ]},
      { title: 'الصور الرمزية', items: [
        'تغيير الصورة الرمزية من عدة خيارات',
        'صور خاصة لمشتركي Prime',
        'حفظ واسترجاع من ملف الإعدادات'
      ]},
      { title: 'Discord Rich Presence', items: [
        'عرض حالة الحساب والاشتراك',
        'تفعيل/إلغاء مع حفظ الإعداد'
      ]},
      { title: 'إرسال رسائل لديسكورد', items: [
        'إرسال رسائل إلى قناة عبر Webhook'
      ]},
      { title: 'اختيار المحاكي', items: [
        'دعم Bluestacks 5 وMSI 5',
        'حفظ واسترجاع الاختيار تلقائيًا'
      ]},
      { title: 'تنزيل/تحديث DLL', items: [
        'تحميل DLLs للميزات البصرية (Chams, Skins, ...)',
        'تحديث بنقرة واحدة'
      ]},
      { title: 'تعديلات الألعاب', items: [
        'Aimbot: رأس، رقبة، جسم، سحب، سكوب، FOV (بعضها لـ Prime)',
        'قنص وسكوب: سكوب خاص وتبديل سريع',
        'Wallhack, Magic Bullet, Speed, Teleport, No Recoil, Fast Reload',
        'Visuals/Chams: RGB, 3D, Hologram, Cilindro, Fire, Black, Glow, BoxRgb, 2D Skins, Party, SpiderMan, HDR Map, PizaHouse',
        'تعديلات الريجستري للتصويب والارتداد',
        'FakeLag وGhost Mode عبر WinDivert مع مؤقت'
      ]},
      { title: 'إشعارات متقدمة', items: [
        'تنبيهات داخلية بألوان وشريط تقدم'
      ]},
      { title: 'الإعدادات', items: [
        'وضع البث لإخفاء النافذة',
        'تخصيص لون الواجهة',
        'اختصارات: Insert (إخفاء) وDelete (إغلاق)'
      ]},
      { title: 'تنظيف', items: [
        'حذف DLLs المؤقتة (تنظيف عميق)',
        'حذف opengl32.dll من مسارات المحاكيات'
      ]},
      { title: 'مؤثرات بصرية', items: [
        'خلفيات متحركة (Particles, Triangles)',
        'مؤشر ماوس مخصص مع ظل'
      ]}
    ]
  };

  const planData = {
    en: {
      basic: [
        'Login / Register (KeyAuth)',
        'Account info (username, sub, expiry, IP, HWID)',
        'Change avatar (limited: Default N, SmileX, SmileX 2)',
        'Choose emulator (Bluestacks 5 / MSI 5)',
        'Send message to Discord (Webhook)',
        'Discord RPC (toggle)',
        'Download core DLL (opengl32.dll)',
        'Deep Purge (temp cleanup)',
        'System notifications',
        'Stream Mode',
        'Accent color customization',
        'Registry tweaks: Aimbot Control, Recoil Emulator, Register UMP',
        'FakeLag: up to 3s, only on Bluestacks 5 & MSI 5, Dynamic Latency with delay ≤ 150ms, jitter ≤ 20ms',
        'Ghost Mode: view only (activation requires Prime)',
        'Features panel & animated visuals',
        'Logout',
        'Send message to Discord'
      ],
      prime: [
        'Prime avatars: Mercedes, Zidane, Spider Man',
        'Aimbot: Head, Neck, Drag, Body, Scope, FOV (keybinds)',
        'Snipers: Scope, Aim, Fast Switch, Tracking',
        'Visuals (all advanced): Visual Menu (32-bit), RGB, 3D, Cilindro, RGB v3, 2D Skins, Fire, Black, Glow, BoxRgb, 3D Modify, Spider Man, HDR Map, Party, Piza House',
        'Misc: Wallhack, Magic Bullet, Speed Run, Teleport, No Recoil, Fast Reload',
        'FakeLag: > 3s, on all emulators (Bluestacks 4, MSI 4, Smart Gaga)',
        'Dynamic latency with delay > 150ms or jitter > 20ms',
        'Ghost Mode: manual or auto activation',
        'Download all advanced DLLs (Chams, Skins, ...)',
        'No restrictions on Visuals, Aimbot keybinds, FakeLag, Ghost Mode'
      ]
    },
    ar: {
      basic: [
        'تسجيل الدخول/التسجيل (KeyAuth)',
        'معلومات الحساب (الاسم، الاشتراك، الانتهاء، IP، HWID)',
        'تغيير الصورة الرمزية (محدود: Default N, SmileX, SmileX 2)',
        'اختيار المحاكي (Bluestacks 5 / MSI 5)',
        'إرسال رسالة إلى ديسكورد (Webhook)',
        'Discord RPC (تفعيل/إلغاء)',
        'تنزيل ملف opengl32.dll',
        'تنظيف عميق للملفات المؤقتة',
        'إشعارات النظام',
        'وضع البث',
        'تخصيص لون الواجهة',
        'تعديلات الريجستري: Aimbot Control, Recoil Emulator, Register UMP',
        'FakeLag: حتى 3 ثواني، فقط على Bluestacks 5 وMSI 5، تأخير ≤ 150ms وتذبذب ≤ 20ms',
        'Ghost Mode: عرض فقط (التفعيل يتطلب Prime)',
        'لوحة المميزات وخلفيات متحركة',
        'تسجيل الخروج',
        'إرسال رسالة للديسكورد'
      ],
      prime: [
        'صور رمزية: Mercedes, Zidane, Spider Man',
        'Aimbot: رأس، رقبة، سحب، جسم، سكوب، FOV (مع مفاتيح)',
        'القناصات: سكوب، Aim، تبديل سريع، تتبُّع',
        'الفيجوالز (كاملة): Visual Menu (32bit), RGB, 3D, Cilindro, RGB v3, 2D Skins, Fire, Black, Glow, BoxRgb, 3D Modify, Spider Man, HDR Map, Party, Piza House',
        'متفرقات: Wallhack, Magic Bullet, Speed Run, Teleport, No Recoil, Fast Reload',
        'FakeLag: أكثر من 3 ثواني وعلى جميع المحاكيات (Bluestacks 4, MSI 4, Smart Gaga)',
        'ديناميكية الشبكة مع delay > 150ms أو jitter > 20ms',
        'Ghost Mode: تفعيل يدوي أو تلقائي',
        'تنزيل جميع DLLs المتقدمة (Chams, Skins, ...)',
        'بدون قيود على Visuals وAimbot وFakeLag وGhost Mode'
      ]
    }
  };

  // Comparison data
  const comparisonRows = [
    { key: 'aimbot-basic', cat: 'gameplay', name: 'Aimbot (basic)', basic: true, prime: true },
    { key: 'aimbot-advanced', cat: 'gameplay', name: 'Aimbot (Head/Neck/Drag/Scope/FOV)', basic: false, prime: true },
    { key: 'snipers', cat: 'gameplay', name: 'Snipers (Scope/Aim/Fast Switch/Tracking)', basic: false, prime: true },
    { key: 'wallhack', cat: 'visuals', name: 'Wallhack', basic: false, prime: true },
    { key: 'visuals-adv', cat: 'visuals', name: 'Advanced Visuals (RGB, 3D, Glow, etc.)', basic: false, prime: true },
    { key: 'dll-core', cat: 'tools', name: 'Core DLL (opengl32.dll)', basic: true, prime: true },
    { key: 'dll-adv', cat: 'tools', name: 'Advanced DLLs (Chams, Skins, ...)', basic: false, prime: true },
    { key: 'fakelag-basic', cat: 'network', name: 'FakeLag (≤ 3s, limited latency)', basic: true, prime: true },
    { key: 'fakelag-adv', cat: 'network', name: 'FakeLag (no limits, all emulators)', basic: false, prime: true },
    { key: 'ghost', cat: 'network', name: 'Ghost Mode', basic: false, prime: true }
  ];

  // Expand testimonials with global/random handles
  const testimonialsSeed = [
    { name: 'Ahmad', role: 'Prime', text: 'Prime unlocked everything I needed. Setup took minutes.', badges: ['Prime', 'Support ★★★★★'] },
    { name: 'Nada', role: 'Basic', text: 'UI is clean and the RPC works great.', badges: ['Basic'] },
    { name: 'Omar', role: 'Prime', text: 'Visuals are insane. Love the RGB and 3D modes.', badges: ['Prime', 'Visuals'] },
    { name: 'Sara', role: 'Basic', text: 'Great value for the price. Emulator choice remembered.', badges: ['Basic'] },
    { name: 'Youssef', role: 'Prime', text: 'Ghost Mode and FakeLag options are smooth.', badges: ['Prime', 'Network'] },
    { name: 'alex', role: 'Prime', text: 'Solid features, fast support.', badges: ['Prime'] },
    { name: 'Pramod.known', role: 'Basic', text: 'Easy to set up on my machine.', badges: ['Basic', 'Reliability'] },
    { name: 'Darkizada', role: 'Prime', text: 'Loving the advanced visuals!', badges: ['Prime', 'Visuals'] },
    { name: 'pAxX_King!', role: 'Prime', text: 'Performance boost was noticeable.', badges: ['Prime', 'Speed'] },
    { name: 'Aiden', role: 'Basic', text: 'Clean UI and useful tools.', badges: ['Basic'] },
    { name: 'Marta', role: 'Prime', text: 'Best experience so far.', badges: ['Prime', '★★★★★'] },
    { name: 'Kenji', role: 'Basic', text: 'Works well with my emulator.', badges: ['Basic', 'Tools'] }
  ];

  // Stats (simulated): purchases in last hour and viewers now
  const stats = {
    purchasesLastHour: 0,
    viewersNow: 0,
    anchorMs: 0
  };

  const qs = (s, root=document) => root.querySelector(s);
  const qsa = (s, root=document) => Array.from(root.querySelectorAll(s));

  function setYear(){
    const y = qs('#year');
    if(y) y.textContent = new Date().getFullYear();
  }

  function togglePhoneVisibility(){
    const hasPhone = Boolean(CONTACT.phone);
    const phoneCard = qs('#phone-number')?.closest('.contact-card');
    if(phoneCard && !hasPhone){ phoneCard.remove(); }
    const purchaseChoice = qs('#purchase-phone')?.closest('.choice');
    if(purchaseChoice && !hasPhone){ purchaseChoice.remove(); }
  }

  function setContacts(){
    const discordLink = qs('#discord-link');
    if(discordLink){ discordLink.href = CONTACT.discordUrl; }
    const pDiscord = qs('#purchase-discord');
    if(pDiscord){ pDiscord.href = CONTACT.discordUrl; }

    const phone = qs('#phone-number');
    if(phone && CONTACT.phone){ phone.textContent = CONTACT.phone; }
    const pPhone = qs('#purchase-phone');
    if(pPhone && CONTACT.phone){ pPhone.textContent = CONTACT.phone; }
  }

  function copy(text){
    return navigator.clipboard.writeText(text);
  }

  function wireCopy(){
    const copyBtn = qs('#promo-copy');
    if(copyBtn){
      copyBtn.addEventListener('click', async ()=>{
        const code = qs('#promo-code')?.textContent?.trim() || '';
        if(code){
          await copy(code);
          copyBtn.textContent = 'Copied!';
          setTimeout(()=> copyBtn.textContent = 'Copy code', 1000);
        }
      });
    }
  }

  function getLang(){
    return localStorage.getItem('lang') || 'en';
  }

  function setLang(lang){
    localStorage.setItem('lang', lang);
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    const toggle = qs('#lang-toggle');
    if(toggle){ toggle.textContent = lang === 'ar' ? 'EN' : 'AR'; }
  }

  function getDict(){
    return i18n[getLang()] || i18n.en;
  }

  function applyStaticTranslations(){
    const dict = getDict();
    qsa('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const value = key.split('.').reduce((acc,k)=> acc && acc[k], dict);
      if(typeof value === 'string') el.textContent = value;
    });
  }

  function buildAccordion(){
    const container = qs('#features-accordion');
    if(!container) return;
    container.innerHTML = '';
    const list = featuresData[getLang()] || featuresData.en;
    list.forEach((group)=>{
      const item = document.createElement('div');
      item.className = 'acc-item';
      const head = document.createElement('div');
      head.className = 'acc-head';
      const title = document.createElement('div');
      title.className = 'acc-title';
      title.textContent = group.title;
      const icon = document.createElement('div');
      icon.className = 'acc-icon';
      icon.textContent = '+';
      head.appendChild(title);
      head.appendChild(icon);

      const body = document.createElement('div');
      body.className = 'acc-body';
      const ul = document.createElement('ul');
      ul.className = 'acc-list';
      group.items.forEach(t=>{
        const li = document.createElement('li');
        li.textContent = t;
        ul.appendChild(li);
      });
      body.appendChild(ul);

      head.addEventListener('click', ()=>{
        const open = body.classList.contains('open');
        qsa('.acc-body.open', container).forEach(b=> b.classList.remove('open'));
        qsa('.acc-head .acc-icon', container).forEach(i=> i.textContent = '+');
        if(!open){
          body.classList.add('open');
          icon.textContent = '−';
        }
      });

      item.appendChild(head);
      item.appendChild(body);
      container.appendChild(item);
    });
  }

  function buildPlans(){
    const lang = getLang();
    const basicUl = qs('#plan-basic-list');
    const primeUl = qs('#plan-prime-list');
    if(basicUl){
      basicUl.innerHTML = '';
      (planData[lang]?.basic || planData.en.basic).forEach(t=>{
        const li = document.createElement('li');
        li.textContent = t;
        basicUl.appendChild(li);
      });
    }
    if(primeUl){
      primeUl.innerHTML = '';
      (planData[lang]?.prime || planData.en.prime).forEach(t=>{
        const li = document.createElement('li');
        li.textContent = t;
        primeUl.appendChild(li);
      });
    }
  }

  function formatCurrency(amount, currency){
    if(currency === 'USD') return `$${amount}`;
    if(currency === 'EGP') return `E£${amount}`;
    return String(amount);
  }

  function renderPricing(){
    const current = document.querySelector('.currency-switch .chip.active')?.getAttribute('data-currency') || 'USD';
    const dict = getDict();

    // Convert EGP -> USD if USD selected
    const toUSD = (egp) => Math.round((egp / PRICING.egpPerUsd) * 100) / 100; // 2 decimals
    const basicMonth = current === 'USD' ? toUSD(PRICING.egp.basicMonth) : PRICING.egp.basicMonth;
    const primeMonth = current === 'USD' ? toUSD(PRICING.egp.primeMonth) : PRICING.egp.primeMonth;
    const basicLife  = current === 'USD' ? toUSD(PRICING.egp.basicLife)  : PRICING.egp.basicLife;
    const primeLife  = current === 'USD' ? toUSD(PRICING.egp.primeLife)  : PRICING.egp.primeLife;

    qs('#price-basic-month').textContent = formatCurrency(basicMonth, current);
    qs('#price-prime-month').textContent = formatCurrency(primeMonth, current);
    qs('#price-basic-life').textContent  = formatCurrency(basicLife, current);
    qs('#price-prime-life').textContent  = formatCurrency(primeLife, current);

    qsa('[data-i18n="pricing.perMonth"]').forEach(el=> el.textContent = dict.pricing.perMonth);
    qsa('[data-i18n="pricing.lifetime"]').forEach(el=> el.textContent = dict.pricing.lifetime);
  }

  function wireCurrency(){
    qsa('.currency-switch .chip').forEach(chip=>{
      chip.addEventListener('click', ()=>{
        qsa('.currency-switch .chip').forEach(c=> c.classList.remove('active'));
        chip.classList.add('active');
        renderPricing();
      });
    });
  }

  function renderComparison(){
    const tbody = qs('#compare-body');
    if(!tbody) return;
    const filter = qs('#compare-filter').value;
    tbody.innerHTML = '';
    const dict = getDict();

    comparisonRows
      .filter(r => filter === 'all' ? true : r.cat === filter)
      .forEach(r => {
        const tr = document.createElement('tr');
        const nameTd = document.createElement('td');
        nameTd.textContent = r.name;
        if(!r.basic && r.prime){
          const badge = document.createElement('span');
          badge.className = 'compare-badge';
          badge.textContent = dict.comparison.primeOnly;
          nameTd.appendChild(badge);
        }
        const basicTd = document.createElement('td');
        basicTd.textContent = r.basic ? '✓' : '—';
        const primeTd = document.createElement('td');
        primeTd.textContent = r.prime ? '✓' : '—';
        tr.appendChild(nameTd);
        tr.appendChild(basicTd);
        tr.appendChild(primeTd);
        tbody.appendChild(tr);
      });
  }

  function wireComparison(){
    const sel = qs('#compare-filter');
    if(sel){ sel.addEventListener('change', renderComparison); }
  }

  function renderFAQ(){
    const container = qs('#faq-accordion');
    if(!container) return;
    container.innerHTML = '';
    const list = getDict().faq;
    list.forEach(f => {
      const item = document.createElement('div');
      item.className = 'acc-item';
      const head = document.createElement('div');
      head.className = 'acc-head';
      const title = document.createElement('div');
      title.className = 'acc-title';
      title.textContent = f.q;
      const icon = document.createElement('div');
      icon.className = 'acc-icon';
      icon.textContent = '+';
      head.appendChild(title);
      head.appendChild(icon);

      const body = document.createElement('div');
      body.className = 'acc-body';
      const p = document.createElement('p');
      p.className = 'section-sub';
      p.textContent = f.a;
      body.appendChild(p);

      head.addEventListener('click', ()=>{
        const open = body.classList.contains('open');
        qsa('#faq-accordion .acc-body.open').forEach(b=> b.classList.remove('open'));
        qsa('#faq-accordion .acc-head .acc-icon').forEach(i=> i.textContent = '+');
        if(!open){
          body.classList.add('open');
          icon.textContent = '−';
        }
      });

      item.appendChild(head);
      item.appendChild(body);
      container.appendChild(item);
    });
  }

  // seeded pseudo-random (stable per seed)
  function mulberry32(a){
    return function(){
      let t = a += 0x6D2B79F5;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  // Live-ish stats: anchor-based hourly value for purchases; viewers fluctuate
  function initStats(){
    const purchasesEl = qs('#stat-purchases');
    const viewersEl = qs('#stat-viewers');

    const existing = localStorage.getItem('statsAnchorMs');
    stats.anchorMs = existing ? parseInt(existing, 10) : Date.now();
    if(!existing) localStorage.setItem('statsAnchorMs', String(stats.anchorMs));

    function currentHourIndex(){
      return Math.floor((Date.now() - stats.anchorMs) / 3600000);
    }

    function computePurchasesForHour(idx){
      const base = 10;
      const range = 20;
      const seed = (Math.floor(stats.anchorMs / 3600000) + idx) >>> 0;
      const rnd = mulberry32(seed)();
      return base + Math.floor(rnd * range);
    }

    function updatePurchases(){
      const idx = currentHourIndex();
      stats.purchasesLastHour = computePurchasesForHour(idx);
      if(purchasesEl) purchasesEl.textContent = String(stats.purchasesLastHour);
    }

    updatePurchases();

    function msUntilNextHour(){
      const idx = currentHourIndex();
      const next = stats.anchorMs + (idx + 1) * 3600000;
      return Math.max(250, next - Date.now());
    }

    setTimeout(function tick(){
      updatePurchases();
      setTimeout(tick, 3600000);
    }, msUntilNextHour());

    const seed = Math.floor((Date.now()/1000) % 60);
    stats.viewersNow = 20 + (seed % 15);
    if(viewersEl) viewersEl.textContent = String(stats.viewersNow);
    setInterval(()=>{
      const delta = (Math.random() < 0.5 ? -1 : 1) * (Math.random() < 0.7 ? 1 : 2);
      stats.viewersNow = Math.max(5, stats.viewersNow + delta);
      if(viewersEl) viewersEl.textContent = String(stats.viewersNow);
    }, 4000);
  }

  // Testimonials logic
  function avatarEmoji(name){
    const list = ['😎','🔥','⭐','🎯','🚀','🎮','👑','💥'];
    return list[name.length % list.length];
  }

  function isPrimeRole(role){
    return String(role || '').toLowerCase() === 'prime';
  }

  function renderTestimonials(){
    const grid = qs('#testimonials-grid');
    if(!grid) return;
    let stored = JSON.parse(localStorage.getItem('tData') || '[]');
    if(stored.length === 0){
      stored = testimonialsSeed.slice(0, 10);
    }
    // Top-up to 10 if less
    if(stored.length < 10){
      const namesInUse = new Set(stored.map(t=> t.name));
      for(const t of testimonialsSeed){
        if(stored.length >= 10) break;
        if(!namesInUse.has(t.name)){
          stored.push(t);
          namesInUse.add(t.name);
        }
      }
      while(stored.length < 10){
        // fallback random fill if seed exhausted
        stored.push({ name: 'User'+(stored.length+1), role: 'Basic', text: 'Great experience!', badges: ['Basic'] });
      }
    }
    // ensure cap and persist
    stored = stored.slice(-10);
    localStorage.setItem('tData', JSON.stringify(stored));
    localStorage.setItem('tLastAdd', String(Date.now()));

    grid.innerHTML = '';
    stored.forEach(t => {
      const primeMark = isPrimeRole(t.role) ? '<span class="prime-badge">Prime</span>' : '';
      const roleIcon = isPrimeRole(t.role) ? '<span class="role-icon">👑</span>' : '';
      const card = document.createElement('div');
      card.className = 't-card';
      card.innerHTML = `
        <div class="t-avatar">${avatarEmoji(t.name)}</div>
        <div class="t-body">
          <div class="t-name">${t.name} ${primeMark} ${roleIcon}</div>
          <div class="t-role">${t.role}</div>
          <div class="section-sub">${t.text}</div>
          <div class="t-badges">${(t.badges||[]).map(b => `<span class=\"t-badge\">${b}</span>`).join('')}</div>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  function rotateTestimonials(){
    let stored = JSON.parse(localStorage.getItem('tData') || '[]');
    if(stored.length === 0){
      stored = testimonialsSeed.slice(0,10);
    }
    const since = parseInt(localStorage.getItem('tLastAdd') || '0', 10);
    const now = Date.now();
    const intervalMs = (Math.random() < 0.5 ? 60 : 120) * 60 * 1000; // 1h or 2h
    if(!since || now - since > intervalMs){
      const names = ['Karim','Layla','Hassan','Mariam','Nour','Adham','Malak','Ziad','alex','Pramod.known','Darkizada','pAxX_King!'];
      const roles = ['Prime','Basic'];
      const texts = [
        'Smooth experience from start to finish.',
        'Support replied quickly on Discord.',
        'Best visuals I tried so far.',
        'Pricing is fair and worth it.',
        'Performance improved noticeably.',
        'Love the frequent updates.'
      ];
      const pick = (arr)=> arr[Math.floor(Math.random()*arr.length)];
      const newT = { name: pick(names), role: pick(roles), text: pick(texts), badges: [pick(['Prime','Basic']), pick(['Support','Visuals','Speed','Reliability'])] };
      const next = stored.concat(newT).slice(-10);
      localStorage.setItem('tData', JSON.stringify(next));
      localStorage.setItem('tLastAdd', String(now));
    }
    renderTestimonials();
  }

  // Promo banner logic
  function maybeShowPromo(){
    const banner = qs('#promo-banner');
    if(!banner) return;
    const last = parseInt(localStorage.getItem('promoLast') || '0', 10);
    const now = Date.now();
    const minGap = PROMO.minIntervalMin * 60 * 1000;
    const allowedTime = now - last > minGap;
    if(allowedTime && Math.random() < PROMO.showChance){
      const deal = PROMO.codes[Math.floor(Math.random() * PROMO.codes.length)];
      qs('#promo-message').textContent = deal.message;
      qs('#promo-code').textContent = deal.code;
      banner.setAttribute('aria-hidden','false');
      localStorage.setItem('promoLast', String(now));
      const close = qs('#promo-close');
      if(close){ close.onclick = ()=> banner.setAttribute('aria-hidden','true'); }
    } else {
      banner.setAttribute('aria-hidden','true');
    }
  }

  // Purchase helpers
  function currentCurrency(){
    return document.querySelector('.currency-switch .chip.active')?.getAttribute('data-currency') || 'USD';
  }

  function currentPlanMessage(){
    const plan = (qs('#purchase-plan-picked')?.textContent || 'Prime').trim();
    const cur = currentCurrency();
    const toUSD = (egp) => Math.round((egp / PRICING.egpPerUsd) * 100) / 100;
    const fmt = (amt, c) => c === 'USD' ? `$${amt}` : `E£${amt}`;
    const price = (p) => {
      if(p === 'Basic') return fmt(cur==='USD'? toUSD(PRICING.egp.basicMonth) : PRICING.egp.basicMonth, cur);
      return fmt(cur==='USD'? toUSD(PRICING.egp.primeMonth) : PRICING.egp.primeMonth, cur);
    };
    return `Hello! I want to buy ${plan} plan (${cur}) – price ${price(plan)}. Username: <your_username>`;
  }

  function wirePurchaseTools(){
    const btn = qs('#purchase-copy-msg');
    if(btn){
      btn.addEventListener('click', async ()=>{
        const msg = currentPlanMessage();
        await copy(msg);
        btn.textContent = 'Copied!';
        setTimeout(()=> btn.textContent = 'Copy ready message', 1000);
      });
    }
    const qrImg = qs('#purchase-qr');
    if(qrImg){
      const data = encodeURIComponent(CONTACT.discordUrl);
      // Primary QR provider
      qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${data}`;
      // Fallback if blocked
      qrImg.onerror = () => {
        qrImg.onerror = null;
        qrImg.src = `https://chart.googleapis.com/chart?cht=qr&chs=160x160&chl=${data}`;
      };
    }
  }

  function wireLanguageToggle(){
    const toggle = qs('#lang-toggle');
    if(!toggle) return;
    toggle.addEventListener('click', ()=>{
      const next = getLang() === 'en' ? 'ar' : 'en';
      setLang(next);
      applyStaticTranslations();
      buildAccordion();
      buildPlans();
      renderPricing();
      renderComparison();
      renderFAQ();
      renderTestimonials();
    });
  }

  function wirePurchase(){
    const modal = qs('#purchase-modal');
    const planPicked = qs('#purchase-plan-picked');
    const closeEls = qsa('[data-close-modal]', modal);
    qsa('[data-purchase]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const plan = btn.getAttribute('data-plan') || 'Prime';
        planPicked.textContent = plan.charAt(0).toUpperCase() + plan.slice(1);
        setContacts();
        togglePhoneVisibility();
        modal.setAttribute('aria-hidden', 'false');
        wirePurchaseTools();
      });
    });
    closeEls.forEach(el=> el.addEventListener('click', ()=> modal.setAttribute('aria-hidden','true')));
    document.addEventListener('keydown', (e)=>{
      if(e.key === 'Escape') modal.setAttribute('aria-hidden','true');
    });
  }

  function init(){
    setLang(getLang());
    setYear();
    setContacts();
    togglePhoneVisibility();
    applyStaticTranslations();
    buildAccordion();
    buildPlans();
    wireLanguageToggle();
    wirePurchase();

    wireCurrency();
    renderPricing();
    renderComparison();
    wireComparison();
    renderFAQ();

    rotateTestimonials();
    renderTestimonials();
    setInterval(rotateTestimonials, 30000); // check every 30s if we need to add (hour/2 hour)

    maybeShowPromo();
    wireCopy();

    initStats();
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(); 