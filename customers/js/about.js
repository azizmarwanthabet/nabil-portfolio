// صفحات «من أنا»: كل فقرة مركبة كتصميم خطي لحاله، ومعها مشهد من أعمال نبيل وصورته يقول نفس كلامها.
// الحركة والتنقل في mag.js، والشكل في about.css
// end: أعمال نبيل تمشي بهدوء ورا طبقة سوداء شفافة، وفوقها الشعار أبيض. بالزر أو بالسحب يسافر الشعار لين ينزل على قسم الشعارات (TRIP). نصه هنا، مو في اللوحة
// p1: نصه صورة ونصه خطوط كنتور مرسومة من نفس الصورة، وشعاراته تمر من وراه
// p2: الأفكار تصير تصاميم: أعماله تطلع من راسه رمادية وتتلون
// p3: فريق إبداعي: نبيل واقف قدام ألواح التخصصات، وذراعينه كاملة
const ABOUT = (() => {
  const END = document.createElement('div');
  END.className = 'nls ty ty-end';
  END.dataset.l = 5;
  END.dataset.v = 'end';
  {
    const say = (a, b, c) => `<span class="t-a">${a}</span> <span class="t-b"><span>${b}</span> <span>${c}</span></span>`;
    END.innerHTML = `<p><span data-ar>${say('خذ نفس...', 'وغوص معي', 'في الأفكار')}</span><span data-en>${say('Take a breath...', 'and dive with me', 'into ideas')}</span></p><a class="cta" href="#skills"><span data-ar>شوف أعمالي</span><span data-en>See my work</span></a><i class="gate" aria-hidden="true"></i>`;
  }
  $('nlv').querySelector('.nlt').append(END);
  STATS.build();
  const V = $('nlv'),
    L = V.firstElementChild,
    N = [...V.querySelectorAll('.nls')],
    IMG = 'assets/mag/about-',
    // المشهد مربوط بالفقرة نفسها وبمكانها. فقرة جديدة من اللوحة تظهر بدون مشهد
    WHERE = { p1: '2', p2: '3', p3: '4', end: '5' },
    // جوال واقف: صفحة الأفكار لها تصميم هادئ لحالها. نفس الشرط في about.css
    phone = matchMedia('(max-width: 767px) and (min-height: 501px), (max-width: 767px) and (orientation: portrait)');

  // ===== تركيب الكلام =====
  // [الشكل، النص]. النص نفسه بنفس ترتيبه، والقائمة الداخلية مجموعة وحدة.
  // s عادي، x العنوان الكبير، m مهم، hol مفرغ، art و tec جزئين العنوان المتوسط، k سطر خبرة، wave موجة صوت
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
        [['s', 'أسعى للانضمام إلى'], ['x', 'فريق إبداعي'], ['s', 'يتيح لي تطوير مهاراتي والمساهمة في بناء مشاريع بصرية رائدة.']],
        [['s', 'I’m looking to join a'], ['x', 'creative team'], ['s', 'that will allow me to develop my skills and contribute to building leading visual projects.']],
      ],
    },
    flat = (l) => l.map(([, t]) => (Array.isArray(t) ? flat(t) : t)).join(' '),
    norm = (t) => t.replace(/['’]/g, '’').replace(/\s+/g, ' ').trim(),
    set = (l) => l.map(([c, t]) => `<span class="t-${c.replace(' ', ' t-')}">${Array.isArray(t) ? set(t) : t}</span>`).join(' ');
  N.forEach((e) => {
    const k = e.dataset.v;
    if (!TYPE[k] || WHERE[k] != e.dataset.l) return;
    const O = [...e.querySelectorAll('[data-ar],[data-en]')];
    // لو تغير النص من اللوحة نعرضه كما هو، بدون ما نضيع ولا كلمة
    if (!O.every((o, i) => norm(o.textContent) === norm(flat(TYPE[k][i])))) return;
    e.classList.add('ty', 'ty-' + k);
    O.forEach((o, i) => (o.innerHTML = set(TYPE[k][i])));
  });

  // صفحة الأفكار على الجوال: نفس النص كامل، عنوان وثلاث مجموعات. الترتيب من about.css، وحجم نبيل من mag.js حسب الباقي
  const TINY = N.find((e) => e.dataset.v == 'p2' && e.dataset.l == WHERE.p2);
  TINY?.classList.add('p2n');

  // صفحة الفريق: مكان محجوز تحت الكلام، و mag.js يوقف نبيل والألواح عليه بالضبط
  const CREW = N.find((e) => e.dataset.v == 'p3' && e.dataset.l == WHERE.p3);
  if (CREW) {
    CREW.classList.add('p3n');
    CREW.insertAdjacentHTML('beforeend', '<i class="tri" aria-hidden="true"></i>');
  }

  // ===== شعار الختام =====
  // نفس شعار الموقع اللي فوق بالضبط: خمس قطع. الترتيب هنا ترتيب امتلائها
  const [EB, DB, AB, BB, CB] = [1, 3, 4, 2, 0],
    MARK = document.querySelector('.bar .mk path').getAttribute('d').match(/M[^M]+/g),
    // [القطعة، اتجاه فتحها س ص ودورانها]
    CUT = [
      [EB, -75, 10, -14],
      [DB, -45, 80, -10],
      [AB, -8, -80, 8],
      [BB, 50, -70, 12],
      [CB, 80, 25, 14],
    ],
    // زوايا القطع: مربعات صغيرة مثل نقط القلم
    DOTS = [[46.5, 69.2], [56.1, 91.8], [47, 108.4], [49, 69.2], [62.3, 84.7], [69.7, 108], [57, 91], [49.6, 67], [74.8, 67.1], [64.4, 85.5], [79.5, 62.5], [65.7, 87.4], [71.6, 108.4], [79.9, 71.9], [80.1, 104.9], [75.6, 110], [73, 110]];
  const LOGO = (() => {
    const ring = MARK.map((m) => m.match(/[\d.]+ [\d.]+(?=[A-Z])/g).map((p) => p.split(' ').map(Number))),
      gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]),
      near = (l, p) => l.reduce((m, q, i) => (gap(q, p) < gap(l[m], p) ? i : m), 0),
      // خط واحد ما ينقطع: يمشي على القطعة، ولما يقرب من قطعة ثانية يلف عليها ويرجع يكمل
      next = { [EB]: [DB], [DB]: [AB, BB], [BB]: [CB] },
      walk = (k, p) => {
        const r = ring[k],
          s = near(r, p),
          l = [...r.slice(s), ...r.slice(0, s + 1)];
        for (const c of next[k] || []) {
          let b = 0;
          l.forEach((q, i) => gap(q, ring[c][near(ring[c], q)]) < gap(l[b], ring[c][near(ring[c], l[b])]) && (b = i));
          l.splice(b + 1, 0, ...walk(c, l[b]), l[b]);
        }
        return l;
      },
      // دخوله من طرف الشاشة، وذيله يلحقه لين ما يبقى إلا الشعار
      a = [-130, 112],
      b = [0, 122],
      c = [30, 96],
      d = ring[EB][near(ring[EB], [46.5, 69.2])],
      lead = Array.from({ length: 24 }, (_, i) => {
        const t = i / 24,
          u = 1 - t;
        return [0, 1].map((j) => u * u * u * a[j] + 3 * u * u * t * b[j] + 3 * u * t * t * c[j] + t * t * t * d[j]);
      }),
      body = walk(EB, d),
      all = [...lead, ...body],
      at = [0];
    all.forEach((p, i) => i && at.push(at[i - 1] + gap(p, all[i - 1])));
    const full = at.at(-1),
      pre = at[lead.length];
    return `<svg class="nmk" viewBox="37 53 54 66" style="--pre:${pre.toFixed(1)};--body:${(full - pre).toFixed(1)};--full:${full.toFixed(1)}">${CUT.map(([k, ox, oy, r], i) => `<g class="pc" style="--ox:${ox}vmax;--oy:${oy}vmax;--r:${r}deg;--i:${i}"><path class="ol" d="${MARK[k]}"/></g>`).join('')}<path class="one" d="M${all.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}"/>${DOTS.map((p) => {
      const i = lead.length + near(body, p);
      return `<rect class="dot" x="${(all[i][0] - 0.55).toFixed(2)}" y="${(all[i][1] - 0.55).toFixed(2)}" width="1.1" height="1.1" style="--t:${(at[i] / full).toFixed(3)}"/>`;
    }).join('')}</svg>`;
  })();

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
    // الثلاثة اللي تبقى على الجوال: يسار، يمين، وصغيرة فوق
    KEEP = { 2: 'k1', 7: 'k2', 1: 'k3' },
    // ألواح التخصصات من about-craft.webp، وفي وسطها مكان فاضي على الورق يوقف فيه نبيل. الرقم الثاني تأخير دخوله
    CRAFT = `<div class="wall">${[540, 360, 180, 0, -1, 90, 270, 450, 630].map((d, i) => (d < 0 ? '<i class="mid"></i>' : `<i style="--d:${d}ms"><b style="--i:${i > 4 ? i - 1 : i}"></b></i>`)).join('')}</div>`,
    HTML = {
      p1: `<div class="lgs"><i></i></div><div class="lgs"><i></i></div>`,
      p2: W.map(([n, w, h, a, b, r], i) => `<div class="fly ${KEEP[n] || ''}" style="--x:${a[0]}%;--y:${a[1]}%;--w:${a[2]}%;--mx:${b[0]}%;--my:${b[1]}%;--mw:${b[2]}%;--r:${r}deg;--d:${(i % 5) * 150 + (i > 4 ? 75 : 0)}ms">${pic('w' + n, w, h).replace(' src=', ' data-src=')}</div>`).join(''),
      end: '<div class="wks"></div><i class="veil"></i>' + LOGO,
      p3: CRAFT,
    };
  const A = N.map((e) => {
    const k = e.dataset.v;
    if (!HTML[k] || WHERE[k] != e.dataset.l ) return null;
    const b = document.createElement('div');
    b.className = `abv abv-${k}`;
    b.setAttribute('aria-hidden', 'true');
    b.innerHTML = HTML[k];
    // مع الحركة المشهد ورا نبيل. بدون حركة ينزل تحت فقرته، ومعه صورة نبيل لأن المشهد مبني حوله
    if (calm) {
      b.classList.add('on');
      if (k != 'end') b.insertAdjacentHTML('beforeend', '<img class="he" src="assets/mag/nabil.webp" width="720" height="1080" alt="" draggable="false">');
      e.append(b);
    } else L.insertBefore(b, L.querySelector('.cvw'));
    return b;
  });
  // صور صفحة الأفكار: على الجوال ما تنطلب إلا الثلاثة
  const load = () => {
    for (const x of V.querySelectorAll(phone.matches ? '.fly[class*=" k"] img[data-src]' : '.fly img[data-src]')) {
      x.src = x.dataset.src;
      x.removeAttribute('data-src');
    }
  };
  load();
  phone.addEventListener('change', load);
  if (calm) N.forEach((e, i) => [e, A[i]].forEach((x) => x && x.classList.add('a-play')));
  // النصف المرسوم فوق صورة نبيل بالضبط، فيمشي ويكبر معها
  const Y = L.querySelector('.y4'),
    half = A.findIndex((b) => b && b.classList.contains('abv-p1'));
  if (half > 0 && !calm) Y.insertAdjacentHTML('beforeend', `<img class="dr" src="${IMG}lines.webp" alt="" draggable="false"><i class="sc"></i>`);

  // ===== خلفية الختام: أعمال نبيل تمشي في أعمدة =====
  // نسخ صغيرة من أعماله في assets/mag/end-*.webp (عرضها 320)، وهنا ارتفاع كل وحدة. الأصول ما تنلمس:
  // Earth's Legacy، كرم للسفر، قفاز الأبدية، JuiceTime، The Moon، كاز، خط BUABU، تصوير عطر، علبة wrap، رمضان، حراز كوفي، Raid
  const WALL = (() => {
    const TILE = [455, 249, 318, 322, 457, 267, 200, 345, 412, 318, 398, 320],
      GAP = 8, // نفس --gap في about.css
      box = A[N.length - 1],
      w = box.querySelector('.wks');
    let was = '',
      asked = false,
      seen = calm;
    // ترتيب كل عمود غير جاره، عشان ما يمر نفس العمل جنب نفسه.
    // كل عمود نسختين ورا بعض، ونسخة وحدة أطول من الشاشة، فالإعادة ما تبان
    const build = () => {
      if (!asked) return;
      const n = roomy.matches ? 5 : 3,
        W = box.clientWidth,
        H = box.clientHeight;
      if (!W || was == [n, W, H]) return;
      was = '' + [n, W, H];
      const c = (W - GAP * (n + 1)) / n;
      w.innerHTML = Array.from({ length: n }, (_, i) => {
        const l = [];
        for (let h = 0, j = (i * 4 + (i > 2 ? 2 : 0)) % TILE.length; h < H; j = (j + (i % 2 ? 7 : 1)) % TILE.length) {
          l.push(`<img src="${IMG.replace('about', 'end')}${j + 1}.webp" width="320" height="${TILE[j]}" alt="" decoding="sync" draggable="false">`);
          h += (c * TILE[j]) / 320 + GAP;
        }
        return `<div style="--s:${[30, 34, 27, 32, 29][i]}s">${l.join('').repeat(calm ? 1 : 2)}</div>`;
      }).join('');
    };
    const load = () => {
      asked = true;
      build();
    };
    // تمشي بس والصفحة قدام الزائر
    const run = () => w.classList.toggle('go', seen && !calm && !document.hidden && box.classList.contains('a-play'));
    addEventListener('resize', build);
    if (calm)
      new IntersectionObserver((e, o) => e.at(-1).isIntersecting && (o.disconnect(), load()), { rootMargin: '600px 0px' }).observe(END);
    else {
      document.addEventListener('visibilitychange', run);
      new MutationObserver(run).observe(box, { attributeFilter: ['class'] });
      const io = new IntersectionObserver((e) => ((seen = e.at(-1).isIntersecting), run()));
      // nap يناديها لما تتغطى الرئيسية بصفحة قسم
      COV.io({ observe: (x) => io.observe(x), disconnect: () => (io.disconnect(), (seen = false), run()) }, V);
    }
    return { load };
  })();

  // mag.js ينادي هذا: الصفحة i ظهر كلامها أو راح
  const seen = [],
    late = [];
  const team = A.findIndex((b) => b && b.classList.contains('abv-p3'));
  const last = N.length - 1,
    BTN = END.querySelector('.cta'),
    duo = [END, A[last]];
  // ===== الخروج للمهارات: الصفحة تطلع مثل السحب العادي، والشعار يسافر فوقها لين يوقف على ورقة «الشعارات» =====
  // الرحلة كلها من مكان الصفحة: p من 0 (صفحة الختام) إلى 1 (المهارات). الزر يحرك الصفحة بس، فالسحب والزر نفس الطريق ونفس النهاية
  const TRIP = calm ? null : (() => {
    const SK = $('skills'),
      CARD = $('sk').firstElementChild,
      ICON = CARD.querySelector('path.f'),
      nmk = A[last].querySelector('.nmk'),
      home = nmk.parentNode,
      gate = END.querySelector('.gate'),
      pcs = [...nmk.querySelectorAll('.pc')],
      END_H = 34, // ارتفاع الشعار لما ينزل
      TIME = 1100,
      ease = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2),
      soft = (v) => ((v = Math.min(1, Math.max(0, v))), v * v * (3 - 2 * v)),
      sky = document.createElement('div');
    sky.className = 'trip';
    sky.setAttribute('aria-hidden', 'true');
    document.body.append(sky);
    // حدود الشعار داخل رسمته (54 في 66)
    const pt = MARK.flatMap((m) => m.match(/[\d.]+ [\d.]+(?=[A-Z])/g).map((q) => q.split(' ').map(Number))),
      [xs, ys] = [0, 1].map((j) => pt.map((q) => q[j])),
      box = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)],
      mid = [(box[0] + box[1]) / 2 - 37, (box[2] + box[3]) / 2 - 53],
      tall = box[3] - box[2];
    let fly = false, // الشعار نفسه طلع من صفحته وصار فوق الموقع
      down = false, // نزل وذاب في الورقة
      busy = null; // الزر يحرك الصفحة الآن
    const land = (v) => {
      down = v;
      nmk.classList.toggle('in', v);
      CARD.classList.toggle('await', !v);
    };
    const back = () => {
      if (!fly) return;
      fly = down = false;
      CARD.classList.remove('await');
      nmk.classList.remove('in');
      nmk.style.cssText = nmk.dataset.css;
      pcs.forEach((e) => (e.style.transform = ''));
      home.append(nmk);
      if (!busy) R.classList.remove('sf'); // رجع لآخر صفحة، فنقاط التوقف تمسكه عليها
    };
    const glow = () => {
      const e = document.createElement('b');
      e.className = 'lit';
      CARD.append(e);
      e.animate({ opacity: [0, 1, 0] }, { duration: 600, easing: 'ease-in-out' }).finished.finally(() => e.remove());
    };
    const move = () => {
      if (COV.on) return;
      const g = L.offsetHeight,
        gone = g - V.getBoundingClientRect().bottom, // كم طلعت صفحة الختام
        far = SK.getBoundingClientRect().top + gone,
        p = gone / far;
      if (gone < 0.5) return back();
      // اللي يوصل المهارات من القائمة ما يمر عليه الشعار
      if (!fly && p > 0.96) return;
      const b = gate.getBoundingClientRect(),
        l = L.getBoundingClientRect(),
        i = ICON.getBoundingClientRect(),
        k = b.height / 66,
        // من مكانه في الصفحة، إلى مكان رسمة الورقة لما توقف المهارات
        x0 = b.left + mid[0] * k,
        y0 = b.top - l.top + mid[1] * k,
        x1 = i.left + i.width / 2,
        y1 = i.top + i.height / 2 - (1 - p) * far;
      if (!fly) {
        fly = true;
        nmk.dataset.css = nmk.style.cssText;
        nmk.classList.add('still');
        // راجع من تحت: يطلع من الورقة بنعومة
        if (p > 0.5) land(true);
        sky.append(nmk);
        nmk.getBoundingClientRect();
        land(false);
      } else if (!down && p >= 0.99) {
        land(true);
        if (p < 1.25) glow();
      } else if (down && p < 0.96) land(false);
      if (p < 0.3) $('sk').dispatchEvent(new CustomEvent('front', { detail: 0 })); // ورقة الشعارات فوق
      const q = Math.min(1, p),
        s = Math.pow(END_H / (tall * k), q),
        x = x0 + (x1 - x0) * q + (ar() ? -1 : 1) * Math.min(innerWidth * 0.2, 170) * Math.sin(Math.PI * q),
        y = p < 1 ? y0 + (y1 - y0) * q : i.top + i.height / 2,
        o = soft(q * 3) * (1 - soft((q - 1 / 3) / 0.45));
      nmk.style.width = 54 * k + 'px';
      nmk.style.height = 66 * k + 'px';
      nmk.style.transform = `translate(${(x - mid[0] * k * s).toFixed(2)}px,${(y - mid[1] * k * s).toFixed(2)}px) scale(${s.toFixed(4)})`;
      pcs.forEach((e, j) => {
        const [, a, c, r] = CUT[j],
          d = (8 * o) / Math.hypot(a, c);
        e.style.transform = o ? `translate(${(a * d).toFixed(2)}px,${(c * d).toFixed(2)}px) rotate(${(r * 0.6 * o).toFixed(2)}deg)` : '';
      });
    };
    const stop = () => {
      if (!busy) return;
      busy.abort();
      busy = null;
      R.classList.remove('ex');
    };
    // الزائر لمس أو مرر: الصفحة ترجع ليده على طول، والشعار يكمل مع تمريره
    const yours = (e) => {
      if (/^(touchstart|pointerdown)$/.test(e.type) && !e.target.closest?.('.bar,#dk')) return; // ضغطة ثانية بدون سحب
      if (e.type == 'keydown' && /^(Tab|Enter| |Shift|Control|Alt|Meta)$/.test(e.key)) return;
      R.classList.add('sf'); // بدون ما ترجعه نقاط التوقف
      stop();
    };
    const go = () => {
      if (busy) return;
      dispatchEvent(new Event('halt')); // main.js يوقف أي تمرير شغال
      const me = (busy = new AbortController()),
        from = scrollY,
        t0 = performance.now();
      R.classList.add('ex'); // نقاط التوقف ترتاح لين نوصل
      for (const k of ['touchstart', 'touchmove', 'pointerdown', 'wheel', 'keydown', 'halt']) addEventListener(k, yours, { capture: true, passive: true, signal: me.signal });
      // الصفحة تتحرك تحت الإصبع، فالضغطات المكررة ما تفتح شي ثاني
      addEventListener('click', (e) => !e.target.closest?.('.bar,#dk') && (e.preventDefault(), e.stopImmediatePropagation()), { capture: true, signal: me.signal });
      const run = (n) => {
        if (busy != me) return;
        const u = Math.min(1, Math.max(0, (n - t0) / TIME)),
          to = scrollY + SK.getBoundingClientRect().top;
        scrollTo({ top: from + (to - from) * ease(u), behavior: 'instant' });
        move();
        if (u < 1) return requestAnimationFrame(run);
        stop();
        history.replaceState(null, '', '#skills');
        SK.tabIndex = -1;
        SK.focus({ preventScroll: true });
      };
      requestAnimationFrame(run);
    };
    for (const k of ['scroll', 'resize', 'lang']) addEventListener(k, move, { passive: true });
    // still: الشعار كامل بدون ما ينرسم من جديد، لين يروح الزائر لصفحة ثانية
    return { go, redo: () => nmk.classList.remove('still') };
  })();
  if (TRIP)
    BTN.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      e.stopPropagation();
      TRIP.go();
    });
  for (const e of [END.querySelector('.gate'), A[last].querySelector('.nmk')]) e.addEventListener('click', () => BTN.click());
  // لما يطلع القسم من الشاشة يرتاح الختام
  if (!calm)
    COV.io(new IntersectionObserver((e) => {
      const v = e.at(-1).isIntersecting;
      duo.forEach((x) => x.classList.toggle('a-play', v && !!seen[last]));
    }), V);
  const show = (i, v) => {
    if (seen[i] === v) return;
    seen[i] = v;
    if (i >= last - 1 && v) WALL.load();
    clearTimeout(late[i]);
    const e = [N[i], A[i]].filter(Boolean);
    A[i]?.classList.toggle('on', v);
    if (i == half) Y.classList.toggle('half', v);
    if (i == team) Y.classList.toggle('craft', v);
    if (v) e.forEach((x) => x.classList.add('a-play'));
    else
      late[i] = setTimeout(() => {
        e.forEach((x) => x.classList.remove('a-play'));
        if (i == last) TRIP?.redo();
      }, 420);
  };
  // fast: صفحات دخولها أسرع، ما ينتظر الكلام فيها نبيل
  // page: رقم صفحة الأفكار لو هي بتصميم الجوال، وإلا 0
  // crew: رقم صفحة الفريق والمكان المحجوز لنبيل فيها
  return { show, crew: () => (CREW ? [N.indexOf(CREW), CREW.querySelector('.tri')] : null), page: () => (TINY && phone.matches ? N.indexOf(TINY) + 1 : 0), fast: (i) => i == N.length || (TINY && phone.matches && i == N.indexOf(TINY) + 1) };
})();
