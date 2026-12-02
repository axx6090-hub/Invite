(function () {
  const S = SITE, T = TEMPLATES, t = I18N.t, esc = U.esc, L = U.L;
  const SAMPLE = { ar: 'علي & نور', ku: 'ئاری & ڕۆژ', en: 'Ali & Noor' };
  let counts = {};

  function tcard(tp) {
    const n = counts[tp.id];
    return `<li class="tcard">
      <a class="cover" href="i.html?demo=${tp.id}" aria-label="${esc(L(tp.name))}">
        ${tp.badge === 'best' ? `<span class="badge">${t('badge_best')}</span>` : `<span class="badge new">${t('badge_new')}</span>`}
        ${T.sceneHTML(tp, { names: L(SAMPLE), mono: '✦' })}
        ${n ? `<div class="meta"><span><b>♥</b> ${n} ${t('orders_n')}</span></div>` : ''}
      </a>
      <h4>${esc(L(tp.name))}</h4><p>${esc(L(tp.tag))}</p>
      <div class="acts"><a href="order.html?tpl=${tp.id}&occ=${tp.occ}">${t('tpl_order')}</a><a href="i.html?demo=${tp.id}">${t('tpl_preview')}</a></div>
    </li>`;
  }

  function render() {
    // الهيرو
    const heroT = ['wax-seal', 'velvet', 'marble-arch'].map(T.byId);
    document.getElementById('heroPhones').innerHTML = heroT.map(tp =>
      `<a class="phone cover" href="i.html?demo=${tp.id}">${T.sceneHTML(tp, { names: L(SAMPLE), mono: '✦' })}</a>`).join('');
    document.getElementById('stats').innerHTML = S.stats.map(s =>
      `<div><b>${s.value === 'auto' ? T.list.length : esc(s.value)}</b><span>${esc(L(s.label))}</span></div>`).join('');

    // القوالب
    document.getElementById('railBest').innerHTML = T.list.filter(x => x.badge === 'best').map(tcard).join('');
    document.getElementById('railNew').innerHTML = T.list.filter(x => x.badge !== 'best').map(tcard).join('');

    // الآراء
    const rb = document.getElementById('revBox');
    if (!S.reviews.length) { document.getElementById('reviews').style.display = 'none'; }
    else {
      const avg = (S.reviews.reduce((a, r) => a + (r.stars || 5), 0) / S.reviews.length).toFixed(1);
      rb.innerHTML = `<div class="rev-wrap"><div class="rev-sum"><div class="big">${avg}</div><div><div class="stars">★★★★★</div></div></div>
        <div class="rev-list">${S.reviews.map(r => `<figure class="rev"><div class="stars">${'★'.repeat(r.stars || 5)}</div>
          ${r.audio ? `<audio controls src="${esc(r.audio)}" style="width:100%"></audio>` : ''}
          <blockquote>${esc(r.text)}</blockquote>
          <div class="who"><span class="av">${esc((r.name || '?')[0])}</span><div><b>${esc(r.name)}</b>${r.place ? `<br><small>${esc(r.place)}</small>` : ''}</div><span class="ver">✔ ${t('rev_verified')}</span></div></figure>`).join('')}</div></div>`;
    }

    // محادثة واتساب
    document.getElementById('chatNames').textContent = L(SAMPLE);
    document.getElementById('chatTitle').textContent = (I18N.lang === 'en' ? 'Wedding · ' : I18N.lang === 'ku' ? 'بانگهێشتی ئاهەنگ · ' : 'عرس ') + L(SAMPLE);
    document.getElementById('chatDate').textContent = I18N.lang === 'en' ? 'Thursday · Yaqout Hall' : I18N.lang === 'ku' ? 'پێنجشەممە · هۆڵی یاقووت' : 'الخميس • قاعة الياقوت';
    document.getElementById('chatDomain').textContent = S.brand.domain || location.host;
    document.getElementById('chatThumb').innerHTML = T.sceneHTML(T.byId('rose-door'), { names: L(SAMPLE) });

    // المزايا
    renderFeatures();

    // الباقات
    const P = S.packages;
    const lists = { basic: ['pb1', 'pb2', 'pb3', 'pb4'], full: ['pf1', 'pf2', 'pf3', 'pf4', 'pf5', 'pf6'], vip: ['pv1', 'pv2', 'pv3', 'pv4', 'pv5', 'pv6', 'pv7', 'pv8', 'pv9', 'pv10'] };
    document.getElementById('plans').innerHTML = ['basic', 'full', 'vip'].map(k => `
      <div class="plan ${P[k].popular ? 'pop' : ''}">${P[k].popular ? `<span class="tagp">${t('popular')}</span>` : ''}
        <div class="plan-head"><div class="em">${P[k].icon}</div><h3>${t('pkg_' + k)}</h3><p class="d">${t('pkg_' + k + '_d')}</p>
        <div class="price">${S.freeMode ? `<s class="was">$${P[k].price}</s> ` : ''}${U.price(P[k].price)}</div></div>
        <div class="plan-body"><ul>${lists[k].map(x => `<li>${U.ico('check', 'ico ck')}<span>${t(x)}</span></li>`).join('')}</ul>
        <a class="btn ${P[k].popular ? '' : 'ghost'}" href="order.html?buy=1&pkg=${k}">${t('start_pkg')}</a></div></div>`).join('');

    document.getElementById('stickyBtn').textContent = S.freeMode ? t('sticky_free') : t('sticky') + ' ' + U.price(P.basic.price);
    if (S.freeMode) { const hb = document.querySelector('[data-i="hero_badge"]'); if (hb) hb.textContent = t('free_badge'); }
    const wa = document.getElementById('stickyWa');
    if (S.brand.whatsapp) wa.href = 'https://wa.me/' + S.brand.whatsapp; else wa.remove();
  }

  const FEATS = [
    ['rsvp', 'rsvp'], ['private', 'lock'], ['music', 'music'], ['album', 'camera'], ['edit', 'pen'], ['font', 'type'], ['qr', 'qr'], ['wish', 'wish']
  ];
  let cur = 'rsvp';
  function renderFeatures() {
    document.getElementById('featTabs').innerHTML = FEATS.map(([k, ic]) =>
      `<button class="tab" role="tab" aria-selected="${k === cur}" data-f="${k}"><span class="ti">${U.ico(ic)}</span><span><strong>${t('f_' + k)}</strong><span>${t('f_' + k + '_s')}</span></span></button>`).join('');
    document.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { cur = b.dataset.f; renderFeatures(); });
    const ic = FEATS.find(f => f[0] === cur)[1];
    let body = '';
    const nm = L(SAMPLE);
    switch (cur) {
      case 'rsvp':
        body = `<div class="box"><div style="display:flex;justify-content:space-between;font-size:13px;opacity:.8"><span>${t('demo_now')}</span><span>${t('demo_updated')}</span></div>
          <div class="rsvp-demo" style="margin-top:10px"><div class="ring"><div><strong>87</strong><small>${t('demo_coming')}</small></div></div>
          <div class="legend"><div><i style="background:var(--mint)"></i>87 ${t('demo_yes')}</div><div><i style="background:var(--sun)"></i>23 ${t('demo_wait')}</div><div><i style="background:var(--pink)"></i>6 ${t('demo_no')}</div></div></div>
          <div class="glist"><div><span class="av">ر</span>رغد كريم<em>+2</em></div><div><span class="av">ح</span>حسين عباس<em>+3</em></div><div><span class="av">د</span>دعاء ياسر<em>+1</em></div></div></div>`; break;
      case 'private':
        body = `<div class="box" style="text-align:center"><small style="opacity:.75">${t('i_private')}</small><div style="font-family:'Aref Ruqaa';font-size:30px">الأستاذ أحمد وأهل بيته</div><div style="opacity:.8;font-size:13px;direction:ltr">${esc(S.brand.domain)}/i/…?g=ahmad</div></div>`; break;
      case 'music':
        body = `<div class="box" style="display:flex;gap:12px;align-items:center"><div style="width:54px;height:54px;border-radius:14px;background:var(--pink);display:grid;place-items:center;color:#fff">${U.ico('music')}</div><div style="flex:1"><b>♫ ♫ ♫</b><div style="height:6px;background:rgba(255,255,255,.15);border-radius:4px;margin-top:8px"><div style="width:38%;height:100%;background:var(--sun);border-radius:4px"></div></div></div><span>0:42</span></div>`; break;
      case 'album':
        body = `<div class="box" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">${['#f7b2c4', '#a8e6d6', '#ffd58a', '#c7bfff', '#ffb38a', '#9fd3ff'].map(c => `<div style="aspect-ratio:1;border-radius:10px;background:${c}"></div>`).join('')}</div>`; break;
      case 'edit':
        body = `<div class="box"><div style="display:grid;gap:8px"><div style="background:rgba(255,255,255,.1);border-radius:10px;padding:8px">${t('f_n1')}: <b>علي</b></div><div style="background:rgba(255,255,255,.1);border-radius:10px;padding:8px">${t('f_venue')}: <b>قاعة الياقوت</b></div><div class="swatches">${['#ff4f81', '#7a1428', '#1f5a46', '#c9a04f', '#2a2140'].map(c => `<span style="width:28px;height:28px;border-radius:50%;background:${c};display:inline-block;border:2px solid #fff"></span>`).join('')}</div></div></div>`; break;
      case 'font':
        U.loadFonts(S.fonts);
        body = `<div class="box" style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${S.fonts.slice(0, 6).map(f => `<div style="font-family:'${f}';font-size:24px;background:rgba(255,255,255,.08);border-radius:10px;padding:6px;text-align:center">${nm}</div>`).join('')}</div>`; break;
      case 'qr':
        body = `<div class="box" style="display:flex;gap:16px;align-items:center"><div style="width:110px;height:110px;background:#fff;border-radius:12px;display:grid;grid-template-columns:repeat(7,1fr);padding:8px;gap:2px">${Array.from({ length: 49 }, (_, i) => `<i style="background:${(i * 7 + i % 3) % 3 ? '#2a2140' : '#fff'}"></i>`).join('')}</div><div><b>${nm}</b><br><small style="opacity:.75">🎟️ #A-0142</small></div></div>`; break;
      case 'wish':
        body = `<div class="box glist" style="margin:0"><div><span class="av">م</span>مبارك يا حلوين، ربي يسعدكم 🤍</div><div><span class="av">ر</span>الدعوة تجنن، الله يتمم فرحتكم</div><div><span class="av">ح</span>بالرفاه والبنين</div></div>`; break;
    }
    document.getElementById('featPanel').innerHTML = `<div class="ph"><span class="ph-ic">${U.ico(ic)}</span><div><small>${t('ft_selected')}</small><strong>${t('f_' + cur)}</strong></div></div>${body}
      <div class="note">${U.ico('bulb')}<span>${t('demo_' + cur + '_note')}</span></div>`;
  }

  // فيديو لوحة التحكم إذا موجود
  function videoSlots() {
    document.querySelectorAll('.media-slot[data-src]').forEach(el => {
      fetch(el.dataset.src, { method: 'HEAD' }).then(r => {
        if (r.ok) el.innerHTML = `<video src="${el.dataset.src}" autoplay muted loop playsinline></video>`;
      }).catch(() => {});
    });
  }

  U.mount();
  STORE.counts().then(c => { counts = c || {}; render(); }).catch(render);
  render(); videoSlots();
  document.addEventListener('curchange', render);
})();
