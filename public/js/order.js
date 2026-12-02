(function () {
  const S = SITE, T = TEMPLATES, t = I18N.t, esc = U.esc, L = U.L;
  const q = new URLSearchParams(location.search);
  const st = { buy: q.get('buy') === '1', pkg: q.get('pkg') || 'full', tpl: q.get('tpl') || T.list[0].id, occ: q.get('occ') || 'wedding' };
  if (q.get('pkg') && !q.get('buy')) st.buy = true;
  const CC = [['+964', '🇮🇶'], ['+966', '🇸🇦'], ['+971', '🇦🇪'], ['+974', '🇶🇦'], ['+965', '🇰🇼'], ['+973', '🇧🇭'], ['+968', '🇴🇲'], ['+962', '🇯🇴'], ['+961', '🇱🇧'], ['+963', '🇸🇾'], ['+20', '🇪🇬'], ['+90', '🇹🇷'], ['+49', '🇩🇪'], ['+44', '🇬🇧'], ['+1', '🇺🇸']];
  const LISTS = { basic: ['pb1', 'pb2', 'pb3'], full: ['pf1', 'pf2', 'pf3'], vip: ['pv1', 'pv2', 'pv3'] };

  U.mount({ bare: true, miniFooter: true });
  const pkn = document.getElementById('pkNext');
  if (pkn) pkn.onclick = () => { const pk = document.getElementById('picker'); pk.scrollBy({ left: (document.dir === 'rtl' ? -1 : 1) * 230, behavior: 'smooth' }); };
  document.getElementById('cc').innerHTML = CC.map(([c, f]) => `<option value="${c}">${f} ${c}</option>`).join('');

  function render() {
    document.getElementById('tabTry').setAttribute('aria-selected', !st.buy);
    document.getElementById('tabBuy').setAttribute('aria-selected', st.buy);
    document.getElementById('buyFrom').textContent = S.freeMode ? t('free') : t('o_buy_s') + ' ' + U.price(S.packages.basic.price);
    document.getElementById('oh1').textContent = t(st.buy ? 'o_h1_buy' : 'o_h1_try');
    document.getElementById('op').textContent = (st.buy && S.freeMode) ? t('free_note') : t(st.buy ? 'o_p_buy' : 'o_p_try');
    document.getElementById('trySteps').hidden = st.buy;
    document.getElementById('pkgs').hidden = !st.buy;
    document.getElementById('dataTitle').hidden = !st.buy;
    document.getElementById('changeLater').hidden = !st.buy;
    document.getElementById('stillBtn').hidden = !st.buy;
    const bb = document.getElementById('buyBar'); bb.hidden = !st.buy; bb.style.display = st.buy ? 'flex' : 'none';
    document.getElementById('go').textContent = t(st.buy && !S.freeMode ? 'o_create_buy' : 'o_create_free');
    document.getElementById('goNote').textContent = S.freeMode ? t('free_note') : t(st.buy ? 'o_buy_note' : 'o_free_note');
    document.getElementById('buyPkg').textContent = S.packages[st.pkg].icon + ' ' + t('pkg_' + st.pkg);
    document.getElementById('buyPrice').textContent = U.price(S.packages[st.pkg].price);

    document.getElementById('pkgs').innerHTML = ['basic', 'full', 'vip'].map(k => `
      <button type="button" class="pkg" aria-pressed="${k === st.pkg}" data-pkg="${k}">${S.packages[k].popular ? `<span class="tagp">${t('popular')}</span>` : ''}
        <div class="row"><span>${S.packages[k].icon} ${t('pkg_' + k)}</span><span dir="ltr">${U.price(S.packages[k].price)}</span></div>
        <small>${t('pkg_' + k + '_d')}</small><ul>${LISTS[k].map(x => `<li>✓ ${t(x)}</li>`).join('')}</ul></button>`).join('');
    document.querySelectorAll('[data-pkg]').forEach(b => b.onclick = () => { st.pkg = b.dataset.pkg; render(); });

    document.getElementById('occ').innerHTML = T.occasions.map(o => `<button type="button" aria-pressed="${o.id === st.occ}" data-occ="${o.id}">${esc(o[I18N.lang] || o.ar)}</button>`).join('');
    document.querySelectorAll('[data-occ]').forEach(b => b.onclick = () => { st.occ = b.dataset.occ; render(); });

    // القوالب المناسبة للمناسبة أولاً
    const list = [...T.list].sort((a, b) => (b.occ === st.occ) - (a.occ === st.occ));
    document.getElementById('tplCount').textContent = list.length;
    const pk = document.getElementById('picker'); const sc = pk.scrollLeft;
    pk.innerHTML = list.map(tp => `<button type="button" aria-pressed="${tp.id === st.tpl}" data-tpl="${tp.id}"><div class="mini cover">${T.sceneHTML(tp, {})}</div><span>${tp.id === st.tpl ? '✓ ' : ''}${esc(L(tp.name))}</span></button>`).join('');
    pk.scrollLeft = sc;
    document.querySelectorAll('[data-tpl]').forEach(b => b.onclick = () => { st.tpl = b.dataset.tpl; render(); });
  }

  document.getElementById('tabTry').onclick = () => { st.buy = false; render(); };
  document.getElementById('tabBuy').onclick = () => { st.buy = true; render(); };
  document.getElementById('stillBtn').onclick = () => { st.buy = false; render(); scrollTo({ top: 0, behavior: 'smooth' }); };
  document.addEventListener('curchange', render);

  function defaults(occ, owner) {
    const d = new Date(Date.now() + 60 * 864e5);
    const date = d.toISOString().slice(0, 10);
    const ar = I18N.lang;
    const W = {
      wedding:    { title: { ar: 'فرحة العمر', ku: 'بانگهێشتی ئاهەنگی هاوسەرگیری', en: 'Wedding Invitation' }, n1: { ar: 'العريس', ku: 'زاوا', en: 'Groom' }, n2: { ar: 'العروس', ku: 'بووک', en: 'Bride' } },
      henna:      { title: { ar: 'حنّة العروس', ku: 'شەوی خەنە', en: 'Henna Night' }, n1: { ar: 'العروس', ku: 'بووک', en: 'Bride' }, n2: { ar: '', ku: '', en: '' } },
      katb:       { title: { ar: 'ملچتنا', ku: 'مارەبڕین', en: 'Nikah' }, n1: { ar: 'العريس', ku: 'زاوا', en: 'Groom' }, n2: { ar: 'العروس', ku: 'بووک', en: 'Bride' } },
      engagement: { title: { ar: 'خطوبتنا', ku: 'ئاهەنگی دەستگیرانی', en: 'Engagement Party' }, n1: { ar: 'الخطيب', ku: 'دەستگیران', en: 'Fiancé' }, n2: { ar: 'الخطيبة', ku: 'دەستگیران', en: 'Fiancée' } },
      birthday:   { title: { ar: 'كبرنا سنة 🎂', ku: 'ڕۆژی لەدایکبوون', en: 'Birthday Party' }, n1: { ar: owner, ku: owner, en: owner }, n2: { ar: '', ku: '', en: '' } },
      baby:       { title: { ar: 'وصل الغالي', ku: 'پێشوازی منداڵ', en: 'Welcome Baby' }, n1: { ar: 'اسم المولود', ku: 'ناوی منداڵ', en: 'Baby name' }, n2: { ar: '', ku: '', en: '' } },
      grad:       { title: { ar: 'تخرّجنا 🎓', ku: 'دەرچووین 🎓', en: 'We graduated 🎓' }, n1: { ar: owner, ku: owner, en: owner }, n2: { ar: '', ku: '', en: '' } },
      party:      { title: { ar: 'دعوة حفلة', ku: 'بانگهێشتی ئاهەنگ', en: 'Party Invitation' }, n1: { ar: owner, ku: owner, en: owner }, n2: { ar: '', ku: '', en: '' } }
    }[occ] || {};
    const pick = o => (o && (o[ar] || o.ar)) || '';
    const wed = ['wedding', 'katb', 'engagement'].includes(occ);
    return {
      title: pick(W.title), n1: pick(W.n1), n2: pick(W.n2), date, time: '19:00',
      timeText: ar === 'en' ? '7:00 PM' : ar === 'ku' ? 'کاتژمێر ٧ی ئێوارە' : 'نبدي سبعة المسا',
      verse: wed && ar !== 'en' ? 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً' : '',
      intro: ar === 'en' ? 'We\'ve waited a long time for this day and we don\'t want it to pass without you. Come celebrate with us and make a memory we\'ll talk about for years.'
        : ar === 'ku' ? 'بە دڵێکی پڕ لە خۆشی بانگهێشتتان دەکەین بۆ بەشداریکردن لە خۆشترین ساتەکانی ژیانمان. ئامادەبوونتان خۆشییەکەمان تەواو دەکات.'
        : 'من زمان ننتظر هاليوم، وما نريده يعدّي بدونكم. تعالوا نفرح سوا ونسوّي ذكرى نحچي بيها سنين.',
      p1Label: wed ? (ar === 'en' ? "Groom's parents" : ar === 'ku' ? 'دایک و باوکی زاوا' : 'أهل العريس') : '', p1: '',
      p2Label: wed ? (ar === 'en' ? "Bride's parents" : ar === 'ku' ? 'دایک و باوکی بووک' : 'أهل العروس') : '', p2: '',
      venue: '', address: '', maps: '', notesTitle: '', notes: '', contactName: owner, contactPhone: '',
      closing: ar === 'en' ? 'Having you there is the gift' : ar === 'ku' ? 'ئامادەبوونتان گەورەترین دیارییە' : 'وجودكم ويانا هو الهدية',
      families: '', hashtag: '',
      program: [{ time: '19:00', label: ar === 'en' ? 'Loved ones arrive' : ar === 'ku' ? 'پێشوازی میوانان' : 'وصول الأحباب' },
                { time: '21:00', label: ar === 'en' ? 'Dinner' : ar === 'ku' ? 'نانی ئێوارە' : 'العشا' }],
      music: '', musicStart: 0, gallery: '', fontNames: '', fontBody: '', accent: '', paper: '', ink: '', lang: ar
    };
  }

  document.getElementById('f').onsubmit = async e => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const wa = document.getElementById('wa').value.replace(/\D/g, '');
    let bad = false;
    document.getElementById('eName').textContent = name ? '' : (bad = true, t('o_err_name'));
    document.getElementById('eEmail').textContent = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : (bad = true, t('o_err_email'));
    if (bad) return;
    const go = document.getElementById('go'); go.disabled = true; go.textContent = t('o_creating');
    try {
      const owner = { name, email, whatsapp: wa ? document.getElementById('cc').value + wa : '', sendOnWhatsapp: !!(wa && document.getElementById('waSend').checked) };
      const { id, key } = await STORE.create({ template: st.tpl, occasion: st.occ, pkg: S.freeMode ? 'vip' : st.buy ? st.pkg : 'trial', owner, ...defaults(st.occ, name) });
      // نحفظ روابط التحكم بالمتصفح حتى ما تضيع
      const mine = JSON.parse(SAFE_LS.getItem('my_invites') || '[]'); mine.unshift({ id, key, at: Date.now() }); SAFE_LS.setItem('my_invites', JSON.stringify(mine.slice(0, 20)));
      location.href = st.buy && !S.freeMode ? `pay.html?id=${id}&key=${key}&pkg=${st.pkg}` : `edit.html?id=${id}&key=${key}&new=1`;
    } catch (err) {
      go.disabled = false; render(); U.toast('⚠️ ' + err.message);
    }
  };

  render();
})();
