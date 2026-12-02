/* ============================================================
   القوالب — كل قالب: مشهد افتتاحي + ألوان + خط
   ضع صورة أو فيديو الغلاف بالمسار media/templates/<id>.jpg أو .mp4
   وسجّله بحقل cover حتى يظهر بدل الرسم
   ============================================================ */
(function () {
  const T = [
    { id: 'rose-door', scene: 'door', occ: 'wedding', badge: 'best',
      name: { ar: 'باب الورد', ku: 'دەرگای گوڵ', en: 'Rose Door' },
      tag: { ar: 'اطرقوا الباب ثلاثاً فينفتح على فرحكم', ku: 'سێ جار لە دەرگا بدەن تا بکرێتەوە', en: 'Knock three times and the door opens' },
      pal: { bg: '#2c1a12', wood: '#8a4b25', accent: '#c58bd8', ink: '#fff7ef', paper: '#fbf4ec', text: '#3b2417', gold: '#c9a04f' }, font: 'Aref Ruqaa' },

    { id: 'velvet', scene: 'curtain', occ: 'wedding', badge: 'best',
      name: { ar: 'ستارة المخمل', ku: 'پەردەی مەخمەڵ', en: 'Velvet Curtain' },
      tag: { ar: 'ستارة حمراء تنزاح عن اسميكما', ku: 'پەردەیەکی سوور لەسەر ناوەکانتان لادەچێت', en: 'A red curtain parts to reveal your names' },
      pal: { bg: '#3a0a10', curtain: '#9e1424', accent: '#e8c26a', ink: '#fff3df', paper: '#fff8ee', text: '#4a0f17', gold: '#e1b65a' }, font: 'Aref Ruqaa' },

    { id: 'wax-seal', scene: 'envelope', occ: 'wedding', badge: 'best',
      name: { ar: 'ختم الشمع', ku: 'مۆری مۆم', en: 'Wax Seal' },
      tag: { ar: 'ظرف بختم عنّابي يُفتح بلمسة', ku: 'زەرفێک بە مۆری سوور بە دەستلێدانێک دەکرێتەوە', en: 'A burgundy-sealed envelope opens with a tap' },
      pal: { bg: '#efe3d8', env: '#f3e9df', seal: '#7a1428', accent: '#7a1428', ink: '#3d2229', paper: '#fffaf5', text: '#3d2229', gold: '#b08a4a' }, font: 'Amiri' },

    { id: 'ring-box', scene: 'ringbox', occ: 'engagement', badge: 'best',
      name: { ar: 'علبة الخاتم', ku: 'قوتووی ئەنگوستیلە', en: 'Ring Box' },
      tag: { ar: 'علبة مخملية تنفتح عن الخاتم', ku: 'قوتوویەکی مەخمەڵی ئەنگوستیلەکە دەردەخات', en: 'A velvet box opens on the ring' },
      pal: { bg: '#1d1630', box: '#5b1f3a', accent: '#f1c6d8', ink: '#fff6fb', paper: '#fff7fa', text: '#3a1830', gold: '#e3c07b' }, font: 'Reem Kufi' },

    { id: 'scroll', scene: 'scroll', occ: 'wedding', badge: 'best',
      name: { ar: 'المخطوطة', ku: 'دەستنووس', en: 'The Scroll' },
      tag: { ar: 'مخطوطة ملفوفة تنبسط بالدعوة', ku: 'دەستنووسێکی پێچراو بە بانگهێشتەکە دەکرێتەوە', en: 'A rolled scroll unfurls your invitation' },
      pal: { bg: '#3b2e22', parchment: '#efe0c2', accent: '#8b5a2b', ink: '#fff6e6', paper: '#fbf3e3', text: '#4a3420', gold: '#b88a44' }, font: 'Scheherazade New' },

    { id: 'marble-arch', scene: 'arch', occ: 'wedding', badge: 'best',
      name: { ar: 'قوس الرخام', ku: 'کەوانەی مەڕمەڕ', en: 'Marble Arch' },
      tag: { ar: 'بوابتان من الرخام تنفتحان على ممرّ الياسمين', ku: 'دوو دەرگای مەڕمەڕ بەسەر ڕێڕەوی یاسەمیندا دەکرێنەوە', en: 'Marble gates open onto a jasmine aisle' },
      pal: { bg: '#e9e4dc', stone: '#f4f1ec', accent: '#9aa88a', ink: '#33302b', paper: '#fdfcf9', text: '#33302b', gold: '#b9a26a' }, font: 'El Messiri' },

    { id: 'pink-dream', scene: 'envelope', occ: 'wedding', badge: 'best',
      name: { ar: 'حلم زهري', ku: 'خەونی پەمەیی', en: 'Pink Dream' },
      tag: { ar: 'ظرف وردي ناعم بختم لؤلؤي', ku: 'زەرفێکی پەمەیی نەرم بە مۆری مرواری', en: 'A soft pink envelope with a pearl seal' },
      pal: { bg: '#f7dde4', env: '#f9e6ec', seal: '#e9d9c9', accent: '#d9849b', ink: '#5a2a3a', paper: '#fff8fa', text: '#5a2a3a', gold: '#caa27a' }, font: 'Marhey' },

    { id: 'starry', scene: 'stars', occ: 'wedding', badge: 'best',
      name: { ar: 'ليلة النجوم', ku: 'شەوی ئەستێرەکان', en: 'Starry Night' },
      tag: { ar: 'سماء تتلألأ ويظهر اسماكما بين النجوم', ku: 'ئاسمانێکی درەوشاوە و ناوەکانتان لە نێو ئەستێرەکان', en: 'A glittering sky reveals your names among the stars' },
      pal: { bg: '#0b1230', sky: '#16224f', accent: '#f6d98a', ink: '#f3f0ff', paper: '#f7f6ff', text: '#1b2147', gold: '#f0cf7d' }, font: 'Aref Ruqaa' },

    { id: 'petal-rain', scene: 'petals', occ: 'wedding', badge: 'new',
      name: { ar: 'مطر الورد', ku: 'بارانی گوڵ', en: 'Petal Rain' },
      tag: { ar: 'بتلات ورد تتساقط وتكشف الدعوة', ku: 'پەڕەی گوڵ دەبارێت و بانگهێشتەکە ئاشکرا دەکات', en: 'Falling petals reveal the invitation' },
      pal: { bg: '#fff1f2', petal: '#f48aa4', accent: '#e05a7f', ink: '#4b1f2e', paper: '#ffffff', text: '#4b1f2e', gold: '#d9a066' }, font: 'Amiri' },

    { id: 'emerald-door', scene: 'door', occ: 'wedding', badge: 'new',
      name: { ar: 'الباب الزمرّدي', ku: 'دەرگای زومڕوودی', en: 'Emerald Door' },
      tag: { ar: 'باب أخضر بنقوش ذهبية تحت الورد الأبيض', ku: 'دەرگایەکی سەوز بە نەخشی زێڕین لەژێر گوڵی سپی', en: 'A green door with gold carvings under white roses' },
      pal: { bg: '#0f2a22', wood: '#1f5a46', accent: '#f4f1e6', ink: '#fbf8ef', paper: '#f8f6ee', text: '#163b30', gold: '#d6b25e' }, font: 'Reem Kufi' },

    { id: 'pearl', scene: 'envelope', occ: 'wedding', badge: 'new',
      name: { ar: 'اللؤلؤ الأبيض', ku: 'مروارییە سپی', en: 'White Pearl' },
      tag: { ar: 'ظرف أبيض بختم فضّي وفيونكة حرير', ku: 'زەرفێکی سپی بە مۆری زیوی و پاپیۆنی ئاوریشم', en: 'A white envelope, silver seal and silk bow' },
      pal: { bg: '#eeeae6', env: '#fbfaf8', seal: '#b9bcc3', accent: '#8d939e', ink: '#2f3138', paper: '#ffffff', text: '#2f3138', gold: '#a9adb6' }, font: 'El Messiri' },

    { id: 'burgundy', scene: 'curtain', occ: 'wedding', badge: 'new',
      name: { ar: 'العنّابي', ku: 'شەرابی', en: 'Burgundy' },
      tag: { ar: 'ستارة عنّابية بإطار ذهبي', ku: 'پەردەیەکی شەرابی بە چوارچێوەی زێڕین', en: 'A burgundy curtain in a gold frame' },
      pal: { bg: '#2a0c14', curtain: '#5e1527', accent: '#d9b16a', ink: '#fff2e8', paper: '#fff8f2', text: '#4a1222', gold: '#d9b16a' }, font: 'Amiri' },

    { id: 'henna', scene: 'petals', occ: 'henna', badge: 'new',
      name: { ar: 'ليلة الحنّة', ku: 'شەوی خەنە', en: 'Henna Night' },
      tag: { ar: 'ألوان دافئة ونقوش حنّة', ku: 'ڕەنگی گەرم و نەخشی خەنە', en: 'Warm colours and henna patterns' },
      pal: { bg: '#3a1408', petal: '#e3a23b', accent: '#e3a23b', ink: '#fff3dc', paper: '#fff8ec', text: '#5a2410', gold: '#e3a23b' }, font: 'Lalezar' },

    { id: 'grad-cap', scene: 'cap', occ: 'party', badge: 'new',
      name: { ar: 'قبعة التخرّج', ku: 'کڵاوی دەرچوون', en: 'Grad Cap' },
      tag: { ar: 'ارمِ القبعة بلمسة وتطير القبعات', ku: 'بە دەستلێدانێک کڵاوەکە فڕێبدە', en: 'Toss the cap with a tap' },
      pal: { bg: '#0f1c3a', sky: '#1d3366', accent: '#f2c14e', ink: '#ffffff', paper: '#f6f8ff', text: '#13234a', gold: '#f2c14e' }, font: 'Cairo' },

    { id: 'balloons', scene: 'balloons', occ: 'birthday', badge: 'new',
      name: { ar: 'بالونات', ku: 'باڵۆن', en: 'Balloons' },
      tag: { ar: 'بالونات ملوّنة تطير وتكشف الحفلة', ku: 'باڵۆنی ڕەنگاوڕەنگ دەفڕن', en: 'Colourful balloons float away' },
      pal: { bg: '#fff6e9', accent: '#ff5d8f', ink: '#2b2350', paper: '#ffffff', text: '#2b2350', gold: '#ffb703' }, font: 'Marhey' },

    { id: 'baby-cloud', scene: 'stars', occ: 'baby', badge: 'new',
      name: { ar: 'غيمة المولود', ku: 'هەوری منداڵ', en: 'Baby Cloud' },
      tag: { ar: 'سماء ناعمة ونجوم صغيرة لمولودكم', ku: 'ئاسمانێکی نەرم بۆ منداڵەکەتان', en: 'A soft sky with little stars for your baby' },
      pal: { bg: '#cfe3f7', sky: '#e8f2fc', accent: '#7fb2e5', ink: '#24405e', paper: '#ffffff', text: '#24405e', gold: '#f2c879' }, font: 'Tajawal' }
  ];

  const OCC = [
    { id: 'wedding',    ar: 'زفاف', ku: 'ئاهەنگی هاوسەرگیری', en: 'Wedding' },
    { id: 'henna',      ar: 'حنّة', ku: 'خەنەبەندان', en: 'Henna' },
    { id: 'katb',       ar: 'عقد قِران', ku: 'مارەبڕین', en: 'Nikah' },
    { id: 'engagement', ar: 'خطوبة', ku: 'دەستگیرانی', en: 'Engagement' },
    { id: 'birthday',   ar: 'عيد ميلاد', ku: 'ڕۆژی لەدایکبوون', en: 'Birthday' },
    { id: 'baby',       ar: 'مولود جديد', ku: 'منداڵی نوێ', en: 'New baby' },
    { id: 'party',      ar: 'حفلة', ku: 'ئاهەنگ', en: 'Party' }
  ];

  /* ---------- رسومات SVG أصلية لايمت (باب، ستارة) ---------- */
  let UID = 0;
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const f1 = n => Math.round(n * 10) / 10;
  const GREENS = ['#2f5a2c', '#3f6e35', '#4f7f3d', '#5f8f47', '#2a4d27', '#6d9a4f'];

  // نقاط على طول القوس والجوانب حتى تنمو عليها النبتة
  function vinePoints(r) {
    const pts = [];
    for (let i = 0; i <= 22; i++) { const a = Math.PI + (i / 22) * Math.PI; pts.push([200 + 150 * Math.cos(a), 272 + 150 * Math.sin(a)]); }
    for (let y = 280; y <= 660; y += 22) { pts.push([42 + r() * 22, y]); pts.push([358 - r() * 22, y]); }
    for (let x = 0; x <= 400; x += 26) pts.push([x, 40 + r() * 70]);
    return pts;
  }
  const VCACHE = {};
  function vines(seed, flowerFill) {
    const key = seed + flowerFill; if (VCACHE[key]) return VCACHE[key];
    const r = rng(seed); const lv = GREENS.map(() => ''); let fl = '', ce = '';
    vinePoints(r).forEach(([x, y]) => {
      const n = 3 + Math.floor(r() * 3);
      for (let i = 0; i < n; i++) {
        const cx = x + (r() - .5) * 46, cy = y + (r() - .5) * 40, a = r() * Math.PI, L = 5 + r() * 6, W = 2.6 + r() * 2.4;
        const ex = Math.cos(a) * L, ey = Math.sin(a) * L, nx = -Math.sin(a) * W * 2, ny = Math.cos(a) * W * 2;
        lv[Math.floor(r() * GREENS.length)] += `M${f1(cx - ex)},${f1(cy - ey)}q${f1(ex + nx)},${f1(ey + ny)} ${f1(2 * ex)},${f1(2 * ey)}q${f1(-ex - nx)},${f1(-ey - ny)} ${f1(-2 * ex)},${f1(-2 * ey)}z`;
      }
      if (r() < .55) { const m = 1 + Math.floor(r() * 2); for (let i = 0; i < m; i++) {
        const fx = f1(x + (r() - .5) * 40), fy = f1(y + (r() - .5) * 34), sz = 2.4 + r() * 2.2;
        fl += `<circle cx="${fx}" cy="${fy}" r="${f1(sz)}" stroke-width="${f1(sz * 1.7)}" stroke-dasharray="0 ${f1(sz * 1.2566)}"/>`;
        ce += `M${fx},${fy}h.01`;
      } }
    });
    return (VCACHE[key] = `<g class="vines">${lv.map((d, i) => d && `<path d="${d}" fill="${GREENS[i]}"/>`).join('')}<g fill="none" stroke="${flowerFill}" stroke-linecap="round">${fl}</g><path d="${ce}" stroke="rgba(255,240,200,.95)" stroke-width="2.4" stroke-linecap="round"/></g>`);
  }
  function carving(x, y, w, h) {
    const cx = x + w / 2, s = Math.min(w, h);
    const d = `M${cx},${y + h - 8} C${cx},${y + h * .6} ${cx},${y + h * .35} ${cx},${y + 10}
      M${cx},${y + h * .72} c${-s * .32},${-s * .05} ${-s * .4},${-s * .3} ${-s * .2},${-s * .36} c${s * .12},-${s * .03} ${s * .16},${s * .1} ${s * .06},${s * .14}
      M${cx},${y + h * .72} c${s * .32},${-s * .05} ${s * .4},${-s * .3} ${s * .2},${-s * .36} c${-s * .12},-${s * .03} ${-s * .16},${s * .1} ${-s * .06},${s * .14}
      M${cx},${y + h * .42} c${-s * .3},${-s * .04} ${-s * .36},${-s * .28} ${-s * .18},${-s * .33} c${s * .1},-${s * .02} ${s * .14},${s * .09} ${s * .05},${s * .12}
      M${cx},${y + h * .42} c${s * .3},${-s * .04} ${s * .36},${-s * .28} ${s * .18},${-s * .33} c${-s * .1},-${s * .02} ${-s * .14},${s * .09} ${-s * .05},${s * .12}`;
    return `<path d="${d}" fill="none" stroke="rgba(0,0,0,.38)" stroke-width="3" stroke-linecap="round"/>
      <path d="${d}" fill="none" stroke="rgba(255,230,190,.16)" stroke-width="1.4" stroke-linecap="round" transform="translate(-1,-1)"/>
      <circle cx="${cx}" cy="${y + 12}" r="5" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="2.4"/>`;
  }
  function leaf(side, id) {
    const L = side === 'l';
    const x0 = L ? 80 : 200, x1 = L ? 200 : 320;
    const shape = L ? 'M80,640 V272 A120,120 0 0 1 200,152 V640 Z' : 'M200,640 V152 A120,120 0 0 1 320,272 V640 Z';
    const px = x0 + 16, pw = 88;
    let grain = ''; for (let gx = x0 + 6; gx < x1; gx += 9) grain += `<line x1="${gx}" y1="150" x2="${gx + 2}" y2="640" stroke="rgba(0,0,0,.07)" stroke-width="1.2"/>`;
    const hx = L ? 190 : 206;
    return `<g class="lf ${side}">
      <path d="${shape}" style="fill:var(--wood)"/><path d="${shape}" fill="url(#wd${id})"/>${grain}
      <path d="${L ? `M${px},420 V250 A${pw / 2 + 30},${pw / 2 + 30} 0 0 1 ${px + pw},212 V420 Z` : `M${px},420 V212 A${pw / 2 + 30},${pw / 2 + 30} 0 0 1 ${px + pw},250 V420 Z`}" fill="rgba(0,0,0,.12)" stroke="rgba(0,0,0,.35)" stroke-width="2.5"/>
      ${carving(px, 226, pw, 186)}
      <rect x="${px}" y="448" width="${pw}" height="160" rx="6" fill="rgba(0,0,0,.12)" stroke="rgba(0,0,0,.35)" stroke-width="2.5"/>
      ${carving(px, 454, pw, 150)}
      <rect x="${L ? 80 : 296}" y="300" width="24" height="9" rx="3" fill="#2b241f"/><rect x="${L ? 80 : 296}" y="560" width="24" height="9" rx="3" fill="#2b241f"/>
      <rect x="${hx - 5}" y="392" width="10" height="70" rx="4" fill="#2b241f"/>
      <circle cx="${hx}" cy="440" r="9" fill="none" stroke="var(--gold)" stroke-width="3"/>
      <path d="${shape}" fill="url(#sh${id})"/>
    </g>`;
  }
  function doorSVG(t) {
    const id = ++UID, seed = t.id.split('').reduce((a, c) => a + c.charCodeAt(0), 7);
    const flowerFill = t.pal.accent;
    return `<svg class="art" viewBox="0 0 400 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id="bk${id}" width="64" height="32" patternUnits="userSpaceOnUse"><rect width="64" height="32" fill="#d9c7a7"/>
          <path d="M0,0.5 H64 M0,16.5 H64 M0.5,0 V16 M32.5,16 V32" stroke="rgba(90,60,30,.22)" stroke-width="1.4"/></pattern>
        <linearGradient id="wd${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".10"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>
        <linearGradient id="sh${id}" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".45" stop-color="#fff" stop-opacity=".07"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>
        <radialGradient id="gl${id}" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="#fffbe9"/><stop offset=".45" stop-color="#f6dca2"/><stop offset="1" stop-color="#b98a4e"/></radialGradient>
        <clipPath id="cp${id}"><path d="M80,640 V272 A120,120 0 0 1 320,272 V640 Z"/></clipPath>
      </defs>
      <rect width="400" height="720" fill="url(#bk${id})"/>
      <rect y="660" width="400" height="60" fill="#b9a688"/>
      <g clip-path="url(#cp${id})">
        <rect x="70" y="140" width="260" height="520" fill="url(#gl${id})"/>
        <path d="M100,640 L175,430 H225 L300,640 Z" fill="#e8d9bd" opacity=".9"/>
        <path d="M150,430 V350 A50,50 0 0 1 250,350 V430" fill="none" stroke="rgba(160,120,70,.45)" stroke-width="5"/>
        <ellipse cx="110" cy="560" rx="40" ry="70" fill="#5f8f47" opacity=".75"/><ellipse cx="290" cy="560" rx="40" ry="70" fill="#4f7f3d" opacity=".75"/>
        <circle cx="200" cy="330" r="60" fill="#fff" opacity=".35"/>
        <g class="leaves">${leaf('l', id)}${leaf('r', id)}</g>
      </g>
      <path d="M80,640 V272 A120,120 0 0 1 320,272 V640" fill="none" stroke="#e8dcc4" stroke-width="30"/>
      <path d="M80,640 V272 A120,120 0 0 1 320,272 V640" fill="none" stroke="rgba(90,60,30,.35)" stroke-width="30" stroke-dasharray="2 26"/>
      <path d="M65,640 V272 A135,135 0 0 1 335,272 V640" fill="none" stroke="rgba(0,0,0,.12)" stroke-width="2"/>
      <rect x="44" y="636" width="312" height="26" rx="4" fill="#cdbb9c"/><rect x="44" y="658" width="312" height="5" fill="rgba(0,0,0,.12)"/>
      ${vines(seed, flowerFill)}
    </svg>`;
  }
  function curtainSVG(t) {
    const id = ++UID;
    let pleats = '';
    for (let i = 0; i < 6; i++) pleats += `<path d="M${i * 36},0 Q${i * 36 + 8},360 ${i * 36 - 6},720" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="10"/><path d="M${i * 36 + 16},0 Q${i * 36 + 22},360 ${i * 36 + 12},720" fill="none" stroke="rgba(255,255,255,.10)" stroke-width="6"/>`;
    const drape = side => {
      const L = side === 'l';
      const shape = L ? 'M0,0 H214 Q205,300 150,470 Q190,600 214,720 H0 Z' : 'M400,0 H186 Q195,300 250,470 Q210,600 186,720 H400 Z';
      return `<g class="dr ${side}"><path d="${shape}" fill="url(#cv${id})"/>
        <g clip-path="url(#dc${side}${id})" transform="${L ? '' : 'translate(186 0)'}">${pleats}</g>
        <path d="${shape}" fill="url(#cs${id})"/>
        <g transform="translate(${L ? 150 : 250} 470)"><ellipse rx="26" ry="9" fill="var(--gold)"/><ellipse rx="26" ry="9" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="1.5"/>
          <path d="M-4,8 h8 l7,62 h-22 Z" fill="var(--gold)"/><path d="M-11,70 h22" stroke="rgba(0,0,0,.25)" stroke-width="2" stroke-dasharray="2 2"/></g></g>`;
    };
    let scallop = 'M0,0 H400 V70'; for (let x = 400; x > 0; x -= 50) scallop += ` Q${x - 25},118 ${x - 50},70`; scallop += ' Z';
    return `<svg class="art" viewBox="0 0 400 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="cv${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:var(--curtain)"/><stop offset="1" style="stop-color:var(--curtain)" stop-opacity=".85"/></linearGradient>
        <linearGradient id="cs${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".25" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
        <radialGradient id="sp${id}" cx=".5" cy=".38" r=".55"><stop offset="0" stop-color="#ffe9b8" stop-opacity=".75"/><stop offset=".5" stop-color="#7a2a20" stop-opacity=".35"/><stop offset="1" style="stop-color:var(--bg)"/></radialGradient>
        <clipPath id="dcl${id}"><path d="M0,0 H214 Q205,300 150,470 Q190,600 214,720 H0 Z"/></clipPath>
        <clipPath id="dcr${id}"><path d="M214,0 H0 Q9,300 64,470 Q24,600 0,720 H214 Z"/></clipPath>
      </defs>
      <rect width="400" height="720" style="fill:var(--bg)"/><rect width="400" height="720" fill="url(#sp${id})"/>
      <path d="M60,720 L130,560 H270 L340,720 Z" fill="rgba(255,220,160,.12)"/>
      ${drape('l')}${drape('r')}
      <path d="${scallop}" style="fill:var(--curtain)"/><path d="${scallop}" fill="url(#cs${id})"/>
      <path d="${scallop.replace(' Z', '').replace('M0,0 H400 V70', 'M400,70')}" fill="none" stroke="var(--gold)" stroke-width="5"/>
      <path d="${scallop.replace(' Z', '').replace('M0,0 H400 V70', 'M400,78')}" fill="none" stroke="var(--gold)" stroke-width="9" stroke-dasharray="1.5 3" opacity=".8" transform="translate(0 8)"/>
      <rect width="400" height="16" fill="var(--gold)" opacity=".85"/>
    </svg>`;
  }

  function byId(id) { return T.find(t => t.id === id) || T[0]; }

  /* ---------- رسم المشهد (يُستخدم للغلاف وللافتتاحية) ---------- */
  function sceneHTML(t, opts) {
    opts = opts || {};
    const p = t.pal;
    const names = opts.names || '';
    const hint = opts.hint || '';
    const vars = Object.entries(p).map(([k, v]) => `--${k}:${v}`).join(';');
    if (t.cover) {
      const media = /\.mp4$/.test(t.cover)
        ? `<video class="sc-media" src="${t.cover}" autoplay muted loop playsinline></video>`
        : `<img class="sc-media" src="${t.cover}" alt="">`;
      return `<div class="scene scn-${t.scene} has-media" style="${vars}">${media}${label(names, hint)}</div>`;
    }
    let art = '';
    switch (t.scene) {
      case 'door':
        art = doorSVG(t); break;
      case 'curtain':
        art = curtainSVG(t) + `<div class="sc-monogram">${opts.mono || '✦'}</div>`; break;
      case 'envelope':
        art = `<div class="sc-env"><div class="env-back"></div><div class="env-letter"></div><div class="env-front"></div>
          <div class="env-flap"></div><div class="env-seal">${opts.mono || '✦'}</div></div>`; break;
      case 'ringbox':
        art = `<div class="sc-spot"></div><div class="sc-box"><div class="box-lid"></div><div class="box-base"><div class="box-ring"></div></div></div>`; break;
      case 'scroll':
        art = `<div class="sc-scroll"><div class="rod t"></div><div class="sheet"></div><div class="rod b"></div></div>`; break;
      case 'arch':
        art = `<div class="sc-arch"><div class="arch-in"></div><div class="gate l"></div><div class="gate r"></div></div>
          <div class="sc-col l"></div><div class="sc-col r"></div>`; break;
      case 'stars':
        art = `<div class="sc-sky">${Array.from({ length: 40 }, (_, i) =>
          `<i style="left:${(i * 37) % 100}%;top:${(i * 53) % 90}%;animation-delay:${(i % 7) * .3}s"></i>`).join('')}</div><div class="sc-moon"></div>`; break;
      case 'petals':
        art = `<div class="sc-petals">${Array.from({ length: 24 }, (_, i) =>
          `<i style="left:${(i * 41) % 100}%;animation-delay:${(i % 8) * .45}s;animation-duration:${5 + (i % 4)}s"></i>`).join('')}</div><div class="sc-frame"></div>`; break;
      case 'balloons':
        art = `<div class="sc-balloons">${['#ff5d8f', '#ffb703', '#3cc6a8', '#7b6cf6', '#fb8500', '#4cc9f0', '#ff5d8f'].map((c, i) =>
          `<i style="--c:${c};left:${8 + i * 13}%;animation-delay:${i * .25}s"></i>`).join('')}</div>`; break;
      case 'cap':
        art = `<div class="sc-sky"></div><div class="sc-cap"><div class="cap-top"></div><div class="cap-base"></div><div class="cap-tassel"></div></div>`; break;
    }
    return `<div class="scene scn-${t.scene}${opts.open ? ' open' : ''}" style="${vars}">${art}${label(names, hint)}</div>`;
  }
  function label(names, hint) {
    if (!names && !hint) return '';
    return `<div class="sc-label">${names ? `<p class="sc-names">${names}</p>` : ''}${hint ? `<p class="sc-hint">${hint}</p>` : ''}</div>`;
  }

  window.TEMPLATES = { list: T, byId, sceneHTML, occasions: OCC };
})();
