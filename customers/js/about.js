// صفحات «من أنا»: كل فقرة مركبة كتصميم خطي لحاله، ومعها مشهد من أعمال نبيل وصورته يقول نفس كلامها.
// الحركة والتنقل في mag.js، والشكل في about.css
// end: الختام: الكلام يخلص واللون يبدأ، وزر يفتح المهارات. نصه هنا، مو في اللوحة
// p1: الإبداع والدقة: نصه صورة ونصه خطوط كنتور مرسومة من نفس الصورة، وشعاراته تمر من وراه
// p2: الأفكار تصير تصاميم: أعماله تطلع من راسه رمادية وتتلون
// p3: الفريق الإبداعي: كل لوح تخصص (تغليف، إعلان، هوية، رسم، طباعة، خط، حركة، لون)، تتركب حول نبيل وتصير صورة وحدة
const ABOUT = (() => {
  const END = document.createElement('div');
  END.className = 'nls ty ty-end';
  END.dataset.l = 5;
  END.dataset.v = 'end';
  {
    const say = (a, b, c, d) => `<span class="t-hol">${a}</span> <span class="t-row"><span class="t-and">${b}</span> <span class="t-lon">${c}</span></span> <span class="t-s">${d}</span>`;
    END.innerHTML = `<p><span data-ar>${say('هنا ينتهي الكلام،', 'ويبدأ', 'اللون.', 'أفكاري ما تنحكى، تنشاف. تعال شوفها بعينك.')}</span><span data-en>${say('Here the words end,', 'and', 'colour', 'begins. My ideas aren’t meant to be told. Come and see them.')}</span></p><a class="cta" href="#skills"><span data-ar>اكتشف مهارتي</span><span data-en>Discover my work</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 5l-7 7 7 7"/></svg></a>`;
  }
  $('nlv').querySelector('.nlt').append(END);
  const V = $('nlv'),
    L = V.firstElementChild,
    N = [...V.querySelectorAll('.nls')],
    IMG = 'assets/mag/about-',
    f1 = (v) => +v.toFixed(1),
    // المشهد مربوط بالفقرة نفسها وبمكانها. فقرة جديدة من اللوحة تظهر بدون مشهد
    WHERE = { p1: '2', p2: '3', p3: '4', end: '5' };

  // ===== تركيب الكلام =====
  // [الشكل، النص]. النص نفسه بنفس ترتيبه، والقائمة الداخلية مجموعة وحدة.
  // s عادي، x العنوان الكبير، m مهم، hol مفرغ، art بخط اليد، tec بخطوط قياس، k سطر خبرة، wave موجة صوت، grow يكبر كلمة كلمة
  const TYPE = {
      p1: [
        [['s', 'متخصص في ابتكار'], ['x', 'حلول بصرية'], ['s', 'متكاملة تجمع بين'], ['row', [['art', 'الإبداع'], ['tec', 'والدقة التقنية.']]], ['s have', 'أمتلك خبرة في'], ['list', [['k', 'تطوير الهويات البصرية،'], ['k', 'تصميم الشعارات،'], ['k', 'وإنتاج المواد الدعائية والرقمية عالية الجودة.']]]],
        [['s', 'I specialize in creating integrated'], ['x', 'visual solutions'], ['s', 'that combine'], ['row', [['art', 'creativity'], ['tec', 'with technical precision.']]], ['s have', 'I have expertise in'], ['list', [['k', 'developing visual identities,'], ['k', 'designing logos,'], ['k', 'and producing high-quality promotional and digital materials.']]]],
      ],
      p2: [
        [['s', 'أتميز بقدرتي على تحويل'], ['row', [['hol', 'الأفكار'], ['s', 'إلى'], ['x', 'تصاميم مؤثرة']]], ['cols', [['c', [['s', 'باستخدام أحدث أدوات التصميم، مع إلمام بأساسيات تحرير'], ['m wave', 'الفيديو والصوت.']]], ['c', [['s', 'شغوف بابتكار مفاهيم بصرية تعكس'], ['m', 'هوية العلامة التجارية'], ['s', 'وتدعم حضورها في السوق،']]], ['c', [['s', 'وأسعى دائمًا لتقديم أعمال احترافية ذات'], ['m', 'تأثير بصري قوي.']]]]]],
        [['s', 'I excel at transforming'], ['row', [['hol', 'ideas'], ['s', 'into'], ['x', 'impactful designs']]], ['cols', [['c', [['s', 'using the latest design tools, and I have a solid understanding of'], ['m wave', 'video and audio editing'], ['s', 'fundamentals.']]], ['c', [['s', 'I’m passionate about creating visual concepts that reflect a'], ['m', 'brand’s identity'], ['s', 'and strengthen its market presence,']]], ['c', [['s', 'and I always strive to deliver professional work with a'], ['m', 'powerful visual impact.']]]]]],
      ],
      p3: [
        [['s', 'أسعى للانضمام إلى'], ['x', 'فريق إبداعي'], ['grow', 'يتيح لي تطوير مهاراتي'], ['s', 'والمساهمة في بناء'], ['l', 'مشاريع بصرية رائدة.']],
        [['s', 'I’m looking to join a'], ['x', 'creative team'], ['grow', 'that will allow me to develop my skills'], ['s', 'and contribute to building'], ['l', 'leading visual projects.']],
      ],
    },
    flat = (l) => l.map(([, t]) => (Array.isArray(t) ? flat(t) : t)).join(' '),
    norm = (t) => t.replace(/['’]/g, '’').replace(/\s+/g, ' ').trim(),
    grow = (t) => t.split(' ').map((w, i, W) => `<span style="font-size:${f1(0.8 + (0.75 * i) / Math.max(1, W.length - 1))}em">${w}</span>`).join(' '),
    set = (l) => l.map(([c, t]) => `<span class="t-${c.replace(' ', ' t-')}">${Array.isArray(t) ? set(t) : c == 'grow' ? grow(t) : t}</span>`).join(' ');
  N.forEach((e) => {
    const k = e.dataset.v;
    if (!TYPE[k] || WHERE[k] != e.dataset.l) return;
    const O = [...e.querySelectorAll('[data-ar],[data-en]')];
    // لو تغير النص من اللوحة نعرضه كما هو، بدون ما نضيع ولا كلمة
    if (!O.every((o, i) => norm(o.textContent) === norm(flat(TYPE[k][i])))) return;
    e.classList.add('ty', 'ty-' + k);
    O.forEach((o, i) => (o.innerHTML = set(TYPE[k][i])));
  });

  // ===== المشاهد =====
  const pic = (n, w, h) => `<img src="${IMG}${n}.webp" width="${w}" height="${h}" alt="" decoding="async" draggable="false">`,
    // كل عمل: [رقمه، عرضه وارتفاعه، مكانه بالكمبيوتر س ص وعرضه من 100، مكانه بالجوال، دورانه]. نبيل في الوسط
    W = [
      [2, 337, 480, [12, 44, 15], [9, 46, 18], 24],
      [6, 400, 400, [27, 27, 14], [26, 22, 17], 16],
      [5, 372, 480, [29, 80, 11], [24, 80, 13], 14],
      [9, 400, 402, [8, 82, 11], [7, 86, 13], 28],
      [8, 400, 399, [7, 10, 9], [7, 6, 13], 30],
      [1, 400, 398, [73, 29, 14], [75, 22, 17], -16],
      [7, 336, 480, [88, 46, 15], [91, 46, 18], -24],
      [3, 400, 398, [71, 80, 11], [79, 80, 14], -14],
      [10, 400, 375, [92, 84, 11], [94, 86, 13], -28],
      [4, 400, 375, [93, 10, 10], [93, 6, 13], -30],
    ],
    // ألواح التخصصات من about-craft.webp: [مكان اللوح من عرض صورة نبيل 720، تأخير دخوله]
    CRAFT = `<div class="cf">${[-667, -449, -231, -13, 513, 731, 949, 1167].map((x, i) => `<i style="--x:${x};--i:${i};--d:${[540, 360, 180, 0, 90, 270, 450, 630][i]}ms"></i>`).join('')}</div>`,
    HTML = {
      p1: `<div class="lgs"><i></i></div><div class="lgs"><i></i></div>`,
      p2: W.map(([n, w, h, a, b, r], i) => `<div class="fly" style="--x:${a[0]}%;--y:${a[1]}%;--w:${a[2]}%;--mx:${b[0]}%;--my:${b[1]}%;--mw:${b[2]}%;--r:${r}deg;--d:${(i % 5) * 150 + (i > 4 ? 75 : 0)}ms">${pic('w' + n, w, h)}</div>`).join(''),
      // جدار أعماله يمشي في الظلام ورا الجملة
      end: [0, 5].map((o) => `<div class="wl"><i>${Array.from({ length: 20 }, (_, i) => W[(i + o) % 10]).map(([n, w, h]) => pic('w' + n, w, h)).join('')}</i></div>`).join(''),
      p3: '<b></b>',
    };
  const A = N.map((e) => {
    const k = e.dataset.v;
    if (!HTML[k] || WHERE[k] != e.dataset.l || (calm && k == 'end')) return null;
    const b = document.createElement('div');
    b.className = `abv abv-${k}`;
    b.setAttribute('aria-hidden', 'true');
    b.innerHTML = HTML[k];
    // مع الحركة المشهد ورا نبيل. بدون حركة ينزل تحت فقرته، ومعه صورة نبيل لأن المشهد مبني حوله
    if (calm) {
      b.classList.add('on');
      b.insertAdjacentHTML('beforeend', '<img class="he" src="assets/mag/nabil.webp" width="720" height="1080" alt="" draggable="false">' + (k == 'p3' ? CRAFT : ''));
      e.append(b);
    } else L.insertBefore(b, L.querySelector('.cvw'));
    return b;
  });
  if (calm) N.forEach((e, i) => [e, A[i]].forEach((x) => x && x.classList.add('a-play')));
  // النصف المرسوم فوق صورة نبيل بالضبط، فيمشي ويكبر معها
  const Y = L.querySelector('.y4'),
    half = A.findIndex((b) => b && b.classList.contains('abv-p1'));
  if (half > 0 && !calm) Y.insertAdjacentHTML('beforeend', `<img class="dr" src="${IMG}lines.webp" alt="" draggable="false"><i class="sc"></i>`);

  // mag.js ينادي هذا: الصفحة i ظهر كلامها أو راح
  const seen = [],
    late = [];
  const team = A.findIndex((b) => b && b.classList.contains('abv-p3'));
  if (team > 0 && !calm) Y.insertAdjacentHTML('beforeend', CRAFT);
  const show = (i, v) => {
    if (seen[i] === v) return;
    seen[i] = v;
    clearTimeout(late[i]);
    const e = [N[i], A[i]].filter(Boolean);
    A[i]?.classList.toggle('on', v);
    if (i == half) Y.classList.toggle('half', v);
    if (i == team) Y.classList.toggle('craft', v);
    if (v) e.forEach((x) => x.classList.add('a-play'));
    else late[i] = setTimeout(() => e.forEach((x) => x.classList.remove('a-play')), 420);
  };
  return { show };
})();
