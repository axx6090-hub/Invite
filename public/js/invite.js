(function () {
  const S = SITE, T = TEMPLATES, esc = U.esc, L = U.L;
  const q = new URLSearchParams(location.search);
  const app = document.getElementById('app');
  const pathId = (location.pathname.match(/\/(?:i|d)\/([\w-]+)/) || [])[1];
  const id = q.get('id') || pathId;
  const demoId = q.get('demo');
  const guest = q.get('g') || '';
  const preview = q.get('preview') === '1'; // من لوحة التحكم
  let inv, tp, t;

  const DEMO = tid => {
    const tpx = T.byId(tid);
    const d = new Date(Date.now() + 23 * 864e5);
    const wed = !['birthday', 'party', 'baby', 'grad'].includes(tpx.occ);
    return {
      id: 'demo', template: tid, occasion: tpx.occ, pkg: 'vip', paid: true, lang: I18N.lang,
      title: { wedding: 'فرحة العمر', henna: 'حنّة العروس', katb: 'ملچتنا', engagement: 'خطوبتنا', birthday: 'كبرنا سنة 🎂', baby: 'وصل الغالي', grad: 'تخرّجنا 🎓', party: 'سهرة حلوة' }[tpx.occ] || 'دعوة',
      n1: tpx.occ === 'birthday' ? 'لانا' : tpx.occ === 'baby' ? 'يوسف' : tpx.occ === 'grad' ? 'حيدر' : 'علي', n2: wed ? 'نور' : '',
      date: d.toISOString().slice(0, 10), time: '19:00', timeText: 'نبدي سبعة المسا',
      verse: wed ? 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً' : '',
      intro: 'من زمان ننتظر هاليوم، وما نريده يعدّي بدونكم. تعالوا نفرح سوا ونسوّي ذكرى نحچي بيها سنين.',
      tagline: 'لمّتنا تحلى بيكم… تعالوا شاركونا',
      p1Label: wed ? 'أهل العريس' : '', p1: wed ? 'الحاج حسن جاسم وحرمه' : '',
      p2Label: wed ? 'أهل العروس' : '', p2: wed ? 'الأستاذ كاظم علي وحرمه' : '',
      venue: 'قاعة الياقوت', address: 'بغداد — الكرادة', maps: 'https://www.google.com/maps/search/?api=1&query=Baghdad',
      notesTitle: 'انتبهوا', notes: 'نتمنّى توصلون قبل الزفّة بشوية\nالموقف من الباب الخلفي للقاعة',
      contactName: 'أبو علي', contactPhone: '9647700000000', closing: 'وجودكم ويانا هو الهدية', families: 'بيت جاسم & بيت علي', hashtag: wed ? '#علي_ونور' : '',
      program: [{ time: '19:00', label: 'وصول الأحباب' }, { time: '19:30', label: 'دخلة العرسان' }, { time: '21:00', label: 'العشا' }, { time: '22:00', label: 'رقص وفرح' }],
      music: 'synth', gallery: '', photos: [],
      wishes: [{ id: 'a', name: 'أم علي', text: 'مبارك يا حلوين 🤍 ربي يسعدكم' }, { id: 'b', name: 'رغد', text: 'الدعوة تجنن، الله يتمم فرحتكم' }, { id: 'c', name: 'حسين', text: 'بالرفاه والبنين' }]
    };
  };

  async function load() {
    if (demoId) inv = DEMO(demoId);
    else if (id) inv = await STORE.get(id);
    if (!inv) { app.innerHTML = `<div class="msg">💌<br>${I18N.t('i_not_found')}</div>`; document.documentElement.classList.remove('locked'); return; }
    // لغة الدعوة: لغة صاحبها إلا إذا الضيف اختار ?lang
    if (!q.get('lang') && inv.lang && inv.lang !== I18N.lang) { I18N.setLang(inv.lang); }
    t = I18N.t;
    tp = T.byId(inv.template);
    render();
  }

  const has = feat => {
    if (S.freeMode) return true;
    const p = inv.pkg || 'trial';
    if (p === 'trial' || p === 'vip') return true;
    if (p === 'full') return !['private', 'qr'].includes(feat);
    return !['music', 'rsvp', 'wishes', 'gallery', 'private', 'qr'].includes(feat); // basic
  };

  function nameLine() { return inv.n2 ? `${inv.n1} & ${inv.n2}` : inv.n1; }

  function fmtTime(v) {
    const m = /^(\d{1,2}):(\d{2})$/.exec(String(v || '').trim()); if (!m) return v || '';
    const h = +m[1], h12 = h % 12 || 12, pm = h >= 12;
    if (I18N.lang === 'en') return `${h12}:${m[2]} ${pm ? 'PM' : 'AM'}`;
    const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
    return `${ar(h12)}:${ar(m[2])} ${I18N.lang === 'ku' ? (pm ? 'ئێوارە' : 'بەیانی') : (pm ? 'مساءً' : 'صباحاً')}`;
  }
  function fmtDate() {
    if (!inv.date) return '';
    const d = new Date(inv.date + 'T' + (inv.time || '19:00'));
    const loc = I18N.lang === 'en' ? 'en-GB' : I18N.lang === 'ku' ? 'ckb-IQ' : 'ar-IQ';
    try { return d.toLocaleDateString(loc, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return inv.date; }
  }

  function render() {
    const p = tp.pal;
    const root = document.documentElement.style;
    root.setProperty('--paper', inv.paper || p.paper);
    root.setProperty('--text', inv.ink || p.text);
    const light = h => { const n = parseInt(String(h).slice(1), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 > 185; };
    root.setProperty('--accent', inv.accent || (light(p.accent) ? p.text : p.accent));
    root.setProperty('--gold', p.gold);
    root.setProperty('--names', `'${inv.fontNames || tp.font}'`);
    root.setProperty('--bodyf', `'${inv.fontBody || 'Amiri'}'`);
    U.loadFonts([inv.fontNames || tp.font, inv.fontBody || 'Amiri']);
    document.title = (inv.title ? inv.title + ' ' : '') + nameLine();

    const hint = tp.scene === 'door' && !tp.cover ? t('i_knock') : t('i_tap');
    const dateTxt = fmtDate();
    const notes = (inv.notes || '').split('\n').map(s => s.trim()).filter(Boolean);
    const gal = (inv.gallery || '').split('\n').map(s => s.trim()).filter(s => /^https?:\/\//.test(s));
    const photos = inv.photos || [];
    const wishes = inv.wishes || [];
    const prog = (inv.program || []).filter(x => x.label);

    app.innerHTML = `
      <div class="opening" id="opening" role="button" aria-label="${t('i_tap')}">
        ${T.sceneHTML(tp, { names: esc(nameLine()), hint: esc(inv.title || ''), mono: esc((inv.n1 || '✦')[0] + (inv.n2 ? ' ' + inv.n2[0] : '')) })}
        ${tp.scene === 'door' && !tp.cover ? '<div class="knocks"><i></i><i></i><i></i></div>' : ''}<div class="tap-hint${tp.scene === 'door' && !tp.cover ? ' up' : ''}">${hint}</div>
      </div>
      ${guest && has('private') ? `<div class="private">${t('i_private')}<b>${esc(guest)}</b></div>` : ''}
      ${!inv.paid && !demoId && !S.freeMode ? `<div class="private" style="background:#2a2140">${t('i_unpaid')}</div>` : ''}
      <main>
        <section class="ihero">
          <div class="ihero-bg" aria-hidden="true">${T.sceneHTML(tp, { open: true })}</div>
          <div class="flowers" aria-hidden="true">${Array.from({ length: 14 }, (_, i) => `<i style="left:${(i * 29) % 96}%;animation-delay:${(i * .7).toFixed(1)}s;animation-duration:${7 + (i % 5)}s;font-size:${12 + (i % 4) * 4}px">${'❀✿❁✽'[i % 4]}</i>`).join('')}</div>
          <p class="ttl">${esc(inv.title)}</p><div class="orn">✿</div>
          <h1 class="names">${esc(inv.n1)}${inv.n2 ? `<span class="amp">&</span>${esc(inv.n2)}` : ''}</h1>
          <p class="date">${esc(dateTxt)}</p><p style="margin:0">${esc(inv.timeText || '')}</p>
          ${inv.tagline ? `<p class="tagline">${esc(inv.tagline)}</p>` : ''}
          <div class="scroll-hint">✦ ${t('i_scroll')} ✦<br>↓</div>
        </section>

        ${inv.verse ? `<section class="blk verse reveal">${I18N.lang !== 'en' ? '<p class="bism">بسم الله الرحمن الرحيم</p>' : ''}<div class="orn">✿</div><p>${esc(inv.verse)}</p></section>` : ''}

        <section class="card reveal">
          <h2>${esc(inv.title || '')}</h2>
          <p>${esc(inv.intro || '')}</p>
          ${inv.p1 || inv.p2 ? `<div class="parents"><div><small>${esc(inv.p1Label)}</small>${esc(inv.p1)}</div><div class="h">❤</div><div><small>${esc(inv.p2Label)}</small>${esc(inv.p2)}</div></div>` : ''}
        </section>

        ${inv.date ? `<section class="blk reveal"><h2>${t('i_countdown')}</h2><div class="cd" id="cd"></div></section>` : ''}

        ${prog.length ? `<section class="card reveal"><h2>✦ ${t('i_program')} ✦</h2><div class="timeline">${prog.map(x => `<div><b>${esc(fmtTime(x.time))}</b>${esc(x.label)}</div>`).join('')}</div></section>` : ''}

        ${inv.venue ? `<section class="card reveal"><h2>${t('i_venue')}</h2><p style="font-size:22px;margin:0">${esc(inv.venue)}</p><p style="margin:0 0 14px;opacity:.8">${esc(inv.address || '')}</p>
          ${inv.maps ? `<a class="ibtn" href="${esc(inv.maps)}" target="_blank" rel="noopener">📍 ${t('i_map')}</a>` : ''}</section>` : ''}

        ${notes.length || inv.notesTitle ? `<section class="card reveal"><h2>${t('i_notes')}</h2>${inv.notesTitle ? `<div class="alert">🔔 ${esc(inv.notesTitle)}</div>` : ''}<ul class="notes">${notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul></section>` : ''}

        ${inv.contactPhone ? `<section class="blk reveal"><small>${t('i_contact')}</small><br><a class="ibtn alt" href="https://wa.me/${esc(inv.contactPhone.replace(/\D/g, ''))}" target="_blank" rel="noopener">☎ ${esc(inv.contactName || inv.contactPhone)}</a></section>` : ''}

        <section class="blk reveal"><div class="orn">✿</div><p style="font-size:22px;margin:0">${esc(inv.closing || '')}</p><p style="margin:6px 0 0">${esc(inv.families || '')}</p><p style="margin:0;color:var(--accent)">${esc(inv.hashtag || '')}</p></section>

        ${inv.date ? stdHTML() : ''}

        ${has('gallery') && (gal.length || photos.length) ? `<section class="card reveal"><h2>${t('i_gallery')}</h2><div class="gal">${gal.concat(photos.map(x => x.src)).map(s => `<img src="${esc(s)}" loading="lazy" alt="">`).join('')}</div></section>` : ''}

        ${has('rsvp') ? rsvpHTML() : ''}

        ${has('wishes') && wishes.length ? `<section class="card reveal"><h2>${t('i_wishes')} 💌</h2><div class="wishes">${wishes.slice(-30).reverse().map(w => `<div><span class="av">${esc((w.name || '?')[0])}</span><span><b>${esc(w.name)}</b>${esc(w.text)}</span></div>`).join('')}</div></section>` : ''}

        ${has('gallery') && !demoId ? `<section class="blk reveal"><label class="ibtn alt">📸 ${t('i_upload')}<input type="file" accept="image/*" id="upl" hidden></label></section>` : ''}
      </main>
      <footer class="ifoot">${t('i_made')} <a href="index.html"><b>${esc(S.brand.name)}</b></a><br>
        <a class="ibtn" href="order.html?tpl=${tp.id}">${t('i_make')}</a><br>${t('i_kinds')}</footer>
      ${has('music') && inv.music ? `<button class="music-btn off${demoId ? ' up' : ''}" id="musicBtn" aria-label="${t('i_music')}">🎵</button><div id="player" style="position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;bottom:0"></div>` : ''}
      ${demoId ? `<div class="demo-bar" id="demoBar"><div>${t('i_demo_bar')} «${esc(L(tp.name))}»؟<small>${t('i_demo_sub')} · ${t('i_demo_only')}</small></div>
        <a href="order.html?tpl=${tp.id}&occ=${tp.occ}">${t('i_order_it')}</a>${S.brand.whatsapp ? `<a class="wa" href="https://wa.me/${S.brand.whatsapp}?text=${encodeURIComponent('هلا، حبّيت تصميم «' + L(tp.name) + '» وأريد أسوّي دعوة بيه')}" target="_blank" rel="noopener">💬</a>` : ''}
        <button onclick="this.parentNode.remove()" aria-label="×">×</button></div>` : ''}
    `;
    wire();
  }

  function stdHTML() {
    const d = new Date(inv.date + 'T' + (inv.time || '19:00'));
    const loc = I18N.lang === 'en' ? 'en-GB' : 'ar-IQ';
    const month = d.toLocaleDateString(loc, { month: 'long', year: 'numeric' });
    const wd = d.toLocaleDateString(loc, { weekday: 'long' });
    return `<section class="std reveal"><p style="margin:0 0 8px">${t('i_save')} 🗓️</p><div>${esc(month)}</div><div style="font-size:18px">${esc(wd)}</div>
      <div class="big">${d.getDate()}</div><div>${esc(inv.timeText || '')}</div>
      <p style="font-size:14px;margin:14px 0 0">📲 ${t('i_add_cal')}</p>
      <div class="acts"><a class="ibtn" href="${gcal()}" target="_blank" rel="noopener">${t('i_gcal')}</a><a class="ibtn" href="#" id="ics">${t('i_ical')}</a></div></section>`;
  }
  const pad = n => String(n).padStart(2, '0');
  function stamp(d) { return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + 'T' + pad(d.getHours()) + pad(d.getMinutes()) + '00'; }
  function range() { const s = new Date(inv.date + 'T' + (inv.time || '19:00')); const e = new Date(s.getTime() + 4 * 36e5); return [s, e]; }
  function gcal() {
    const [s, e] = range();
    const p = new URLSearchParams({ action: 'TEMPLATE', text: (inv.title || '') + ' ' + nameLine(), dates: stamp(s) + '/' + stamp(e), location: [inv.venue, inv.address].filter(Boolean).join(' — '), details: location.href.split('#')[0] });
    return 'https://calendar.google.com/calendar/render?' + p.toString();
  }
  function ics() {
    const [s, e] = range();
    const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//aymt//invite//AR', 'BEGIN:VEVENT', 'UID:' + (inv.id || 'x') + '@' + (S.brand.domain || location.host),
      'DTSTAMP:' + stamp(new Date()), 'DTSTART:' + stamp(s), 'DTEND:' + stamp(e), 'SUMMARY:' + (inv.title || '') + ' ' + nameLine(),
      'LOCATION:' + [inv.venue, inv.address].filter(Boolean).join(' - '), 'DESCRIPTION:' + location.href.split('#')[0], 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar' })); a.download = 'invite.ics'; a.click();
  }

  function rsvpHTML() {
    const done = SAFE_LS.getItem('rsvp_' + inv.id + '_' + guest);
    return `<section class="card reveal" id="rsvpBox"><h2>${t('i_rsvp')}</h2><p style="margin-top:0">${t('i_rsvp_p')}</p>
      ${done ? `<p>✅ ${t('i_thanks')}</p>` : `<form class="rsvp" id="rsvpForm">
        <label>${t('i_your_name')}<input name="name" required value="${esc(guest)}" autocomplete="name"></label>
        <span>${t('i_attend')}</span>
        <div class="seg3"><button type="button" data-s="yes" aria-pressed="true">${t('yes')}</button><button type="button" data-s="no" aria-pressed="false">${t('no')}</button><button type="button" data-s="maybe" aria-pressed="false">${t('maybe')}</button></div>
        <span>${t('i_comp')}</span>
        <div class="stepper"><button type="button" data-c="-1">−</button><b id="comp">0</b><button type="button" data-c="1">+</button></div>
        <label>${t('i_wish')}<textarea name="message" placeholder="${t('i_wish_ph')}"></textarea></label>
        <button class="ibtn" type="submit" style="justify-content:center">${t('i_send')}</button></form>`}</section>`;
  }

  function wire() {
    // الافتتاحية
    const op = document.getElementById('opening');
    const sc = op.querySelector('.scene');
    let knocks = 0, opened = false;
    const finish = () => {
      if (opened) return; opened = true;
      sc.classList.add('open');
      startMusic();
      setTimeout(() => { op.classList.add('gone'); document.documentElement.classList.remove('locked'); }, 1900);
    };
    if (preview) { op.remove(); document.documentElement.classList.remove('locked'); }
    else op.onclick = () => {
      if (tp.scene === 'door' && !tp.cover) {
        knocks++; sc.classList.remove('knock'); void sc.offsetWidth; sc.classList.add('knock');
        op.querySelectorAll('.knocks i').forEach((i, n) => i.classList.toggle('on', n < knocks));
        if (knocks >= 3) setTimeout(finish, 300);
      } else finish();
    };

    // ظهور الأقسام عند التمرير
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));

    // العدّاد
    const cd = document.getElementById('cd');
    if (cd) {
      const target = new Date(inv.date + 'T' + (inv.time || '19:00')).getTime();
      const tick = () => {
        const ms = target - Date.now();
        if (ms <= 0) { cd.innerHTML = `<p>${t('i_today')}</p>`; return; }
        const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
        cd.innerHTML = [[d, 'i_days'], [h, 'i_hours'], [m, 'i_mins'], [s, 'i_secs']].map(([v, k]) => `<div><b>${v}</b><small>${t(k)}</small></div>`).join('');
      };
      tick(); setInterval(tick, 1000);
    }

    const icsBtn = document.getElementById('ics'); if (icsBtn) icsBtn.onclick = e => { e.preventDefault(); ics(); };

    // ردود الضيوف
    const f = document.getElementById('rsvpForm');
    if (f) {
      let status = 'yes', comp = 0;
      f.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { status = b.dataset.s; f.querySelectorAll('[data-s]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
      f.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { comp = Math.max(0, Math.min(20, comp + +b.dataset.c)); document.getElementById('comp').textContent = comp; });
      f.onsubmit = async e => {
        e.preventDefault();
        const fd = new FormData(f);
        if (demoId) { document.getElementById('rsvpBox').innerHTML = `<h2>${t('i_rsvp')}</h2><p>✅ ${t('i_thanks')}</p>`; return; }
        try {
          await STORE.rsvp(inv.id, { name: fd.get('name').trim(), status, companions: comp, message: fd.get('message').trim(), guest });
          SAFE_LS.setItem('rsvp_' + inv.id + '_' + guest, '1');
          document.getElementById('rsvpBox').innerHTML = `<h2>${t('i_rsvp')}</h2><p>✅ ${t('i_thanks')}</p>`;
        } catch (err) {
          U.toast(err.message === 'already' ? t('i_already') : '⚠️ ' + err.message);
        }
      };
    }

    // رفع صورة من الضيف
    const up = document.getElementById('upl');
    if (up) up.onchange = async () => {
      const file = up.files[0]; if (!file) return;
      const src = await shrink(file, 1280);
      try { await STORE.photo(inv.id, src, guest); U.toast(t('i_uploaded')); } catch (e) { U.toast('⚠️ ' + e.message); }
    };

    // الموسيقى
    const mb = document.getElementById('musicBtn');
    if (mb) mb.onclick = () => (playing ? stopMusic() : startMusic());
  }

  let playing = false, audio = null, yt = null;
  function ytId(u) { const m = String(u).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/); return m && m[1]; }
  function startMusic() {
    if (!has('music') || !inv.music) return;
    const mb = document.getElementById('musicBtn');
    if (inv.music === 'synth') { synthStart(); playing = true; mb && mb.classList.remove('off'); return; }
    const vid = ytId(inv.music);
    if (vid) {
      const box = document.getElementById('player');
      box.innerHTML = `<iframe width="1" height="1" allow="autoplay" src="https://www.youtube.com/embed/${vid}?autoplay=1&start=${+inv.musicStart || 0}&loop=1&playlist=${vid}&controls=0"></iframe>`;
      yt = box;
    } else {
      audio = audio || new Audio(inv.music); audio.loop = true; audio.currentTime = +inv.musicStart || 0; audio.play().catch(() => {});
    }
    playing = true; mb && mb.classList.remove('off');
  }
  function stopMusic() {
    if (yt) yt.innerHTML = ''; if (audio) audio.pause(); synthStop();
    playing = false; const mb = document.getElementById('musicBtn'); mb && mb.classList.add('off');
  }

  // لحن تجريبي بسيط نولّده بالمتصفح (مو ملف من أحد) — يشتغل بس بالعرض التجريبي
  let ac = null, synthT = null;
  function synthStart() {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
      const notes = [392, 440, 494, 523, 494, 440, 392, 330, 349, 392, 440, 392, 349, 330, 294, 330];
      let i = 0;
      const step = () => {
        const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime;
        o.type = 'triangle'; o.frequency.value = notes[i++ % notes.length];
        g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(.12, n + .04); g.gain.exponentialRampToValueAtTime(.001, n + .55);
        o.connect(g).connect(ac.destination); o.start(n); o.stop(n + .6);
      };
      step(); synthT = setInterval(step, 420);
    } catch (e) {}
  }
  function synthStop() { clearInterval(synthT); synthT = null; }

  function shrink(file, max) {
    return new Promise(res => {
      const img = new Image(); img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas'); c.width = img.width * k; c.height = img.height * k;
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', .82));
      }; img.src = URL.createObjectURL(file);
    });
  }

  load();
})();
