// يكتب النص العربي داخل صفحات HTML مباشرة، حتى الصفحة تبين حتى لو السكربت ما اشتغل
// التشغيل: node tools/prefill.js
const fs = require('fs'), path = require('path');
global.window = {}; global.SAFE_LS = { getItem: () => null, setItem() {} };
global.location = { search: '' }; global.URLSearchParams = URLSearchParams;
global.document = { documentElement: {}, querySelectorAll: () => [], dispatchEvent() {} };
global.CustomEvent = function () {};
require(path.join(__dirname, '../public/js/i18n.js'));
const ar = window.I18N.langs.ar;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const dir = path.join(__dirname, '../public');
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.html'))) {
  let s = fs.readFileSync(path.join(dir, f), 'utf8'), n = 0;
  s = s.replace(/<([a-z0-9]+)((?:\s[^>]*?)?)\sdata-i="(\w+)"([^>]*)>([^<]*)<\/\1>/g, (m, tag, a, key, b, inner) => {
    if (!(key in ar)) return m; n++; return `<${tag}${a} data-i="${key}"${b}>${esc(ar[key])}</${tag}>`;
  });
  s = s.replace(/data-ip="(\w+)"(?![^>]*placeholder=)/g, (m, key) => key in ar ? `${m} placeholder="${esc(ar[key])}"` : m);
  fs.writeFileSync(path.join(dir, f), s); console.log(f, n);
}
