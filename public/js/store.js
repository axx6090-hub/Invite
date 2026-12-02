/* ============================================================
   طبقة البيانات: تشتغل على السيرفر (server.js) إذا موجود،
   وإذا الموقع مستضاف كملفات ثابتة فقط تشتغل على المتصفح (localStorage)
   ============================================================ */
(function () {
  const BASE = (window.SITE_API || '') + '/api';
  let mode = null; // 'api' | 'local'

  async function detect() {
    if (mode) return mode;
    try {
      const r = await fetch(BASE + '/health', { cache: 'no-store' });
      mode = r.ok && (await r.json()).ok ? 'api' : 'local';
    } catch (e) { mode = 'local'; }
    return mode;
  }

  /* ---------- النسخة المحلية ---------- */
  const LS = 'aymt_db_v1';
  const db = () => JSON.parse(localStorage.getItem(LS) || '{"invites":{}}');
  const save = d => localStorage.setItem(LS, JSON.stringify(d));
  const rid = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => 'abcdefghjkmnpqrstuvwxyz23456789'[b % 31]).join('');
  const pub = inv => { if (!inv) return null; const { key, owner, ...rest } = inv; return { ...rest, rsvps: undefined, wishes: (inv.wishes || []).filter(w => !w.hidden) }; };

  const local = {
    async create(payload) {
      const d = db(); const id = rid(7), key = rid(20);
      d.invites[id] = { id, key, createdAt: Date.now(), paid: false, rsvps: [], wishes: [], photos: [], ...payload };
      save(d); return { id, key };
    },
    async get(id) { return pub(db().invites[id]); },
    async getOwner(id, key) { const i = db().invites[id]; if (!i || i.key !== key) throw new Error('bad key'); return i; },
    async update(id, key, data) {
      const d = db(); const i = d.invites[id]; if (!i || i.key !== key) throw new Error('bad key');
      ['id', 'key', 'rsvps', 'wishes', 'paid', 'createdAt'].forEach(k => delete data[k]);
      d.invites[id] = { ...i, ...data, updatedAt: Date.now() }; save(d); return d.invites[id];
    },
    async rsvp(id, r) {
      const d = db(); const i = d.invites[id]; if (!i) throw new Error('not found');
      if (r.guest && i.rsvps.some(x => x.guest === r.guest)) throw new Error('already');
      const entry = { ...r, at: Date.now(), id: rid(6) };
      i.rsvps.push(entry);
      if (r.message) i.wishes.push({ id: entry.id, name: r.name, text: r.message, at: entry.at });
      save(d); return { ok: true };
    },
    async photo(id, dataUrl, name) {
      const d = db(); const i = d.invites[id]; if (!i) throw new Error('not found');
      (i.photos = i.photos || []).push({ id: rid(6), src: dataUrl, name, at: Date.now() }); save(d); return { ok: true };
    },
    async setWish(id, key, wid, hidden) {
      const d = db(); const i = d.invites[id]; if (!i || i.key !== key) throw new Error('bad key');
      const w = i.wishes.find(x => x.id === wid); if (w) w.hidden = hidden; save(d); return { ok: true };
    },
    async markPaid(id, key, pkg) {
      const d = db(); const i = d.invites[id]; if (!i || i.key !== key) throw new Error('bad key');
      i.paid = true; i.pkg = pkg || i.pkg; save(d); return { ok: true };
    },
    async counts() {
      const c = {}; Object.values(db().invites).forEach(i => { c[i.template] = (c[i.template] || 0) + 1; }); return c;
    }
  };

  /* ---------- نسخة السيرفر ---------- */
  async function j(url, opt) {
    const r = await fetch(BASE + url, { headers: { 'content-type': 'application/json', ...(opt && opt.key ? { 'x-key': opt.key } : {}) }, ...opt });
    const b = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(b.error || r.status);
    return b;
  }
  const api = {
    create: p => j('/invites', { method: 'POST', body: JSON.stringify(p) }),
    get: id => j('/invites/' + id).catch(() => null),
    getOwner: (id, key) => j('/invites/' + id + '/owner', { key }),
    update: (id, key, data) => j('/invites/' + id, { method: 'PUT', key, body: JSON.stringify(data) }),
    rsvp: (id, r) => j('/invites/' + id + '/rsvp', { method: 'POST', body: JSON.stringify(r) }),
    photo: (id, src, name) => j('/invites/' + id + '/photos', { method: 'POST', body: JSON.stringify({ src, name }) }),
    setWish: (id, key, wid, hidden) => j('/invites/' + id + '/wishes/' + wid, { method: 'PUT', key, body: JSON.stringify({ hidden }) }),
    markPaid: (id, key, pkg) => j('/invites/' + id + '/paid', { method: 'POST', key, body: JSON.stringify({ pkg }) }),
    counts: () => j('/counts').catch(() => ({}))
  };

  const STORE = {};
  Object.keys(local).forEach(k => { STORE[k] = async (...a) => ((await detect()) === 'api' ? api : local)[k](...a); });
  STORE.mode = detect;
  window.STORE = STORE;
})();
