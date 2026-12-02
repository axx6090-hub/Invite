/* تخزين آمن: بعض متصفحات التطبيقات (واتساب، إنستغرام، تيليغرام...) تمنع localStorage،
   فإذا ممنوع نحفظ بالذاكرة حتى الصفحة تشتغل عادي */
(function () {
  var mem = {}, ok = false;
  try { var t = '__t'; window.localStorage.setItem(t, '1'); window.localStorage.removeItem(t); ok = true; } catch (e) {}
  window.SAFE_LS = ok ? window.localStorage : {
    getItem: function (k) { return Object.prototype.hasOwnProperty.call(mem, k) ? mem[k] : null; },
    setItem: function (k, v) { mem[k] = String(v); },
    removeItem: function (k) { delete mem[k]; }
  };
  window.SAFE_LS_OK = ok;
})();
/* ============================================================
   إعدادات الموقع — غيّر هنا الاسم والتواصل والأسعار
   Site settings — change brand name, contacts and prices here
   ============================================================ */
window.SITE = {
  // 🎁 وضع التجربة المجانية: true = كلشي ببلاش (كل الباقات والتصاميم والمزايا، والأسعار تبين «مجاناً»)
  //    حتى ترجع الأسعار والدفع: بدّلها إلى false
  freeMode: true,

  brand: {
    name: 'ايمت',            // اسم المنصة يظهر بكل مكان
    prefix: 'منصة',          // الكلمة الصغيرة فوق الشعار
    domain: '',              // دومينك لما تربط واحد، مثلاً example.com (فارغ = ما يظهر)
    email: '',               // إيميل التواصل (فارغ = ما يظهر)
    whatsapp: '9647800000000', // رقم واتساب بدون + (غيّره لرقمك)
    instagram: 'aymanhasan44',
    appStoreUrl: '',          // رابط تطبيقك على App Store إن وجد
    company: ''               // اسم شركتك القانوني إن وجد
  },

  // الأرقام اللي تظهر تحت الهيرو — حط أرقامك الحقيقية فقط
  stats: [
    { value: 'auto', label: { ar: 'قالب جاهز بأنميشن', ku: 'قاڵبی ئامادە بە ئەنیمەیشن', en: 'animated templates' } },
    { value: '3', label: { ar: 'لغات: عربي · کوردی · English', ku: 'زمان: عەرەبی · کوردی · English', en: 'languages: AR · KU · EN' } },
    { value: '24/7', label: { ar: 'دعم مباشر على واتساب', ku: 'پشتگیری ڕاستەوخۆ لە واتساپ', en: 'live WhatsApp support' } }
  ],

  // الباقات بالدولار — تتحوّل تلقائياً للعملة المختارة
  packages: {
    basic: { price: 16, icon: '🌱' },
    full:  { price: 26, icon: '⭐', popular: true },
    vip:   { price: 45, icon: '👑' }
  },

  // أسعار صرف تقريبية مقابل الدولار — حدّثها وقت ما تحب
  currencies: [
    { code: 'IQD', rate: 1310,  ar: 'دينار عراقي',  ku: 'دیناری عێراقی', en: 'Iraqi dinar', sym: 'د.ع', round: 250 },
    { code: 'AED', rate: 3.67,  ar: 'درهم إماراتي', ku: 'دەرهەمی ئیماراتی', en: 'UAE dirham', sym: 'د.إ', round: 1 },
    { code: 'SAR', rate: 3.75,  ar: 'ريال سعودي',   ku: 'ڕیاڵی سعودی', en: 'Saudi riyal', sym: 'ر.س', round: 1 },
    { code: 'QAR', rate: 3.64,  ar: 'ريال قطري',    ku: 'ڕیاڵی قەتەری', en: 'Qatari riyal', sym: 'ر.ق', round: 1 },
    { code: 'KWD', rate: 0.307, ar: 'دينار كويتي',  ku: 'دیناری کوەیتی', en: 'Kuwaiti dinar', sym: 'د.ك', round: 0.5 },
    { code: 'BHD', rate: 0.376, ar: 'دينار بحريني', ku: 'دیناری بەحرەینی', en: 'Bahraini dinar', sym: 'د.ب', round: 0.5 },
    { code: 'OMR', rate: 0.385, ar: 'ريال عُماني',  ku: 'ڕیاڵی عومانی', en: 'Omani rial', sym: 'ر.ع', round: 0.5 },
    { code: 'JOD', rate: 0.709, ar: 'دينار أردني',  ku: 'دیناری ئوردنی', en: 'Jordanian dinar', sym: 'د.أ', round: 1 },
    { code: 'LBP', rate: 89500, ar: 'ليرة لبنانية', ku: 'لیرەی لوبنانی', en: 'Lebanese pound', sym: 'ل.ل', round: 10000 },
    { code: 'SYP', rate: 13000, ar: 'ليرة سورية',   ku: 'لیرەی سووری', en: 'Syrian pound', sym: 'ل.س', round: 1000 },
    { code: 'EGP', rate: 49,    ar: 'جنيه مصري',    ku: 'جونەیهی میسری', en: 'Egyptian pound', sym: 'ج.م', round: 10 },
    { code: 'USD', rate: 1,     ar: 'دولار أمريكي', ku: 'دۆلاری ئەمریکی', en: 'US dollar', sym: '$', round: 1, prefix: true },
    { code: 'CAD', rate: 1.38,  ar: 'دولار كندي',   ku: 'دۆلاری کەنەدی', en: 'Canadian dollar', sym: 'C$', round: 1, prefix: true }
  ],
  defaultCurrency: 'USD',

  // آراء الزبائن — ضع هنا آراء زبائنك الحقيقية فقط (بموافقتهم)
  // اتركها فارغة [] وراح يختفي القسم تلقائياً
  reviews: [],

  // خطوط عربية (كلها مجانية من Google Fonts) يختار منها صاحب الدعوة
  fonts: [
    'Aref Ruqaa', 'Amiri', 'Reem Kufi', 'Rakkas', 'Lalezar', 'El Messiri', 'Marhey',
    'Cairo', 'Tajawal', 'Readex Pro', 'Scheherazade New', 'Lateef', 'Noto Kufi Arabic'
  ]
};
