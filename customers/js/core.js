// أدوات مشتركة: $ لجلب عنصر بالـid، و tr(عربي, إنجليزي) لاختيار النص حسب اللغة
const $ = (i) => document.getElementById(i),
  R = document.documentElement,
  M = window.Motion,
  calm = matchMedia('(prefers-reduced-motion:reduce)').matches,
  small = matchMedia('(max-width:760px)'),
  // جوال مقلوب بالعرض: ارتفاعه قصير، فتوزيعه غير توزيع الجوال الواقف. نفس الشرط في ملفات css
  flat = matchMedia('(max-height:500px) and (orientation:landscape)'),
  // صفحات «من أنا» العريضة: نفس شرط about.css و mag.css
  roomy = matchMedia('(min-width:861px) and (min-aspect-ratio:6/5),(max-height:500px) and (orientation:landscape)');
const ar = () => R.lang == 'ar',
  tr = (a, e) => (ar() ? a : e);
// صفحة قسم مغطية الموقع: رسوم الصفحة الرئيسية ترتاح لين ينقفل القسم
const COV = {
  on: false,
  L: [],
  // مراقبات الظهور حق الرئيسية: توقف وهي مغطاة وترجع معها
  io(o, ...e) {
    this.L.push([o, e]);
    e.forEach((x) => o.observe(x));
  },
  nap() {
    for (const [o] of this.L) o.disconnect();
  },
  wake() {
    for (const [o, e] of this.L) e.forEach((x) => o.observe(x));
  },
};
// ===== بيانات نبيل: عدّلها هنا =====
const ME = {
  wa: '967775420768', // رقم الواتساب والاتصال بالصيغة الدولية بدون +
  mail: '', // الإيميل، مثال: 'name@gmail.com'
  ig: '', // اسم حساب إنستقرام بدون @
  x: 'Nabilabdoyxib', // حساب إكس بدون @. مكانه هنا لأن لوحة التحكم ما فيها خانة له
};
// "جديدنا": ملفات نبيل الحديثة، الأحدث أول واحد. i رقم القسم (0 الشعارات، 4 السوشيال، 8 التغليف ...)
// مثال: { i: 8, img: 'assets/works/box.jpg', t: ['علبة عسل', 'Honey box'], d: ['ديسمبر 2026', 'December 2026'] },
// طول ما القائمة فاضية يظهر الموقع نماذج توضيحية
const NEW = [];
// ميلان الجوال (tilt.js): x من -1 إلى 1، و o إزاحة صورة البحر، و l إزاحة الحروف بالبكسل
const TL = { x: 0, o: 0, l: 0, step() {} };
