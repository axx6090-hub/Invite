(function () {
  const S = SITE, T = TEMPLATES, t = I18N.t, esc = U.esc, L = U.L;
  const q = new URLSearchParams(location.search);
  const id = q.get('id'), key = q.get('key');
  const root = document.getElementById('root');
  let inv, tab = 'info', saveT;

  U.mount({ minimal: true, noCurrency: true });

  const F = (k, label, type, extra) => {
    const v = inv[k] == null ? '' : inv[k];
    if (type === 'textarea') return `<div class="field"><label>${t(label)}</label><textarea data-k="${k}" ${extra || ''}>${esc(v)}</textarea></div>`;
    return `<div class="field"><label>${t(label)}</label><input data-k="${k}" type="${type || 'text'}" value="${esc(v)}" ${extra || ''}></div>`;
  };
  const vip = () => ['vip', 'trial'].includes(inv.pkg);

  function panel() {
    switch (tab) {
      case 'info': return `
        ${F('title', 'f_title')}
        <div class="two">${F('n1', 'f_n1')}${F('n2', 'f_n2')}</div>
        <div class="two">${F('date', 'f_date', 'date')}${F('time', 'f_time', 'time')}</div>
        ${F('timeText', 'f_time_text')}
        ${F('verse', 'f_verse', 'textarea')}
        ${F('intro', 'f_intro', 'textarea')}
        <div class="two">${F('p1Label', 'f_p1l')}${F('p1', 'f_p1')}</div>
        <div class="two">${F('p2Label', 'f_p2l')}${F('p2', 'f_p2')}</div>
        <div class="two">${F('venue', 'f_venue')}${F('address', 'f_address')}</div>
        ${F('maps', 'f_maps', 'url', 'dir="ltr" placeholder="https://maps.google.com/..."')}
        ${F('notesTitle', 'f_notes_t')}
        ${F('notes', 'f_notes', 'textarea')}
        <div class="two">${F('contactName', 'f_contact_n')}${F('contactPhone', 'f_contact_p', 'tel', 'dir="ltr"')}</div>
        ${F('closing', 'f_closing')}
        <div class="two">${F('families', 'f_families')}${F('hashtag', 'f_hashtag')}</div>
        <div class="two">${F('music', 'f_music_url', 'url', 'dir="ltr" placeholder="https://youtu.be/..."')}${F('musicStart', 'f_music_start', 'number', 'min="0"')}</div>
        ${F('gallery', 'f_gallery', 'textarea', 'dir="ltr" placeholder="https://..."')}`;
      case 'design': {
        U.loadFonts(S.fonts);
        const sw = ['#ff4f81', '#b0405e', '#7a1428', '#9e1424', '#1f5a46', '#2f6f8f', '#7b6cf6', '#c9a04f', '#8b5a2b', '#2a2140'];
        const pw = ['#fffaf5', '#ffffff', '#fff7fa', '#f8f6ee', '#f4f8ff', '#fbf3e3', '#1d1630', '#0b1230'];
        return `
          <div class="field"><label>${t('f_template')}</label><div class="picker">${T.list.map(x =>
            `<button type="button" data-tpl="${x.id}" aria-pressed="${x.id === inv.template}"><div class="mini cover">${T.sceneHTML(x, {})}</div><span>${esc(L(x.name))}</span></button>`).join('')}</div></div>
          <div class="field"><label>${t('f_font_names')}</label><div class="font-grid">${S.fonts.map(f =>
            `<button type="button" data-fn="${f}" aria-pressed="${(inv.fontNames || T.byId(inv.template).font) === f}" style="font-family:'${f}'">${esc(inv.n1 || 'أيمن')}<small>${f}</small></button>`).join('')}</div></div>
          <div class="field"><label>${t('f_font_body')}</label><select data-k="fontBody" class="inp">${['Amiri', ...S.fonts].filter((v, i, a) => a.indexOf(v) === i).map(f => `<option ${f === (inv.fontBody || 'Amiri') ? 'selected' : ''}>${f}</option>`).join('')}</select></div>
          <div class="field"><label>${t('f_accent')}</label><div class="swatches">${sw.map(c => `<button type="button" data-col="accent" data-v="${c}" style="background:${c}"></button>`).join('')}<input type="color" data-k="accent" value="${inv.accent || '#b0405e'}"></div></div>
          <div class="field"><label>${t('f_paper')}</label><div class="swatches">${pw.map(c => `<button type="button" data-col="paper" data-v="${c}" style="background:${c}"></button>`).join('')}<input type="color" data-k="paper" value="${inv.paper || '#fffaf5'}"></div></div>
          <div class="field"><label>${t('f_ink')}</label><input type="color" data-k="ink" value="${inv.ink || '#3b2417'}"></div>
          <div class="field"><label>${t('f_lang2')}</label><select data-k="lang" class="inp">${Object.entries(I18N.langs).map(([k, v]) => `<option value="${k}" ${k === (inv.lang || 'ar') ? 'selected' : ''}>${v.langName}</option>`).join('')}</select></div>`;
      }
      case 'program': return `
        <div id="prog">${(inv.program || []).map((p, i) => `<div class="prog-row"><input class="inp" type="time" data-pi="${i}" data-pk="time" value="${esc(p.time)}"><input class="inp" data-pi="${i}" data-pk="label" value="${esc(p.label)}" placeholder="${t('f_item_label')}"><button type="button" class="btn ghost sm" data-del="${i}">${t('f_del')}</button></div>`).join('')}</div>
        <button type="button" class="btn ghost" id="addProg">${t('f_add_item')}</button>`;
      case 'guests': {
        const r = inv.rsvps || [];
        const yes = r.filter(x => x.status === 'yes'), no = r.filter(x => x.status === 'no'), mb = r.filter(x => x.status === 'maybe');
        const people = yes.reduce((a, x) => a + 1 + (+x.companions || 0), 0);
        return `
          <div class="gstats"><div><b>${people}</b><small>${t('g_people')}</small></div><div><b class="st-yes">${yes.length}</b><small>${t('g_yes')}</small></div><div><b class="st-maybe">${mb.length}</b><small>${t('g_maybe')}</small></div><div><b class="st-no">${no.length}</b><small>${t('g_no')}</small></div></div>
          <h3 style="font-size:22px">${t('g_list')}</h3>
          ${r.length ? `<div class="gtable-wrap"><table class="gtable"><tr><th>#</th><th>${t('g_c_name')}</th><th>${t('g_c_st')}</th><th>${t('g_c_comp')}</th></tr>${r.map((x, i) =>
            `<tr><td>${i + 1}</td><td>${esc(x.name)}${x.guest && x.guest !== x.name ? ` <small>(${esc(x.guest)})</small>` : ''}</td><td class="st-${x.status}">${t(x.status)}</td><td>${+x.companions || 0}</td></tr>`).join('')}</table></div>` : `<p class="note">${t('g_empty')}</p>`}
          ${vip() ? `<h3 style="font-size:22px;margin-top:10px">${t('g_links')}</h3><p class="note" style="text-align:start">${t('g_links_p')}</p>
          <div class="field"><textarea id="guestNames" placeholder="أحمد وعائلته&#10;سارة علي">${esc(inv.guestList || '')}</textarea></div>
          <button type="button" class="btn ghost" id="mkLinks">${t('g_make')}</button><div class="qr-list" id="qrList"></div>` : ''}`;
      }
      case 'wishes': return (inv.wishes || []).length ? `<div class="wishes" style="display:grid;gap:10px">${inv.wishes.map(w =>
        `<div class="linkbox" style="${w.hidden ? 'opacity:.5' : ''}"><span style="flex:1"><b>${esc(w.name)}</b> — ${esc(w.text)}</span><button class="btn ghost sm" data-w="${w.id}" data-h="${w.hidden ? 0 : 1}">${t(w.hidden ? 'w_show' : 'w_hide')}</button></div>`).join('')}</div>` : `<p class="note">${t('w_empty')}</p>`;
      case 'share': {
        const url = U.inviteUrl(id);
        const msg = shareMsg(url);
        return `
          <div class="linkbox"><code>${esc(url)}</code><button class="btn sm" data-copy="${esc(url)}">${t('e_copy')}</button></div>
          <a class="btn" style="background:#25d366;box-shadow:none" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(msg)}">💬 ${t('e_share_wa')}</a>
          <div class="field"><label>${t('s_card')}</label><textarea id="msg" style="min-height:140px">${esc(msg)}</textarea></div>
          <button class="btn ghost" data-copy-el="msg">${t('s_copy_msg')}</button>
          <div class="field"><label>QR</label><div id="mainQr" style="background:#fff;border-radius:16px;padding:12px;width:max-content"></div></div>`;
      }
    }
  }

  function shareMsg(url) {
    const nm = inv.n2 ? `${inv.n1} & ${inv.n2}` : inv.n1;
    if ((inv.lang || I18N.lang) === 'en') return `${inv.title} · ${nm}\nWith love and joy 🤍 we'd be delighted to have you celebrate with us. All the details are in the link — please confirm your attendance ✨\n${url}`;
    if ((inv.lang || I18N.lang) === 'ku') return `${inv.title} · ${nm}\nبە خۆشەویستییەوە 🤍 بانگهێشتتان دەکەین. هەموو وردەکارییەکان لە لینکەکەدان، تکایە ئامادەبوونتان دڵنیا بکەنەوە ✨\n${url}`;
    return `${inv.title} ${nm}\nبكل حب وفرح 🤍 يسعدنا تدعوكم تشاركونا أحلى لحظاتنا. كل التفاصيل داخل الرابط، ونرجو تأكيد الحضور ✨\n${url}`;
  }

  function render() {
    const tabs = ['info', 'design', 'program', 'guests', 'wishes', 'share'];
    root.innerHTML = `
      <div class="edit-layout">
        <div>
          <h1 id="eTitle" style="font-size:34px;margin-top:10px">${t('e_title')} — ${esc(inv.n1)}${inv.n2 ? ' & ' + esc(inv.n2) : ''}</h1>
          <p class="note" style="text-align:start;margin-bottom:12px">🔐 ${t('e_secret')}</p>
          ${!inv.paid ? `<div class="banner" style="margin-bottom:12px"><span>⏳ ${t('e_unpaid')}</span><a class="btn sm" href="pay.html?id=${id}&key=${key}&pkg=${inv.pkg === 'trial' ? 'full' : inv.pkg}">${t('e_activate')}</a></div>` : ''}
          <div class="linkbox" style="margin-bottom:12px"><code>${esc(U.inviteUrl(id))}</code><a class="btn sm ghost" target="_blank" href="${esc(U.inviteUrl(id))}">${t('e_view')}</a><button class="btn sm" data-copy="${esc(U.inviteUrl(id))}">${t('e_copy')}</button></div>
          <div class="etabs" role="tablist">${tabs.map(x => `<button role="tab" aria-selected="${x === tab}" data-tab="${x}">${t('e_tab_' + x)}</button>`).join('')}</div>
          <form class="form-card epanel on" id="form" onsubmit="return false">${panel()}</form>
          ${['info', 'design', 'program'].includes(tab) ? `<p style="margin-top:14px"><button class="btn" id="saveBtn">${t('e_save')}</button></p>` : ''}
        </div>
        <div class="preview-col"><p class="center" style="margin:6px 0"><b>${t('e_preview')}</b></p>
          <iframe class="prev-frame" id="prev" title="preview" src="i.html?id=${encodeURIComponent(id)}&preview=1&lang=${inv.lang || I18N.lang}"></iframe></div>
      </div>`;
    wire();
  }

  function wire() {
    root.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; render(); });
    root.querySelectorAll('[data-k]').forEach(el => el.oninput = el.onchange = () => { inv[el.dataset.k] = el.type === 'number' ? +el.value : el.value; queueSave(); });
    root.querySelectorAll('[data-tpl]').forEach(b => b.onclick = () => { inv.template = b.dataset.tpl; save(true); });
    root.querySelectorAll('[data-fn]').forEach(b => b.onclick = () => { inv.fontNames = b.dataset.fn; save(true); });
    root.querySelectorAll('[data-col]').forEach(b => b.onclick = () => { inv[b.dataset.col] = b.dataset.v; save(true); });
    root.querySelectorAll('[data-pi]').forEach(el => el.oninput = () => { inv.program[+el.dataset.pi][el.dataset.pk] = el.value; queueSave(); });
    root.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { inv.program.splice(+b.dataset.del, 1); save(true); });
    const ap = document.getElementById('addProg'); if (ap) ap.onclick = () => { (inv.program = inv.program || []).push({ time: '20:00', label: '' }); render(); };
    const sb = document.getElementById('saveBtn'); if (sb) sb.onclick = () => save();
    root.querySelectorAll('[data-copy]').forEach(b => b.onclick = () => copy(b.dataset.copy));
    root.querySelectorAll('[data-copy-el]').forEach(b => b.onclick = () => copy(document.getElementById(b.dataset.copyEl).value));
    root.querySelectorAll('[data-w]').forEach(b => b.onclick = async () => { await STORE.setWish(id, key, b.dataset.w, b.dataset.h === '1'); await reload(); });
    const mk = document.getElementById('mkLinks');
    if (mk) { mk.onclick = () => { inv.guestList = document.getElementById('guestNames').value; queueSave(); links(); }; if (inv.guestList) links(); }
    const mq = document.getElementById('mainQr'); if (mq) mq.innerHTML = qr(U.inviteUrl(id), 5);
  }

  function links() {
    const names = (inv.guestList || '').split('\n').map(s => s.trim()).filter(Boolean).slice(0, 500);
    document.getElementById('qrList').innerHTML = names.map(n => {
      const u = U.inviteUrl(id, '&g=' + encodeURIComponent(n));
      return `<div class="qr-item">${qr(u, 3)}<b>${esc(n)}</b><br><button class="btn sm ghost" data-copy="${esc(u)}">${t('e_copy')}</button>
        <a class="btn sm" style="background:#25d366;box-shadow:none;margin-top:6px" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(shareMsg(u))}">💬</a></div>`;
    }).join('');
    document.querySelectorAll('#qrList [data-copy]').forEach(b => b.onclick = () => copy(b.dataset.copy));
  }
  function qr(text, cell) {
    if (!window.qrcode) return '';
    const g = qrcode(0, 'M'); g.addData(text); g.make(); return g.createImgTag(cell, 8);
  }
  function copy(s) { navigator.clipboard.writeText(s).then(() => U.toast(t('e_copied'))).catch(() => prompt('', s)); }

  function queueSave() { clearTimeout(saveT); saveT = setTimeout(() => save(false), 900); }
  async function save(rerender) {
    clearTimeout(saveT);
    try {
      const { rsvps, wishes, photos, ...data } = inv;
      await STORE.update(id, key, data);
      U.toast(t('e_saved'));
      const h = document.getElementById('eTitle'); if (h) h.textContent = t('e_title') + ' — ' + (inv.n1 || '') + (inv.n2 ? ' & ' + inv.n2 : '');
      const f = document.getElementById('prev'); if (f) f.src = f.src;
      if (rerender) render();
    } catch (e) { U.toast('⚠️ ' + e.message); }
  }
  async function reload() { inv = await STORE.getOwner(id, key); render(); }

  (async () => {
    try { inv = await STORE.getOwner(id, key); }
    catch (e) { root.innerHTML = `<div class="msg" style="text-align:center;padding:80px 0">🔒 ${t('e_bad_key')}</div>`; return; }
    if (q.get('tab')) tab = q.get('tab');
    render();
    // تحديث كشف الحضور كل ٢٠ ثانية
    setInterval(async () => { if (tab === 'guests') { inv = await STORE.getOwner(id, key); render(); } }, 20000);
  })();
})();
