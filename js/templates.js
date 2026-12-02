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
        art = `<div class="sc-wall"></div><div class="sc-vine l"></div><div class="sc-vine r"></div>
          <div class="sc-doorframe"><div class="leaf l"><i></i><i></i><b></b></div><div class="leaf r"><i></i><i></i><b></b></div></div>
          <div class="sc-step"></div>`; break;
      case 'curtain':
        art = `<div class="sc-stage"></div><div class="sc-valance"></div>
          <div class="sc-drape l"></div><div class="sc-drape r"></div>
          <div class="sc-monogram">${opts.mono || '✦'}</div>`; break;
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
    return `<div class="scene scn-${t.scene}" style="${vars}">${art}${label(names, hint)}</div>`;
  }
  function label(names, hint) {
    if (!names && !hint) return '';
    return `<div class="sc-label">${names ? `<p class="sc-names">${names}</p>` : ''}${hint ? `<p class="sc-hint">${hint}</p>` : ''}</div>`;
  }

  window.TEMPLATES = { list: T, byId, sceneHTML, occasions: OCC };
})();
