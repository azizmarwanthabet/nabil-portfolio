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
// خط الموقع من css/fonts.css، للكلام المرسوم على canvas
const FONT = getComputedStyle(R).getPropertyValue('--font').trim();
const ar = () => R.lang == 'ar',
  tr = (a, e) => (ar() ? a : e);
// ===== أقسام الصفحة الرئيسية: القائمة الوحيدة =====
// veil لون ستارة الانتقال، و nav اسم الزر ورسمته في شريط التنقل (بترتيب n)، و find سطر البحث: [الاسم، الوصف، الأيقونة، الكلمات]
const SECTIONS = [
  { id: 'cover', veil: '#17181d', find: [['الغلاف', 'Cover'], ['أول الموقع', 'Back to the start'], 'sea', 'غلاف بداية رئيسية home cover start'] },
  { id: 'deep', veil: '#050608', find: [['نبيل', 'Nabil'], null, 'man', 'نبيل من هو مصمم nabil who'] },
  {
    id: 'best',
    veil: '#0b0b0e',
    nav: { n: 2, t: ['الأعمال', 'Works'], svg: '<rect x="7" y="4" width="10" height="16" rx="2"/><path d="M3.500 7.500v9M20.500 7.500v9"/>' },
    find: [['بعض أعمالي', 'Some of my work'], ['ستة أعمال مختارة', 'Six selected works'], 'star', 'بعض افضل اعمالي احسن اعمال مختارة مميزة best work works top selected'],
  },
  {
    id: 'summary',
    veil: '#0c0d10',
    nav: { n: 1, t: ['من أنا', 'About me'], svg: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1-4 4-6 8-6s7 2 8 6"/>' },
    find: [['من أنا', 'About me'], ['خبرته وسنواته', 'His experience'], 'txt', 'من انا الملخص ملخص خبرة سنوات سيرة نبذة summary cv experience years about me'],
  },
  {
    id: 'skills',
    veil: '#e1e1e1',
    nav: { n: 3, t: ['مهاراتي', 'Skills'], svg: '<path d="M4 4h7v7H4zM13 4h7v4h-7zM13 11h7v9h-7zM4 14h7v6H4z"/>' },
    find: [['مهاراتي', 'My work'], null, 'grid', 'مهارتي اعمالي اعمال كل المهارات مهارات اقسام خدمات معرض all skills services work portfolio'],
  },
  { id: 'end', veil: '#0c0d10', nav: { n: 4, t: ['تواصل معنا', 'Contact'], svg: '<path d="M4 5h16v11H11l-5 4v-4H4zM8 10.500h8"/>' } },
];
$('dk').insertAdjacentHTML(
  'beforeend',
  SECTIONS.filter((s) => s.nav)
    .sort((a, b) => a.nav.n - b.nav.n)
    .map(({ id, nav: { t, svg } }) => `<a href="#${id}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${svg}</svg><span data-ar>${t[0]}</span><span data-en>${t[1]}</span></a>`)
    .join(''),
);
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
// روابط حساباته في مكان واحد: يستخدمها قسم التواصل (end.js) وقسم الفيديو (reel.js)
const SOCIAL = {
  ig: () => ME.ig && 'https://www.instagram.com/' + ME.ig,
  fb: () => ME.fb && 'https://www.facebook.com/' + ME.fb,
  x: () => ME.x && 'https://x.com/' + ME.x,
};
// "جديدنا": ملفات نبيل الحديثة، الأحدث أول واحد. i رقم القسم (0 الشعارات، 4 السوشيال، 8 التغليف ...)
// مثال: { i: 8, img: 'assets/works/box.jpg', t: ['علبة عسل', 'Honey box'], d: ['ديسمبر 2026', 'December 2026'] },
// طول ما القائمة فاضية يظهر الموقع نماذج توضيحية
const NEW = [];
// ميلان الجوال (tilt.js): x من -1 إلى 1، و o إزاحة صورة البحر، و l إزاحة الحروف بالبكسل
const TL = { x: 0, o: 0, l: 0, step() {} };
