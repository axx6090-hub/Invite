/* أدوات مشتركة: الهيدر، الفوتر، العملة، اللغة */
(function () {
  const S = window.SITE, t = k => I18N.t(k);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const L = o => (o && (o[I18N.lang] || o.ar)) || '';

  function currency() {
    const c = SAFE_LS.getItem('cur') || S.defaultCurrency;
    return S.currencies.find(x => x.code === c) || S.currencies.find(x => x.code === 'USD');
  }
  function price(usd) {
    if (S.freeMode) return t('free');
    const c = currency();
    let v = usd * c.rate; v = Math.ceil(v / c.round) * c.round;
    const n = v.toLocaleString(I18N.lang === 'en' ? 'en-US' : 'ar-IQ-u-nu-latn', { maximumFractionDigits: c.round < 1 ? 1 : 0 });
    return c.prefix ? c.sym + n : n + ' ' + c.sym;
  }

  const ICONS = {"pen": "<path d=\"M12 20h9\"/><path d=\"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z\"/>", "eye": "<path d=\"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "card": "<rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M2 10h20M6 15h4\"/>", "share": "<circle cx=\"18\" cy=\"5\" r=\"3\"/><circle cx=\"6\" cy=\"12\" r=\"3\"/><circle cx=\"18\" cy=\"19\" r=\"3\"/><path d=\"m8.6 13.5 6.8 4M15.4 6.5l-6.8 4\"/>", "rsvp": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m8 12 3 3 5-6\"/>", "lock": "<rect x=\"4\" y=\"11\" width=\"16\" height=\"10\" rx=\"2\"/><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"/>", "music": "<path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/>", "camera": "<path d=\"M3 8a2 2 0 0 1 2-2h2l2-2h6l2 2h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z\"/><circle cx=\"12\" cy=\"13\" r=\"4\"/>", "type": "<path d=\"M4 7V4h16v3M9 20h6M12 4v16\"/>", "qr": "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><path d=\"M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3\"/>", "wish": "<path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z\"/><path d=\"M12 13s-3-1.8-3-3.6a1.6 1.6 0 0 1 3-.9 1.6 1.6 0 0 1 3 .9c0 1.8-3 3.6-3 3.6Z\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>", "pin": "<path d=\"M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z\"/><circle cx=\"12\" cy=\"10\" r=\"2.5\"/>", "calendar": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M16 2v4M8 2v4M3 10h18\"/>", "link": "<path d=\"M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7\"/><path d=\"M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7\"/>", "palette": "<circle cx=\"13.5\" cy=\"6.5\" r=\"1\"/><circle cx=\"17.5\" cy=\"10.5\" r=\"1\"/><circle cx=\"8.5\" cy=\"7.5\" r=\"1\"/><circle cx=\"6.5\" cy=\"12.5\" r=\"1\"/><path d=\"M12 2a10 10 0 0 0 0 20c1 0 1.7-.8 1.7-1.7 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.8-1.7 1.7-1.7H16a6 6 0 0 0 6-6c0-4.4-4.5-8.4-10-8.4Z\"/>", "sparkles": "<path d=\"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z\"/><path d=\"M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8Z\"/>", "bulb": "<path d=\"M9 18h6M10 22h4\"/><path d=\"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2Z\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20\"/>", "chev": "<path d=\"m6 9 6 6 6-6\"/>", "menu": "<path d=\"M4 6h16M4 12h16M4 18h16\"/>", "wa": "<path d=\"M3 21l1.6-4.8A9 9 0 1 1 8 19.6Z\"/><path d=\"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.3-1.3-2-1-1 .8a4 4 0 0 1-2.3-2.3l.8-1-1-2Z\"/>", "insta": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M17.5 6.5h.01\"/>", "check": "<path d=\"m5 12 5 5 9-10\"/>", "grid": "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/>", "arrow": "<path d=\"M19 12H5M11 6l-6 6 6 6\"/>"};
  function ico(n, c) { return ICONS[n] ? `<svg class="${c || 'ico'}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>` : ''; }
  function header(opts) {
    opts = opts || {};
    if (opts.gallery) {
      const other = Object.entries(I18N.langs).filter(([k]) => k !== I18N.lang).map(([k, v]) => `<button data-lang="${k}" class="hl">${v.langName}</button>`).join('<span class="hl-dot">·</span>');
      return `<header class="hdr hdr-g"><div class="wrap">
        <a class="logo" href="index.html"><small>${esc(S.brand.prefix)}</small><b>${esc(S.brand.name)}</b></a>
        <div class="hdr-tools"><nav class="hl-links">${other}</nav><a class="btn sm" href="order.html" data-i="tg_create"></a></div></div></header>`;
    }
    if (opts.bare) return `<header class="hdr-bare"><a class="logo" href="index.html"><small>${esc(S.brand.prefix)}</small><b>${esc(S.brand.name)}</b></a></header>`;
    const langs = Object.entries(I18N.langs).map(([k, v]) => `<button data-lang="${k}" class="${k === I18N.lang ? 'on' : ''}">${v.langName}</button>`).join('');
    const curs = S.currencies.map(c => `<option value="${c.code}" ${c.code === currency().code ? 'selected' : ''}>${esc(c[I18N.lang] || c.ar)}</option>`).join('');
    return `<header class="hdr"><div class="wrap">
      <a class="logo" href="index.html"><small>${esc(S.brand.prefix)}</small><b>${esc(S.brand.name)}</b></a>
      ${opts.minimal ? '' : `<nav class="hdr-nav"><a href="index.html#templates" data-i="nav_templates"></a><a href="index.html#how" data-i="nav_how"></a><a href="index.html#pricing" data-i="nav_pricing"></a><a href="index.html#faq" data-i="nav_faq"></a></nav>`}
      <div class="hdr-tools">
        ${opts.noCurrency ? '' : `<select class="sel" id="curSel" aria-label="${t('currency')}">${curs}</select>`}
        <div class="lang-menu"><button class="icon-btn" id="langBtn" aria-label="${t('language')}">${ico('globe')}<span>${I18N.langs[I18N.lang].short}</span>${ico('chev', 'ico sm')}</button><div class="lang-list" id="langList">${langs}</div></div>
        ${opts.minimal ? '' : `<button class="icon-btn menu-btn" id="menuBtn" aria-label="${t('menu')}">${ico('menu')}</button>`}
      </div></div></header>
      <div class="drawer" id="drawer"><nav>
        <a href="index.html#templates" data-i="nav_templates"></a><a href="index.html#how" data-i="nav_how"></a>
        <a href="index.html#reviews" data-i="nav_reviews"></a><a href="index.html#pricing" data-i="nav_pricing"></a>
        <a href="index.html#faq" data-i="nav_faq"></a><a href="order.html" class="btn" data-i="nav_order"></a>
      </nav></div>`;
  }
  function footer(opts) {
    const b = S.brand;
    if (opts && opts.miniFooter) return `<footer class="foot-mini"><div class="wrap">
      <p data-i="ft_paysafe"></p>
      <div class="paylogos"><span class="pl-visa">VISA</span><span class="pl-mc"><i></i><i></i>mastercard</span><span class="pl-ap"> Pay</span><span class="pl-gp"><b>G</b>oogle Pay</span></div>
      <nav><a href="legal.html#privacy" data-i="ft_privacy"></a><a href="legal.html#terms" data-i="ft_terms"></a><a href="legal.html#refund" data-i="ft_refund"></a></nav>
      ${b.email ? `<small dir="ltr">${esc(b.email)}</small>` : ''}
      ${b.company ? `<small>${esc(b.company)}</small>` : ''}
    </div></footer>`;
    return `<footer class="foot"><div class="wrap">
      <a class="logo" href="index.html"><small>${esc(b.prefix)}</small><b>${esc(b.name)}</b></a>
      <nav><a href="index.html#templates" data-i="nav_templates"></a><a href="index.html#pricing" data-i="nav_pricing"></a><a href="order.html" data-i="nav_order"></a>
        <a href="?lang=ar">عربي</a><a href="?lang=ku">کوردی</a><a href="?lang=en">English</a></nav>
      <div class="soc">
        ${b.whatsapp ? `<a href="https://wa.me/${esc(b.whatsapp)}" target="_blank" rel="noopener">${ico('wa')}<span data-i="ft_wa"></span></a>` : ''}
        ${b.instagram ? `<a href="https://instagram.com/${esc(b.instagram)}" target="_blank" rel="noopener" dir="ltr">${ico('insta')}@${esc(b.instagram)}</a>` : ''}
        ${b.appStoreUrl ? `<a href="${esc(b.appStoreUrl)}" target="_blank" rel="noopener">App Store</a>` : ''}
      </div>
      <p data-i="ft_paysafe"></p>
      <div class="paylogos" style="justify-content:flex-start"><span>VISA</span><span>Mastercard</span><span> Pay</span><span>G Pay</span></div>
      <nav><a href="legal.html#contact" data-i="nav_contact"></a><a href="legal.html#privacy" data-i="ft_privacy"></a><a href="legal.html#terms" data-i="ft_terms"></a><a href="legal.html#refund" data-i="ft_refund"></a></nav>
      ${b.email || b.domain ? `<small dir="ltr">${esc([b.email, b.domain].filter(Boolean).join(' · '))}</small>` : ''}
      ${b.company ? `<small>${esc(b.company)}</small>` : ''}
    </div></footer>`;
  }
  function wire() {
    const lb = document.getElementById('langBtn'), ll = document.getElementById('langList');
    if (lb) lb.onclick = e => { e.stopPropagation(); ll.classList.toggle('open'); };
    document.addEventListener('click', () => ll && ll.classList.remove('open'));
    document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { I18N.setLang(b.dataset.lang); const p = new URLSearchParams(location.search); p.set('lang', b.dataset.lang); location.search = p.toString(); });
    const cs = document.getElementById('curSel');
    if (cs) cs.onchange = () => { SAFE_LS.setItem('cur', cs.value); document.dispatchEvent(new CustomEvent('curchange')); };
    const mb = document.getElementById('menuBtn'), dr = document.getElementById('drawer');
    if (mb) mb.onclick = () => dr.classList.add('open');
    if (dr) dr.onclick = e => { if (e.target === dr || e.target.tagName === 'A') dr.classList.remove('open'); };
  }
  function mount(opts) {
    // دعم /ku و /en
    const m = location.pathname.match(/\/(ku|en)\/?$/); if (m && !new URLSearchParams(location.search).get('lang')) { SAFE_LS.setItem('lang', m[1]); }
    document.getElementById('hdr').innerHTML = header(opts);
    const f = document.getElementById('ftr'); if (f) f.innerHTML = footer(opts);
    I18N.apply(); wire();
  }
  function toast(msg) {
    let el = document.getElementById('toast');
    if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; document.body.appendChild(el); }
    el.textContent = msg; el.classList.add('show'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), 2200);
  }
  function origin() { return location.origin + location.pathname.replace(/[^/]*$/, ''); }
  function inviteUrl(id, extra) { return origin() + 'i.html?id=' + encodeURIComponent(id) + (extra || ''); }
  function editUrl(id, key) { return origin() + 'edit.html?id=' + encodeURIComponent(id) + '&key=' + encodeURIComponent(key); }
  function loadFonts(list) {
    const fam = [...new Set(list.filter(Boolean))].map(f => 'family=' + f.replace(/ /g, '+')).join('&');
    if (!fam) return;
    const href = 'https://fonts.googleapis.com/css2?' + fam + '&display=swap';
    if (document.querySelector(`link[href="${href}"]`)) return;
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; document.head.appendChild(l);
  }

  window.U = { ico, esc, L, price, currency, mount, toast, inviteUrl, editUrl, loadFonts, t };
})();
