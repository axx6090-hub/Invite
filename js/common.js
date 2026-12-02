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
    const c = currency();
    let v = usd * c.rate; v = Math.ceil(v / c.round) * c.round;
    const n = v.toLocaleString(I18N.lang === 'en' ? 'en-US' : 'ar-IQ-u-nu-latn', { maximumFractionDigits: c.round < 1 ? 1 : 0 });
    return c.prefix ? c.sym + n : n + ' ' + c.sym;
  }

  function header(opts) {
    opts = opts || {};
    if (opts.bare) return `<header class="hdr-bare"><a class="logo" href="index.html"><small>${esc(S.brand.prefix)}</small><b>${esc(S.brand.name)}</b></a></header>`;
    const langs = Object.entries(I18N.langs).map(([k, v]) => `<button data-lang="${k}" class="${k === I18N.lang ? 'on' : ''}">${v.langName}</button>`).join('');
    const curs = S.currencies.map(c => `<option value="${c.code}" ${c.code === currency().code ? 'selected' : ''}>${esc(c[I18N.lang] || c.ar)}</option>`).join('');
    return `<header class="hdr"><div class="wrap">
      <a class="logo" href="index.html"><small>${esc(S.brand.prefix)}</small><b>${esc(S.brand.name)}</b></a>
      ${opts.minimal ? '' : `<nav class="hdr-nav"><a href="index.html#templates" data-i="nav_templates"></a><a href="index.html#how" data-i="nav_how"></a><a href="index.html#pricing" data-i="nav_pricing"></a><a href="index.html#faq" data-i="nav_faq"></a></nav>`}
      <div class="hdr-tools">
        ${opts.noCurrency ? '' : `<select class="sel" id="curSel" aria-label="${t('currency')}">${curs}</select>`}
        <div class="lang-menu"><button class="icon-btn" id="langBtn" aria-label="${t('language')}">🌐 <span>${I18N.langs[I18N.lang].short}</span> ▾</button><div class="lang-list" id="langList">${langs}</div></div>
        ${opts.minimal ? '' : `<button class="icon-btn menu-btn" id="menuBtn" aria-label="${t('menu')}">☰</button>`}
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
      <small dir="ltr">${esc(b.email)}</small>
      ${b.company ? `<small>${esc(b.company)}</small>` : ''}
    </div></footer>`;
    return `<footer class="foot"><div class="wrap">
      <a class="logo" href="index.html"><small>${esc(b.prefix)}</small><b>${esc(b.name)}</b></a>
      <nav><a href="index.html#templates" data-i="nav_templates"></a><a href="index.html#pricing" data-i="nav_pricing"></a><a href="order.html" data-i="nav_order"></a>
        <a href="?lang=ar">عربي</a><a href="?lang=ku">کوردی</a><a href="?lang=en">English</a></nav>
      <div class="soc">
        ${b.whatsapp ? `<a href="https://wa.me/${esc(b.whatsapp)}" target="_blank" rel="noopener">💬 <span data-i="ft_wa"></span></a>` : ''}
        ${b.instagram ? `<a href="https://instagram.com/${esc(b.instagram)}" target="_blank" rel="noopener" dir="ltr">📷 @${esc(b.instagram)}</a>` : ''}
        ${b.appStoreUrl ? `<a href="${esc(b.appStoreUrl)}" target="_blank" rel="noopener">App Store</a>` : ''}
      </div>
      <p data-i="ft_paysafe"></p>
      <div class="paylogos" style="justify-content:flex-start"><span>VISA</span><span>Mastercard</span><span> Pay</span><span>G Pay</span></div>
      <nav><a href="legal.html#contact" data-i="nav_contact"></a><a href="legal.html#privacy" data-i="ft_privacy"></a><a href="legal.html#terms" data-i="ft_terms"></a><a href="legal.html#refund" data-i="ft_refund"></a></nav>
      <small dir="ltr">${esc(b.email)} · ${esc(b.domain)}</small>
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

  window.U = { esc, L, price, currency, mount, toast, inviteUrl, editUrl, loadFonts, t };
})();
