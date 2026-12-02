/* ============================================================
   سيرفر بسيط بدون أي مكتبات خارجية
   - يقدّم ملفات public/
   - API للدعوات وتأكيد الحضور والتهاني والصور
   - يحفظ البيانات بملف data/db.json
   تشغيل:  node server.js   ثم افتح http://localhost:3000
   ============================================================ */
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const ROOT = path.join(__dirname, 'public');
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const ADMIN_KEY = process.env.ADMIN_KEY || ''; // لتفعيل الدعوات يدوياً بعد الدفع

fs.mkdirSync(DATA_DIR, { recursive: true });
let db = { invites: {} };
try { db = JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); } catch (e) { /* new db */ }
let saveTimer = null;
function persist() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    fs.writeFileSync(DB_FILE + '.tmp', JSON.stringify(db));
    fs.renameSync(DB_FILE + '.tmp', DB_FILE);
  }, 200);
}

const ALPHA = 'abcdefghjkmnpqrstuvwxyz23456789';
const rid = n => Array.from(crypto.randomBytes(n), b => ALPHA[b % ALPHA.length]).join('');
const pub = i => { const { key, owner, rsvps, ...rest } = i; return { ...rest, wishes: (i.wishes || []).filter(w => !w.hidden) }; };
const safeEq = (a, b) => typeof a === 'string' && typeof b === 'string' && a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));

const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.mp4': 'video/mp4', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.ico': 'image/x-icon', '.ics': 'text/calendar' };

function send(res, code, body, type) {
  res.writeHead(code, { 'content-type': type || 'application/json; charset=utf-8', 'cache-control': 'no-store' });
  res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}
function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', c => { size += c.length; if (size > limit) { reject(new Error('too large')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => { try { resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString()) : {}); } catch (e) { reject(e); } });
  });
}
const clean = (o, max) => JSON.parse(JSON.stringify(o, (k, v) => typeof v === 'string' ? v.slice(0, max || 4000) : v));

async function api(req, res, parts) {
  const m = req.method;
  // /api/health
  if (parts[0] === 'health') return send(res, 200, { ok: true });
  if (parts[0] === 'counts') {
    const c = {}; Object.values(db.invites).forEach(i => { if (i.paid) c[i.template] = (c[i.template] || 0) + 1; });
    return send(res, 200, c);
  }
  if (parts[0] !== 'invites') return send(res, 404, { error: 'not found' });

  if (parts.length === 1 && m === 'POST') {
    const b = clean(await readBody(req, 200e3));
    const id = rid(7), key = rid(20);
    db.invites[id] = { ...b, id, key, createdAt: Date.now(), paid: process.env.FREE_MODE === '1', rsvps: [], wishes: [], photos: [] };
    persist();
    return send(res, 201, { id, key });
  }
  const inv = db.invites[parts[1]];
  if (!inv) return send(res, 404, { error: 'not found' });
  const key = req.headers['x-key'];
  const owner = safeEq(key, inv.key);

  if (parts.length === 2 && m === 'GET') return send(res, 200, pub(inv));
  if (parts[2] === 'owner' && m === 'GET') return owner ? send(res, 200, inv) : send(res, 403, { error: 'bad key' });
  if (parts.length === 2 && m === 'PUT') {
    if (!owner) return send(res, 403, { error: 'bad key' });
    const b = clean(await readBody(req, 300e3));
    ['id', 'key', 'rsvps', 'wishes', 'photos', 'paid', 'createdAt', 'pkg'].forEach(k => delete b[k]);
    Object.assign(inv, b, { updatedAt: Date.now() }); persist();
    return send(res, 200, inv);
  }
  if (parts[2] === 'rsvp' && m === 'POST') {
    const b = clean(await readBody(req, 20e3), 600);
    if (!b.name || !['yes', 'no', 'maybe'].includes(b.status)) return send(res, 400, { error: 'invalid' });
    if (b.guest && inv.rsvps.some(x => x.guest === b.guest)) return send(res, 409, { error: 'already' });
    const e = { id: rid(6), name: b.name, status: b.status, companions: Math.max(0, Math.min(20, +b.companions || 0)), message: b.message || '', guest: b.guest || '', at: Date.now() };
    inv.rsvps.push(e);
    if (e.message) inv.wishes.push({ id: e.id, name: e.name, text: e.message, at: e.at });
    persist();
    return send(res, 201, { ok: true });
  }
  if (parts[2] === 'photos' && m === 'POST') {
    const b = await readBody(req, 3e6);
    if (!/^data:image\/(jpeg|png|webp);base64,/.test(b.src || '')) return send(res, 400, { error: 'invalid' });
    if ((inv.photos || []).length >= 300) return send(res, 400, { error: 'full' });
    (inv.photos = inv.photos || []).push({ id: rid(6), src: b.src, name: String(b.name || '').slice(0, 80), at: Date.now() });
    persist();
    return send(res, 201, { ok: true });
  }
  if (parts[2] === 'wishes' && parts[3] && m === 'PUT') {
    if (!owner) return send(res, 403, { error: 'bad key' });
    const b = await readBody(req, 2e3);
    const w = inv.wishes.find(x => x.id === parts[3]); if (w) w.hidden = !!b.hidden; persist();
    return send(res, 200, { ok: true });
  }
  if (parts[2] === 'paid' && m === 'POST') {
    // التفعيل الحقيقي يكون من بوابة الدفع أو من المدير بمفتاح ADMIN_KEY
    const admin = ADMIN_KEY && safeEq(req.headers['x-admin'], ADMIN_KEY);
    if (!admin) return send(res, 403, { error: 'payment required' });
    const b = await readBody(req, 2e3);
    inv.paid = true; if (b.pkg) inv.pkg = String(b.pkg).slice(0, 10); persist();
    return send(res, 200, { ok: true });
  }
  return send(res, 404, { error: 'not found' });
}

function redirect(res, to) { res.writeHead(302, { location: to }); res.end(); }

function serveStatic(req, res, urlPath) {
  let p = decodeURIComponent(urlPath);
  // روابط جميلة: /d/xxx → i.html , /e/xxx → edit.html
  const q = req.url.includes('?') ? '&' + req.url.split('?')[1] : '';
  let mm;
  if ((mm = p.match(/^\/(?:d|i)\/([\w-]+)\/?$/))) return redirect(res, '/i.html?id=' + mm[1] + q);
  if ((mm = p.match(/^\/e\/([\w-]+)\/?$/))) return redirect(res, '/edit.html?id=' + mm[1] + q);
  if ((mm = p.match(/^\/(ku|en)\/?$/))) return redirect(res, '/index.html?lang=' + mm[1]);
  if (p === '/') p = '/index.html';
  else if (!path.extname(p) && fs.existsSync(path.join(ROOT, p + '.html'))) p += '.html';
  const file = path.normalize(path.join(ROOT, p));
  if (!file.startsWith(ROOT)) return send(res, 403, 'forbidden', 'text/plain');
  fs.readFile(file, (err, buf) => {
    if (err) return fs.readFile(path.join(ROOT, '404.html'), (e2, b2) => send(res, 404, b2 || 'not found', 'text/html; charset=utf-8'));
    res.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream', 'cache-control': 'public, max-age=300' });
    res.end(buf);
  });
}

http.createServer(async (req, res) => {
  try {
    const u = new URL(req.url, 'http://x');
    if (u.pathname.startsWith('/api/')) return await api(req, res, u.pathname.slice(5).split('/').filter(Boolean));
    serveStatic(req, res, u.pathname);
  } catch (e) {
    send(res, 400, { error: e.message });
  }
}).listen(PORT, () => console.log('ايمت يشتغل على http://localhost:' + PORT));
