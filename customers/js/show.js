// محرك عرض الأقسام: التمرير يحرك المشهد، وكل قسم له عالمه من worlds.js. القسم الجديد من اللوحة ياخذ عالم «الكتاب» المكتوب هنا.
// مع «تقليل الحركة» يظهر العرض الهادي من cases.js بدل هذا
const SHOW = (() => {
  const PG = $('pg'),
    RATIO = 2400 / 1697,
    ss = (a, b, x) => ((x = Math.min(1, Math.max(0, (x - a) / (b - a)))), x * x * (3 - 2 * x)),
    out = (x) => WORLDS.E(x),
    mix = (a, b, t) => a + (b - a) * t,
    HOLD = 0.16, // نصف مدة ثبات المشروع
    START = -1, // افتتاحية القسم
    MAX = { board: 4, strip: 5, feed: 6, collage: 6, lineup: 5, fan: 5, duo: 2, solo: 1 };
  // أوجه شعار نبيل الخمسة (من 100)، والتكبير من داخل الوجه الأوسط
  const MARK = [
      [8.6, 9, 85.3, 9, 53.8, 48.6],
      [97.7, 0, 98.9, 0.4, 74.9, 96.8, 74, 96.8, 57, 51.4],
      [98.3, 19.4, 99.8, 19.6, 100, 89, 86.8, 100, 79, 100, 79, 94.7],
      [7.1, 13.9, 9.5, 14.5, 53.2, 51, 69.8, 96, 33.3, 61.9],
      [0.3, 13.9, 2.7, 13.9, 29.7, 62.3, 0.3, 97.3],
    ],
    EYE = [45, 58];
  // أماكن القطع على مساحة 1×1: [وسط س، وسط ص، عرض، ارتفاع]. الأكبر للقطعة الأهم
  const PLACE = {
    1: [[[0.5, 0.5, 1, 1]]],
    2: [[[0.27, 0.47, 0.48, 0.94], [0.76, 0.55, 0.44, 0.82]]],
    3: [
      [[0.5, 0.5, 0.4, 1], [0.15, 0.62, 0.27, 0.72], [0.85, 0.4, 0.27, 0.72]],
      [[0.26, 0.5, 0.48, 1], [0.66, 0.36, 0.28, 0.7], [0.88, 0.7, 0.24, 0.6]],
    ],
    4: [
      [[0.42, 0.54, 0.32, 0.92], [0.13, 0.4, 0.25, 0.7], [0.72, 0.3, 0.24, 0.58], [0.88, 0.75, 0.24, 0.5]],
      [[0.24, 0.5, 0.46, 1], [0.61, 0.27, 0.24, 0.52], [0.63, 0.8, 0.22, 0.4], [0.88, 0.5, 0.24, 0.72]],
    ],
    5: [
      [[0.5, 0.5, 0.32, 1], [0.2, 0.27, 0.23, 0.52], [0.8, 0.75, 0.24, 0.5], [0.8, 0.22, 0.2, 0.42], [0.16, 0.79, 0.2, 0.42]],
      [[0.62, 0.55, 0.28, 0.9], [0.13, 0.6, 0.25, 0.72], [0.89, 0.37, 0.22, 0.64], [0.37, 0.31, 0.21, 0.56], [0.38, 0.82, 0.17, 0.34]],
    ],
    6: [
      [[0.5, 0.52, 0.28, 0.96], [0.25, 0.27, 0.21, 0.52], [0.78, 0.74, 0.23, 0.5], [0.1, 0.62, 0.17, 0.56], [0.75, 0.23, 0.19, 0.42], [0.28, 0.79, 0.17, 0.38]],
      [[0.23, 0.54, 0.28, 0.92], [0.53, 0.3, 0.24, 0.6], [0.88, 0.62, 0.22, 0.7], [0.51, 0.82, 0.18, 0.34], [0.71, 0.62, 0.13, 0.4], [0.75, 0.2, 0.18, 0.38]],
    ],
    board: [[[0.34, 0.5, 0.68, 1], [0.82, 0.18, 0.26, 0.34], [0.89, 0.52, 0.26, 0.34], [0.79, 0.85, 0.26, 0.34]]],
    strip: [[[0.5, 0.5, 0.26, 1], [0.275, 0.55, 0.21, 0.84], [0.725, 0.55, 0.21, 0.84], [0.08, 0.61, 0.17, 0.68], [0.92, 0.61, 0.17, 0.68]]],
    wide: [[[0.31, 0.32, 0.6, 0.62], [0.76, 0.3, 0.36, 0.5], [0.24, 0.83, 0.4, 0.34], [0.68, 0.79, 0.46, 0.42]]],
    // الجوال
    m1: [[[0.5, 0.5, 1, 1]]],
    m2: [[[0.4, 0.29, 0.8, 0.56], [0.62, 0.79, 0.76, 0.42]]],
    m3: [[[0.4, 0.31, 0.78, 0.6], [0.76, 0.81, 0.48, 0.36], [0.23, 0.82, 0.44, 0.34]]],
    m4: [[[0.34, 0.31, 0.68, 0.58], [0.72, 0.79, 0.56, 0.42], [0.84, 0.26, 0.32, 0.4], [0.2, 0.82, 0.4, 0.34]]],
    mboard: [[[0.5, 0.36, 1, 0.7], [0.17, 0.86, 0.32, 0.28], [0.5, 0.86, 0.32, 0.28], [0.83, 0.86, 0.32, 0.28]]],
  };
  let W = [],
    sec = 0,
    N = 0,
    box = null,
    view = null,
    Sc = [],
    VW = 0,
    H = 0,
    L = 1,
    end = 0,
    p = START,
    v = 0,
    tp = START,
    q = 0, // موقع التمرير بوحدات المشاهد (ناعم)، و tq المطلوب
    tq = 0,
    U = [], // بداية كل مشروع
    D = [], // طول الوقفات داخله
    K = [], // عدد الوقفات
    ST = [], // كل الوقفات بالترتيب: كل مشروع، والتصاميم اللي داخله
    arr = null, // شريط التنقل المشترك (HINT.dock)
    parts = 0, // كم لون فيه
    aim = 0, // الوقفة اللي طلبها آخر سهم، ومتى
    aimT = -1e9,
    hand = false, // آخر تمرير من يد الزائر، مش من الأسهم
    alone = 0, // كم عمل نزله الزائر لحاله
    low_ = 0, // المساحة المحجوزة لشريط التنقل من تحت
    wn = 'book',
    Wd = null,
    ss_ = null,
    hr = null,
    snap = false,
    gl = null, // انتقال جاري لمشروع
    top0 = 0,
    sy = 0, // موقع التمرير، ينقرأ مرة وحدة قبل ما يتحرك شي
    jobs = 0,
    raf = 0,
    last = 0,
    dir = 1,
    idle = 0,
    mx = 0,
    my = 0,
    cx = 0,
    cy = 0,
    held = false,
    tilt = new Map(),
    now = -1,
    ink_ = -2;
  const phone = () => VW <= 760 && !flat.matches;
  // الأجهزة البطيئة والجوالات: مشاهد أقل جاهزة في الذاكرة. الشكل والحركة ما يتغيرون
  let slow = 0,
    light = false;
  const few = () => light || phone();
  const on = () => !calm && CSS.supports('clip-path', 'path("M0 0Z")');
  // أكبر خط يملأ مكانه. الحساب على لوحة رسم، بدون ما تنحسب الصفحة
  const cv = document.createElement('canvas').getContext('2d');
  let fam = '';
  const seenW = new Map();
  const wide = (s, font) => {
    const k = font + fam + s;
    let w = seenW.get(k);
    if (w === undefined) (cv.font = font + ' ' + fam), seenW.set(k, (w = cv.measureText(s).width));
    return w;
  };
  const fit = (words, sub, nw, T, under, m, max, mid) => {
    const sf = Math.max(16, Math.min(21, VW * 0.013)),
      tight = ar() ? 0 : 0.035,
      lh = ar() ? 1.42 : 1.08,
      sw = sub ? wide(sub, `400 ${sf}px`) : 0,
      bw = wide(tr('افتح التصميم', 'Open project'), '700 17px') + 50,
      room = under ? T.w : Math.min(T.w, 340),
      mh = under ? 12 + 56 + (sub ? Math.ceil((sw * 1.04) / room) * sf * 1.55 + 12 : 0) + (nw ? 44 : 0) : 0,
      W = under ? T.w : T.w - VW * 0.03 - Math.min(340, Math.max(sw + 2, bw)),
      ws = words.map((x) => wide(x, '700 100px') / 100 - x.length * tight),
      sp = wide(' ', '700 100px') / 100 - tight;
    let fs = Math.min(m ? 84 : max, VW * 0.2);
    for (; fs > 26; fs *= 0.97) {
      let n = 1,
        x = 0;
      for (const w of ws) {
        if (x && x + sp + w > (W / fs) * 0.98) (n++, (x = w));
        else x += (x ? sp : 0) + w;
      }
      if (n * lh * fs + (mid ? 54 : mh) <= T.h + (mid ? H * 0.06 : 0) && Math.max(...ws) * fs <= W * 0.98) break;
    }
    return +fs.toFixed(1);
  };
  // القطع اللي تظهر في المشهد: كلها في العوالم اللي تمر على القطع، والمختارة في الباقي
  const pick = (w) => {
    const o = CASES.look(w),
      all = CASES.pieces(w),
      sel = o.s ? o.s.map((k) => all[k]).filter(Boolean) : all;
    if (Wd?.front && o.k == 'wall') return Wd.front(all);
    if (Wd?.all) return [...sel, ...all.filter((q) => !sel.includes(q))].slice(0, Wd.max ? Wd.max(phone()) : 9);
    const n = Wd?.max ? Wd.max(phone()) : MAX[o.k] || 6;
    if (Wd?.order) return [...sel, ...all.filter((q) => !sel.includes(q))].slice(0, n);
    return sel.slice(0, phone() ? Math.min(4, n) : n);
  };
  // ===== بناء مشهد =====
  const make = (i) => {
    const w = W[i],
      o = CASES.look(w),
      all = CASES.pieces(w),
      isWall = o.k == 'wall' && wn == 'drum',
      front = pick(w),
      back = isWall ? all.filter((q) => q.g == 1) : [],
      paint = CASES.paint(o.bg),
      page = Wd || front[0].free ? null : front[0].im;
    const bg = document.createElement('i');
    bg.className = 'sh-bg';
    bg.style.cssText = paint;
    const el = document.createElement('div');
    el.className = `sh-s w-${wn}` + (isWall ? ' sh-wall' : '');
    el.style.cssText = paint;
    el.dataset.w = i;
    // ===== القياسات =====
    const m = phone(),
      pad = Math.max(16, VW * 0.044),
      low = H < 500,
      // شريط التنقل السفلي ما يغطي العنوان ولا زره ولا التصميم: المشهد يرتفع عنه بالقدر الناقص بس
      up = low_ && Math.max(0, m ? low_ - 20 - H * 0.03 : low_ - H * 0.01),
      foot = low_ && Math.max(0, low_ - 34),
      v = m ? 0 : low ? 1 : Wd ? Wd.T : i % 3, // مكان العنوان: تحت، جنب، فوق
      T = m
        ? { l: pad, t: Wd?.stack ? 84 : H * 0.7 - up, w: VW - 2 * pad, h: H * (Wd?.stack ? 0.24 : 0.27) }
        : v == 1
          ? { l: ar() ? VW - pad - VW * 0.28 : pad, t: 84, w: VW * 0.28, h: H - 84 - (low_ && VW < 980 ? low_ : 40) }
          : Wd?.stack
            ? { l: ar() ? VW * 0.36 : pad, t: 96, w: VW * 0.64 - pad, h: H * 0.3 }
            : { l: pad, t: v ? 84 : H * 0.755 - up, w: VW - 2 * pad, h: H * 0.21 },
      A = m
        ? { x: 14, y: 74, w: VW - 28, h: H * 0.68 - 74 - up }
        : v == 1
          ? { x: ar() ? pad : pad + VW * 0.31, y: 78, w: VW - 2 * pad - VW * 0.31, h: H - 78 - 34 - foot }
          : { x: pad, y: v ? 84 + H * 0.235 : 78, w: VW - 2 * pad, h: v ? H - (84 + H * 0.235) - 34 - foot : H * 0.73 - 78 - up };
    const n = front.length,
      wide = front.reduce((a, q) => a + q.ar, 0) / n > 1.5,
      set = PLACE[m ? (o.k == 'board' && n == 4 ? 'mboard' : 'm' + n) : o.k == 'board' && n == 4 ? 'board' : o.k == 'strip' && n == 5 && !wide ? 'strip' : wide && n == 4 ? 'wide' : n] || PLACE[1],
      slots = isWall ? null : set[((i / 3) | 0) % set.length],
      flip = i % 2 == 1;
    const Pw = m ? VW * 0.9 : Math.min(VW * 0.62, (H - 130) * RATIO);
    const cap = (q) => Math.min(CASES.native(q) * 1.15, CASES.native(q) / (0.6 * (devicePixelRatio || 1))),
      geo = { VW, H, m, low, pad, A, T, cap, rtl: ar(), sd: ar() ? 1 : -1 },
      own = Wd?.lay?.(front, geo);
    const put = [];
    // ما فيه تصميم يغطي تصميم: اللي يتداخل مع اللي قبله يصغر شوي
    const hits = (x, y, w, h) => put.some((o) => Math.abs(o.x - x) < (o.w + w) / 2 + 10 && Math.abs(o.y - y) < (o.h + h) / 2 + 10);
    const Q = front.map((q, k) => {
      let x, y, pw, z = 0;
      if (own) ({ x, y, w: pw } = own[k]);
      else {
        const s = slots[k],
          sx = flip ? 1 - s[0] : s[0];
        // القطعة كاملة داخل مكانها، وما تكبر فوق دقتها الأصلية
        pw = Math.min(s[2] * A.w, s[3] * A.h * q.ar, cap(q)) * (Wd?.print ? 0.9 : 1);
        const X = A.x + sx * A.w,
          Y = A.y + s[1] * A.h,
          full = pw;
        for (;;) {
          const ph = pw / q.ar;
          x = Math.min(A.x + A.w - pw / 2, Math.max(A.x + pw / 2, X)) - VW / 2;
          y = Math.min(A.y + A.h - ph / 2, Math.max(A.y + ph / 2, Y)) - H / 2;
          if (!hits(x, y, pw, ph) || pw < full * 0.55) break;
          pw *= 0.96;
        }
        put.push({ x, y, w: pw, h: pw / q.ar });
      }
      // مقاسات زوجية: حواف القطعة تجي على بكسل كامل فتبقى حادة
      pw = Math.max(2, Math.round(pw / 2) * 2);
      const ph = Math.max(2, Math.round(pw / q.ar / 2) * 2);
      const e = document.createElement('div');
      e.className = 'sh-p';
      e.style.cssText = `width:${pw}px;height:${ph}px;margin:${-ph / 2}px 0 0 ${-pw / 2}px`;
      e.innerHTML = isWall
        ? `<div class="sh-f">${CASES.pc(q, 'span', '', pw)}${back[k] ? CASES.pc(back[k], 'span', '', pw) : ''}</div>`
        : `<div class="sh-h">${CASES.pc(q, 'span', '', pw)}</div>`;
      // لين تجهز الصورة: لون هادي من لون المشروع بدل صفحة كاملة تتحمل خلف كل قطعة
      if (!isWall) {
        const f = e.querySelector('.cz-p'),
          m = f.firstChild,
          done = () => f.classList.remove('cz-w');
        f.classList.add('cz-w');
        m.addEventListener('load', done, { once: true });
        m.addEventListener('error', done, { once: true });
      }
      const same = q.im == page,
        d = Math.hypot(x, y),
        a = d > 40 ? Math.atan2(y, x) : -1.2 + k;
      return {
        w: pw, h: ph, rz: Wd?.tilt && !m ? Wd.tilt[k % Wd.tilt.length] : 0,
        ...own?.[k],
        ...{ q, e, x, y, pw, z, k, w: pw, h: ph },
        // مكانها على الورقة المطبوعة
        fx: same ? (q.x + q.w / 2 - 0.5) * Pw : x * 0.25,
        fy: same ? ((q.y + q.h / 2 - 0.5) * Pw) / RATIO : H * 0.95,
        fs: same ? (q.w * Pw) / pw : 0.7,
        dx: Math.cos(a),
        dy: Math.sin(a),
        depth: isWall ? 0.25 : 0.35 + ((k * 0.37) % 1) * 0.9,
      };
    });
    const sheet = document.createElement('div');
    sheet.className = 'sh-pg';
    if (page) {
      sheet.style.cssText = `width:${Pw}px;height:${Pw / RATIO}px;margin:${-Pw / RATIO / 2}px 0 0 ${-Pw / 2}px;transform-origin:${ar() ? '100%' : '0'} 50%`;
      sheet.innerHTML = `<img src="${CASES.sheet(page)}" alt="" draggable="false">${Q.filter((s) => s.q.im == page && !s.q.all)
        .map((s) => `<i style="left:${s.q.x * 100}%;top:${s.q.y * 100}%;width:${s.q.w * 100}%;height:${s.q.h * 100}%"></i>`)
        .join('')}`;
    }
    const words = tr(...w.n).split(/\s+/);
    const t = document.createElement('div');
    t.className = `sh-t sh-t${v}${Wd?.center ? ' sh-tc' : Wd?.stack && !m ? ' sh-tk' : ''}`;
    t.style.cssText = `left:${T.l}px;top:${T.t}px;width:${T.w}px;height:${T.h}px`;
    t.innerHTML = `<h4><button type="button" data-w="${i}" aria-label="${CASES.esc(tr(...w.n))}">${words.map((x) => `<span class="sh-w"><span>${x}</span></span>`).join(' ')}</button></h4><div class="sh-m"><span class="sh-w"><span>${w.nw ? NB() : ''}${tr(...w.t) ? `<small>${tr(...w.t)}</small>` : ''}<b class="sh-o" aria-hidden="true">${tr('افتح التصميم', 'Open project')}</b></span></span></div>`;
    el.append(sheet, ...Q.map((s) => s.e), t);
    if (!Wd || Wd.under) view.querySelector('.sh-bgs').append(bg);
    else el.prepend(bg);
    view.querySelector('.sh-ss').append(el);
    t.firstChild.style.fontSize = fit(words, tr(...w.t), w.nw, T, v == 1 || m || !!Wd?.stack, m, v == 1 ? 150 : Wd?.big ? 300 : 210, !!Wd?.center && !m) + 'px';
    if (isWall) for (const s of Q) s.f = s.e.firstChild;
    const sc = { i, el, bg, Q, sheet, page, look: o, T, h: t.firstChild, t: 0, wall: isWall, W: [...t.querySelectorAll('.sh-w > span')], btn: t.firstChild.firstChild, w: Pw };
    Wd?.dress?.(sc, geo);
    sc.geo = geo;
    return sc;
  };
  // ===== رسم المشهد حسب التمرير =====
  const mark = (g, VW_ = VW, H_ = H) => {
    const s = H_ * 0.0034 * Math.exp(mix(-2.6, 4.7, g)),
      a = (1 - g) * 0.7,
      c = Math.cos(a),
      n = Math.sin(a);
    return MARK.map((f) => {
      let d = '';
      for (let i = 0; i < f.length; i += 2) {
        const x = (f[i] - EYE[0]) * s * 0.92,
          y = (f[i + 1] - EYE[1]) * s;
        d += (i ? 'L' : 'M') + (VW_ / 2 + x * c - y * n).toFixed(1) + ' ' + (H_ / 2 + x * n + y * c).toFixed(1);
      }
      return d + 'Z';
    }).join('');
  };
  const X = { time: 0, mark };
  const words = (s, a, b) =>
    s.W.forEach((e, k) => {
      const o = WORLDS.E(a, 0.6 + Math.min(0.1, k * 0.03), 0.9 + Math.min(0.1, k * 0.03)),
        x = WORLDS.E(b - Math.min(0.06, k * 0.02), 0, 0.3),
        t = `translateY(${((1 - o) * 125 - x * 125).toFixed(1)}%)`;
      if (e._t != t) e.style.transform = e._t = t;
    });
  const draw = (s) => {
    const i = s.i,
      a = i ? Math.min(1, Math.max(0, (p - (i - 1) - HOLD) / (1 - 2 * HOLD))) : Math.min(1, Math.max(0, (p + 1 - 0.02) / (0.98 - HOLD))),
      b = i == N - 1 ? 0 : Math.min(1, Math.max(0, (p - i - HOLD) / (1 - 2 * HOLD))),
      cov = Wd ? Wd.cov || 0.6 : 0.56,
      vis = a > (Wd ? 0 : 0.04) && b < cov;
    const live = Math.abs(p - i) < 0.34;
    if (s.live != live) s.el.inert = !(s.live = live);
    const under = !Wd || Wd.under,
      bgv = a > 0 && b < cov;
    if (under && s.bgv !== bgv) s.bg.style.display = (s.bgv = bgv) ? '' : 'none';
    // الجيران واقفين تحت حد الشاشة جاهزين ومرسومين، فما فيه تقطيع لما يدخلون
    const st = vis ? 2 : Math.abs(i - p) < (few() ? 1.25 : 1.7) ? 1 : 0;
    if (s.st !== st) {
      s.st = st;
      s.el.style.display = st ? '' : 'none';
      s.el.style.transform = st == 1 ? `translate3d(0,${Math.round(H * 1.02)}px,0)` : '';
      s.el._t = '';
      if (st == 1) {
        s.low = null;
        s.sheet.style.display = s.page ? '' : 'none';
        s.sheet.style.transform = 'none';
        for (const q of s.Q) {
          q.e.style.transform = `translate3d(${q.x}px,${q.y}px,0)`;
          q.e.style.opacity = q.e.style.visibility = '';
          q.t = q.o = q.on = undefined;
        }
      }
    }
    if (!vis) return;
    s.t = s.fake ? s.ft : i < p ? K[i] : i > p + 1e-6 ? 0 : D[i] ? Math.min(K[i], Math.max(0, ((q - U[i]) / D[i]) * K[i])) : 0;
    if (Wd) {
      for (const e of s.Q) e.snap = snap;
      Object.assign(X, s.geo, { cx, cy, drift: p - i, hr });
      Wd.draw(s, X, a, b);
      return words(s, a, b);
    }
    const g = Math.min(1, Math.max(0, (a - 0.04) / 0.5));
    s.bg.style.clipPath = g < 1 ? `path("${mark(WORLDS.E(g))}")` : '';
    // الورقة تنقلب من جهة كعب الكتاب، وبعد ما تفرغ تسقط
    const turn = out((a - 0.2) / 0.36),
      fall = ss(0.62, 1, a),
      sd = ar() ? 1 : -1;
    s.sheet.style.display = s.page && a > 0.2 && fall < 1 ? '' : 'none';
    s.sheet.style.transform = `translate3d(0,${fall * H * 1.05}px,0) rotateX(${fall * 68}deg) rotateY(${sd * (1 - turn) * 104}deg) scale(${mix(0.86, 1, turn) * (1 - fall * 0.25)})`;
    const lifted = a > 0.57;
    if (s.lifted != lifted) s.el.classList.toggle('sh-up', (s.lifted = lifted));
    // قبل ما ترتفع: القطع في مكانها على الورقة وما تنشاف، فكرت الشاشة يرسمها بدري وما يتقطع الارتفاع
    if (s.low !== !lifted) {
      s.low = !lifted;
      for (const q of s.Q) {
        q.e.style.opacity = lifted ? '' : 0.005;
        if (!lifted) q.e.style.transform = `translate3d(${q.fx.toFixed(1)}px,${q.fy.toFixed(1)}px,0) scale(${q.fs.toFixed(4)})`;
      }
    }
    const n = s.Q.length,
      drift = (p - i) * H * 0.1;
    if (lifted) for (const q of s.Q) {
      const st = 0.57 + 0.17 * (q.k / Math.max(1, n - 1 || 1)),
        e = out((a - st) / 0.26),
        up = Math.sin(Math.PI * Math.min(1, Math.max(0, (a - st) / 0.24))),
        u = Math.min(1, Math.max(0, (b - 0.012 * Math.min(8, q.k)) / 0.46)),
        f = u * u * (1.6 - 0.6 * u),
        R = Math.hypot(VW, H) / 2 + q.pw * 1.35,
        k = q.depth,
        x = mix(q.fx, q.x, e) + q.dx * f * R - cx * k * 26 * e,
        y = mix(q.fy, q.y, e) + q.dy * f * R - cy * k * 18 * e - drift * k * e,
        z = mix(q.fs, 1, e) * (1 + up * 0.1 + f * 1.3);
      q.e.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${(q.z * e).toFixed(1)}px) rotateX(${(up * -20 + q.dy * f * 46).toFixed(2)}deg) rotateY(${(up * 16 * (q.k % 2 ? 1 : -1) - q.dx * f * 58).toFixed(2)}deg) scale(${z.toFixed(4)})`;
    }
    words(s, a, b);
  };
  const kill = (i) => {
    Sc[i].el.remove();
    Sc[i].bg.remove();
    delete Sc[i];
    now = -1;
  };
  const build = (i) => {
    const s = (Sc[i] = make(i));
    // اللي بعده فوق اللي قبله
    s.el.style.zIndex = i;
    if (!Wd || Wd.under) s.bg.style.zIndex = i;
    s.el.style.display = 'none';
    if (!Wd || Wd.under) s.bg.style.display = 'none';
    // فك ضغط الصور قبل ما تظهر، حتى ما يتقطع التمرير
    for (const m of s.el.querySelectorAll('img')) m.decode?.().catch(() => {});
  };
  const idleRun = window.requestIdleCallback ? (f) => requestIdleCallback(f, { timeout: 260 }) : (f) => setTimeout(f, 40);
  const ahead = () => {
    const c = Math.min(N - 1, Math.max(0, Math.round(p))),
      // القادم حسب اتجاه الزائر أول
      i = (few() ? [c, c + dir, c - dir] : [c, c + dir, c - dir, c + 2 * dir, c - 2 * dir]).find((x) => x >= 0 && x < N && !Sc[x]);
    if (i === undefined || gl) return;
    const my = box;
    // وقت فتح القسم ما نبني شي، حتى تبقى الفتحة ناعمة
    if (!$('pr').hidden && p < -0.985) {
      jobs = 1;
      setTimeout(() => {
        jobs = 0;
        if (box == my && my.isConnected && !jobs) ahead();
      }, 160);
      return;
    }
    jobs = 1;
    idleRun(() => {
      jobs = 0;
      if (box != my || !my.isConnected) return;
      // وقت الحركة ما ينبني إلا المشهد اللي بيدخل الآن
      if (Math.abs(v) > 0.05 && i != Math.round(p) && Math.abs(i - p) > 0.9) {
        jobs = 1;
        setTimeout(() => {
          jobs = 0;
          if (box == my && my.isConnected) ahead();
        }, 90);
        return;
      }
      // قياس الكلام في خطوة، وبناء المشهد في اللي بعدها
      if (!Sc[i] && !W[i].fit) {
        W[i].fit = 1;
        for (const x of tr(...W[i].n).split(/\s+/)) wide(x, '700 100px');
        ahead();
        return;
      }
      if (!Sc[i]) {
        build(i);
        go();
      } else ahead();
    });
  };
  const near = () => {
    const c = Math.min(N - 1, Math.max(0, Math.round(p)));
    // المطلوب الآن ينبني حالاً، والجيران ينبنون واحد واحد وقت الفراغ
    if (p > -0.985)
      for (const i of [c, Math.ceil(p - HOLD)]) if (i >= 0 && i < N && !Sc[i]) build(i);
    if (!jobs) ahead();
    Sc.forEach((s, i) => {
      if (s && Math.abs(i - c) > (few() ? 2 : 3)) kill(i);
    });
    const ic = p < -0.62 ? -1 : c;
    if (ic != ink_) {
      ink_ = ic;
      view.classList.toggle('sh-pre', ic < 0);
      PG.querySelector('.pb')?.style.setProperty('--shi', ic < 0 ? 'var(--c)' : CASES.paint(CASES.look(W[c]).bg).split('--ci:')[1] || '#fff');
    }
    if (c != now) {
      if (hand && now >= 0 && c > now && (alone += c - now) >= 3) HINT.past();
      now = c;
      view.querySelectorAll('.sh-n button').forEach((b, i) => (i == c ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
      view.style.cssText = `height:${H}px;${CASES.paint(CASES.look(W[c]).bg)}`;
    }
  };
  const boxY = () => top0 - (gl ? gl.y : sy);
  const paintAll = () => {
    // شريط القسم يصير شفاف فوق المشاهد
    const on = boxY() + box.h - H > 50,
      // الفهرس يصعد من تحت بعد آخر وقفة، والشريط يترك له مكانه
      stage = boxY() + box.h - H > H - 60;
    near();
    // رسمة الافتتاحية تطفو وهي ساكنة قدام الزائر بس
    const away = p > START + 0.004;
    if (hr && hr.off !== away) hr.classList.toggle('off', (hr.off = away));
    if (on != box.on) box.classList.toggle('sh-top', (box.on = on));
    arrows(stage && p >= -0.3 && ST.length > 1);
    for (const s of Sc) if (s) draw(s);
    // افتتاحية القسم تتراجع بعمق والمشروع الأول يدخل فوقها
    if (hr) {
      const a = Math.min(1, Math.max(0, p + 1)),
        v = a < 0.9;
      if (hr.v !== v) hr.style.visibility = (hr.v = v) ? '' : 'hidden';
      if (v && hr.a !== a) {
        hr.a = a;
        const e = WORLDS.E(a, -0.35, 0.9) - WORLDS.E(0, -0.35, 0.9);
        hr.M.style.transform = a ? `scale(${(1 + e * 0.35).toFixed(4)})` : '';
        hr.A.style.transform = a ? `translate3d(0,${(-e * H * 0.05).toFixed(1)}px,0) scale(${(1 + e * 0.22).toFixed(4)})` : '';
        hr.X.style.transform = a ? `translate3d(0,${(-e * H * 0.16).toFixed(1)}px,0)` : '';
      }
    }
    // آخر مشروع يرجع للخلف والفهرس يصعد فوقه
    const r = Math.min(1, Math.max(0, ((q - U[N - 1] - D[N - 1]) * L) / H)),
      t = r ? `translate3d(0,${(-r * H * 0.1).toFixed(1)}px,0) scale(${(1 - r * 0.08).toFixed(4)})` : '';
    if (ss_._t != t) ss_.style.transform = ss_._t = t;
  };
  // نابض بدون ارتداد: يبدأ بنعومة ويوقف بنعومة، ويكمل بسرعة الزائر الحالية
  const spring = (x, v, to, w, ms) => {
    const t = ms / 1000,
      d = x - to,
      k = (v + w * d) * t,
      e = Math.exp(-w * t);
    return [to + (d + k) * e, (v - w * k) * e];
  };
  const stop = () => {
    gl = null;
    for (const s of Sc) if (s?.fake) kill(s.i);
  };
  const glide = (to, w = 4.2) => {
    gl = { y: PG.scrollTop, v: gl ? gl.v : v * L * 0.6, to: Math.round(to), w };
    go();
  };
  // قفزة بعيدة: المشروع الحالي يفتح مباشرة على المطلوب، بدون المرور على اللي بينهم
  const jump = (j) => {
    hand = false;
    if (gl) stop();
    const c = Math.max(0, Math.round(p)),
      s = Sc[c];
    if (Math.abs(j - p) > 1.5 && s && p > -0.3) {
      const n = j > c ? j - 1 : j + 1;
      Sc.forEach((x, i) => x && i != c && kill(i));
      Sc = [];
      s.i = n;
      s.ft = s.t;
      s.fake = true;
      Sc[n] = s;
      now = -1;
      PG.scrollTop = at(n) + (j > c ? D[n] * L : 0);
      read();
      set(tq);
      v = 0;
    }
    glide(at(j), 4);
  };
  // «شوف الأعمال»: سحبة وحدة لأول عمل، ومع «تقليل الحركة» على طول
  const first = () => {
    if (!box?.isConnected) return;
    hand = false;
    if (gl) stop();
    if (!matchMedia('(prefers-reduced-motion:reduce)').matches) return glide(at(0), 9);
    PG.scrollTo({ top: at(0), behavior: 'instant' });
    read();
    set(tq);
    v = 0;
    paintAll();
  };
  // ===== السابق والتالي: على نفس الوقفات ونفس الحركة حق السحب =====
  const NEAR = HOLD + 0.02,
    here = () => {
      const x = ((gl ? gl.to : sy) - top0) / L;
      return ST.find((s) => Math.abs(s - x) < NEAR) ?? x;
    },
    hop = (d) => {
      hand = false;
      off();
      // ضغطات متتابعة: كل ضغطة تصميم، حتى لو الحركة ما خلصت
      const x = performance.now() - aimT < 900 ? ST[aim] : here(),
        i = d > 0 ? ST.findIndex((s) => s > x + 0.01) : ST.findLastIndex((s) => s < x - 0.01);
      if (i < 0) return;
      aim = i;
      aimT = performance.now();
      glide(top0 + ST[i] * L);
    },
    // ضغطة على لون: لأول وقفة في مشروعه أو جزئه
    tap = (k) => {
      aimT = -1e9;
      if (N > 1) return jump(k);
      hand = false;
      off();
      glide(top0 + ST[Math.ceil((k * ST.length) / parts)] * L);
    },
    // تظهر مع التصاميم بس، والسهم يبهت عند أول تصميم وآخر تصميم
    arrows = (show) => {
      if (!arr) return;
      arr.show(show);
      if (!show) return;
      const x = here(),
        k = N > 1 ? Math.min(N - 1, Math.max(0, Math.round(p))) : ST.reduce((b, s, i) => (Math.abs(s - q) < Math.abs(ST[b] - q) ? i : b), 0);
      arr.at(N > 1 ? k : Math.floor((k * parts) / ST.length));
      arr.ends(x <= ST[0] + 0.01, x >= ST.at(-1) - 0.01);
    };
  const frame = (t) => {
    raf = 0;
    if (!box?.isConnected) return;
    const dt = Math.min(50, t - (last || t - 16));
    // قياس سرعة الجهاز نفسه: لو أغلب الإطارات بطيئة يخف عدد المشاهد الجاهزة
    if (!light && last && t - last < 400) {
      slow = Math.max(0, slow + (t - last > 30 ? 1 : -0.5));
      if (slow > 24) light = true;
    }
    last = t;
    if (!gl) sy = PG.scrollTop;
    if (gl) {
      [gl.y, gl.v] = spring(gl.y, gl.v, gl.to, gl.w, dt);
      if (Math.abs(gl.y - gl.to) < 0.6 && Math.abs(gl.v) < 12) gl.y = gl.to;
      PG.scrollTop = sy = gl.y;
      read();
      if (gl.y == gl.to) stop();
    }
    [q, v] = spring(q, v, tq, 11, dt);
    if (Math.abs(tq - q) < 0.0004 && Math.abs(v) < 0.004) (q = tq), (v = 0);
    set(q);
    cx += (mx - cx) * (1 - Math.exp(-dt / 85));
    cy += (my - cy) * (1 - Math.exp(-dt / 85));
    const f = 1 - Math.exp(-dt / 65);
    for (const [e, o] of tilt) {
      o.x += (o.tx - o.x) * f;
      o.y += (o.ty - o.y) * f;
      o.z += (o.tz - o.z) * f;
      const rest = !o.tz && Math.abs(o.x) + Math.abs(o.y) + o.z < 0.05;
      e.style.transform = rest ? '' : `translateZ(${o.z.toFixed(2)}px) rotateY(${o.x.toFixed(2)}deg) rotateX(${o.y.toFixed(2)}deg)`;
      if (rest) tilt.delete(e);
      else if (Math.abs(o.tx - o.x) + Math.abs(o.ty - o.y) + Math.abs(o.tz - o.z) > 0.05) go();
    }
    const more = gl || q != tq || Math.abs(mx - cx) + Math.abs(my - cy) > 0.003,
      spin = Wd?.spin && !phone() && p > -0.9 && $('cs').hidden && boxY() + box.h - H > 0;
    if (spin) X.time += dt;
    // آخر إطار قبل السكون: كل قطعة تجلس على بكسل كامل
    snap = !more && !spin;
    paintAll();
    if (more || spin) go();
    else if (!raf) last = 0;
  };
  const go = () => raf || (raf = requestAnimationFrame(frame));
  const seen = () => boxY() < H && boxY() + box.h > 0;
  const off = () => (top0 = box.getBoundingClientRect().top - PG.getBoundingClientRect().top + (sy = PG.scrollTop)),
    at = (i) => off() + U[i] * L;
  // من موقع التمرير إلى رقم المشروع: ثابت وقت الوقفات، ويتحرك بينها
  const pos = (x) => {
    if (x < U[0]) return x - 1;
    let i = 0;
    while (i < N - 1 && x >= U[i + 1]) i++;
    return Math.min(N - 1, i + Math.max(0, x - U[i] - D[i]));
  };
  const set = (x) => {
    q = x;
    p = pos(x);
  };
  const read = () => {
    if (!gl) sy = PG.scrollTop;
    const x = Math.min(end, Math.max(0, ((gl ? gl.y : sy) - top0) / L));
    if (x != tq) dir = x > tq ? 1 : -1;
    tq = x;
    tp = pos(x);
  };
  const settle = () => {
    if (held || gl || !box?.isConnected || !$('cs').hidden) return;
    const x = (PG.scrollTop - off()) / L,
      last = U[N - 1] + D[N - 1];
    if (x < 0.1 || x > last) return;
    // أقرب وقفة مع اتجاه الزائر
    const S = [0, ...ST];
    const hi = S.find((s) => s >= x),
      lo = S.findLast((s) => s <= x),
      f = (x - lo) / (hi - lo || 1),
      n = dir > 0 ? (f > 0.2 ? hi : lo) : f < 0.8 ? lo : hi;
    if (Math.abs(x - n) * L > 6 && (hi - lo < 0.95 || Math.abs(x - n) > HOLD * 0.8)) glide(off() + n * L, 3.6);
  };
  PG.addEventListener(
    'scroll',
    () => {
      if (!box?.isConnected || gl) return;
      read();
      if (seen() || box.classList.contains('sh-top')) go();
      clearTimeout(idle);
      idle = setTimeout(settle, 150);
    },
    { passive: true },
  );
  for (const [n, v] of [['touchstart', true], ['touchend', false], ['touchcancel', false], ['pointerdown', true], ['pointerup', false]])
    PG.addEventListener(
      n,
      () => {
        held = v;
        if (v && gl) stop();
        if (!v) {
          clearTimeout(idle);
          idle = setTimeout(settle, 260);
        }
      },
      { passive: true },
    );
  for (const n of ['wheel', 'touchmove']) PG.addEventListener(n, () => ((aimT = -1e9), (hand = true)), { passive: true });
  // الزائر دائماً أهم من الحركة: أي لفة أو مفتاح يوقف الانتقال فوراً
  for (const n of ['wheel', 'keydown'])
    PG.addEventListener(
      n,
      (e) => {
        if (/^(Arrow(Up|Down)|Page|Home|End| )/.test(e.key) && !e.target.closest('button')) hand = true;
        if (!gl || !box?.isConnected) return;
        stop();
        read();
      },
      { passive: true },
    );
  // ===== القطع في كل المشاريع لازم تكون جاهزة قبل ما يوصلها الزائر =====
  const size = () => {
    VW = PG.clientWidth;
    H = PG.clientHeight;
    L = H * (phone() ? 1.15 : 1.4);
    Wd = H < 500 ? null : WORLDS.get(wn);
    K = W.map((w) => (Wd?.steps ? Wd.steps(pick(w).length) : 0));
    D = K.map((k) => k * (Wd?.len || 0.6));
    U = [];
    D.reduce((u, d) => (U.push(u), u + d + 1), 1);
    ST = U.flatMap((u, i) => Array.from({ length: K[i] + 1 }, (_, k) => u + (K[i] ? (D[i] * k) / K[i] : 0)));
    aimT = -1e9;
    low_ = arr && ST.length > 1 ? parseFloat(getComputedStyle(arr.e).bottom) + 64 + 8 : 0;
    end = U[N - 1] + D[N - 1] + H / L;
    PG.style.setProperty('--H', H + 'px');
    box.h = end * L + H;
    box.style.height = box.h + 'px';
    view.style.height = H + 'px';
    Sc.forEach((s) => (s.el.remove(), s.bg.remove()));
    Sc = [];
    now = -1;
    gl = null;
    X.time = 0;
    off();
    read();
    set(tq);
    v = 0;
    snap = true;
    ink_ = -2;
    paintAll();
  };
  // عالم «الكتاب» بس يعرض صفحات الورق نفسها، فتتحمل بهدوء. باقي العوالم تجهز المشروع القادم لحاله (ahead)
  const warm = () => {
    if (Wd || navigator.connection?.saveData) return;
    const L = W.flatMap((w) => CASES.pieces(w).filter((q) => !q.free).map((q) => CASES.sheet(q.im))),
      Q = [...new Set(L)],
      my = box,
      next = () => {
        if (!Q.length || box != my || !my.isConnected) return;
        const m = new Image();
        m.fetchPriority = 'low';
        m.onload = m.onerror = next;
        m.src = Q.shift();
      };
    setTimeout(next, 900);
  };
  const html = (works, groups) => {
    const row = ([w, j]) => {
      const o = CASES.look(w),
        P = CASES.pieces(w),
        f = P[(o.s || [0])[0]] || P[0];
      return `<li><button type="button" data-w="${j}" style="${CASES.paint(o.bg)}"><span class="sh-in">${tr(...w.n)}</span>${tr(...w.t) ? `<small>${tr(...w.t)}</small>` : ''}<span class="sh-th" aria-hidden="true">${CASES.pc(f, 'span', '', phone() ? 84 : 120, true)}</span></button></li>`;
    };
    return `<div class="sh"><div class="sh-v"><div class="sh-bgs" aria-hidden="true"></div><div class="sh-ss"></div>${
      works.length > 1 ? `<nav class="sh-n" aria-label="${tr('المشاريع', 'Projects')}">${works.map((w, j) => `<button type="button" data-go="${j}" aria-label="${CASES.esc(tr(...w.n))}"><i></i><span>${tr(...w.n)}</span></button>`).join('')}</nav>` : ''
    }</div></div>${
      works.length > 1 ? `<div class="sh-ix"><h3>${tr('كل المشاريع', 'All projects')}</h3>${groups.map((g) => `${g.name ? `<h4>${g.name}</h4>` : ''}<ul>${g.L.map(row).join('')}</ul>`).join('')}<div class="sh-pv" aria-hidden="true"></div></div>` : ''
    }`;
  };
  const mount = (root, works, i) => {
    W = works;
    sec = i;
    N = W.length;
    Sc = [];
    box = root.querySelector('.sh');
    if (!box) return;
    view = box.firstChild;
    p = tp = START;
    q = tq = 0;
    v = 0;
    gl = null;
    jobs = 0;
    hand = false;
    alone = 0;
    wn = WORLDS.name(ID[i] < 0 ? '' : PGS[i][0]);
    ss_ = view.querySelector('.sh-ss');
    hr = root.querySelector('.hr');
    if (hr) (hr.M = hr.querySelector('.mo')), (hr.A = hr.querySelector('.art')), (hr.X = hr.querySelector('.hx'));
    root.querySelector('.cue')?.addEventListener('click', first);
    // قسم فيه مشاريع: لون لكل مشروع. وقسم كله مجموعة وحدة: لون لكل جزء منها (PARTS في looks.js)
    const P = CASES.pieces(W[0]).length,
      C = PARTS[/pf\d{3}/.exec(W[0].im[0])?.[0]] || Array(P > 8 ? Math.min(8, Math.ceil(P / 2)) : P).fill(CASES.look(W[0]).bg);
    box.insertAdjacentHTML(
      'beforeend',
      HINT.dock({
        label: tr('التنقل بين التصاميم', 'Browse the designs'),
        prev: tr('التصميم السابق', 'Previous design'),
        next: tr('التصميم التالي', 'Next design'),
        parts: N > 1 ? tr('المشاريع', 'Projects') : tr('أجزاء المجموعة', 'Parts of the collection'),
        L: N > 1 ? W.map((w) => [HINT.line(CASES.look(w).bg), CASES.esc(tr(...w.n))]) : C.map((c, k) => [HINT.line(c), `${tr('الجزء', 'Part')} ${k + 1}`]),
      }),
    );
    parts = N > 1 ? N : C.length;
    arr = HINT.run(box, hop, tap);
    fam = getComputedStyle(PG).fontFamily;
    size();
    const me = box;
    document.fonts?.load(`700 100px ${FONT}`, 'أA').then((f) => {
      if (f.length && !me.fit) seenW.clear();
      if (f.length && me.isConnected && box == me && !me.fit) size();
      me.fit = true;
    });
    me.fit = document.fonts?.check(`700 100px ${FONT}`, 'أA');
    warm();
    view.addEventListener(
      'load',
      (e) => {
        const m = e.target;
        if (m.tagName != 'IMG' || !('free' in m.dataset)) return;
        const s = Sc[+m.closest('.sh-s')?.dataset.w];
        if (!s || !s.Q.some((q) => q.q.im == m.dataset.pic && Math.abs(q.q.ar - m.naturalWidth / m.naturalHeight) > 0.01)) return;
        kill(s.i);
        paintAll();
      },
      true,
    );
    view.addEventListener('click', (e) => {
      const g = e.target.closest('[data-go]');
      if (g) return jump(+g.dataset.go);
      const s = e.target.closest('.sh-s');
      if (s && !s.inert) CASES.open(+s.dataset.w, null, true, rects(view));
    });
    // عمق مع حركة الماوس، والقطعة تحت المؤشر تميل له
    let hot = null,
      flip_ = null;
    const cool = () => {
      const o = tilt.get(hot);
      if (o) o.tx = o.ty = o.tz = 0;
      hot = null;
    };
    tilt.clear();
    view.addEventListener('pointermove', (e) => {
      if (e.pointerType != 'mouse') return;
      mx = (e.clientX / VW - 0.5) * 2;
      my = (e.clientY / H - 0.5) * 2;
      const h = e.target.closest('.sh-h');
      if (h != hot) cool();
      if (h && p > -0.2 && Math.abs(p - Math.round(p)) < HOLD) {
        hot = h;
        if (h.offsetWidth) {
          const o = tilt.get(h) || { x: 0, y: 0, z: 0 },
            c = (a) => Math.max(-0.5, Math.min(0.5, a));
          o.tx = c(e.offsetX / h.offsetWidth - 0.5) * 8;
          o.ty = c(e.offsetY / h.offsetHeight - 0.5) * -7;
          o.tz = 24;
          tilt.set(h, o);
        }
      }
      // الشعار تحت المؤشر ينقلب لنسخته الثانية
      const f = e.target.closest('.sh-f');
      if (f != flip_) {
        flip_?.classList.remove('on');
        (flip_ = f)?.classList.add('on');
      }
      go();
    });
    view.addEventListener('pointerleave', () => {
      cool();
      mx = my = 0;
      flip_?.classList.remove('on');
      flip_ = null;
      go();
    });
    // ===== الفهرس: أسماء كبيرة، والمشروع يظهر مع المؤشر =====
    const ix = root.querySelector('.sh-ix');
    if (!ix) return;
    const pv = ix.querySelector('.sh-pv');
    let on = -1;
    ix.addEventListener('click', (e) => {
      const b = e.target.closest('[data-w]');
      if (b) CASES.open(+b.dataset.w, b, true, rects(on == +b.dataset.w ? pv : b));
    });
    ix.addEventListener('pointermove', (e) => {
      if (e.pointerType != 'mouse' || phone()) return;
      const b = e.target.closest('[data-w]'),
        j = b ? +b.dataset.w : -1;
      if (j != on) {
        on = j;
        pv.classList.remove('on');
        if (b) {
          const o = CASES.look(W[j]),
            P = CASES.pieces(W[j]);
          pv.innerHTML = (o.k == 'wall' ? [0, 1, 2] : o.s || [0, 1, 2]).slice(0, 3).map((k) => P[k]).filter(Boolean).map((q, k) => `<i style="--k:${k};width:${Math.round(Math.sqrt(46000 * q.ar))}px">${CASES.pc(q, 'span', '', 300)}</i>`).join('');
          void pv.offsetWidth;
          pv.classList.add('on');
        }
      }
      const side = e.clientX > VW / 2 ? -1 : 1;
      pv.style.translate = `${Math.round(e.clientX + side * 250)}px ${Math.round(Math.min(H - 170, Math.max(190, e.clientY)))}px`;
    });
    ix.addEventListener('pointerleave', () => {
      on = -1;
      pv.classList.remove('on');
    });
  };
  // أماكن القطع الظاهرة، حتى تطير منها للمشروع المفتوح
  const rects = (r) => {
    const M = new Map();
    for (const e of r.querySelectorAll('[data-k]')) {
      if (!e.checkVisibility()) continue;
      const b = e.getBoundingClientRect();
      if (b.width > 8 && b.bottom > 0 && b.top < innerHeight && b.right > 0 && b.left < innerWidth) M.set(e.dataset.k, b);
    }
    return M;
  };
  // رجوع من المشروع: العرض يوقف عنده وقطعه ترجع لأماكنها
  const back = (j, M) => {
    if (!box?.isConnected || !on()) return false;
    if (off() - PG.scrollTop + box.h < H * 0.9) return false;
    gl = null;
    if (Math.round(p) != j || Math.abs(p - j) > HOLD) PG.scrollTo({ top: at(j), behavior: 'instant' });
    read();
    set(tq);
    v = 0;
    mx = my = cx = cy = 0;
    snap = true;
    paintAll();
    go();
    const s = Sc[j];
    if (!s) return false;
    s.btn.focus({ preventScroll: true });
    s.Q.map((q) => {
      const e = q.e.querySelector('[data-k]');
      return [e, e.getBoundingClientRect(), q.k];
    }).forEach(([e, r, k]) => CASES.fly(e, M.get(e.dataset.k), Math.min(k, 10) * 18, r));
    // العنوان يطلع مع القطع
    s.W.forEach((e, k) => e.parentNode.animate([{ transform: 'translateY(60%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 620, delay: 90 + k * 40, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
    return true;
  };
  let tm = 0;
  addEventListener('resize', () => {
    if (!box?.isConnected) return;
    clearTimeout(tm);
    tm = setTimeout(() => {
      if (!box.isConnected || (PG.clientWidth == VW && Math.abs(PG.clientHeight - H) < 90)) return;
      const j = Math.max(0, Math.round(tp)),
        inside = tp > -0.5 && seen();
      size();
      if (inside) {
        PG.scrollTo({ top: at(j), behavior: 'instant' });
        read();
        set(tq);
        paintAll();
      }
    }, 160);
  });
  // موقع التمرير (بوحدات المشاهد) لأي لحظة: «0.5» من البداية، و«n1+.5» بعد وقفات المشروع الثاني. للفحص بس
  const at_ = (f) => {
    const m = /^([sn])(\d+)(?:\+(.*))?$/.exec(f);
    return !m ? +f : m[2] >= N ? null : U[m[2]] + (m[1] == 'n' ? D[m[2]] : 0) + (+m[3] || 0);
  };
  return { on, html, mount, first, rects, back, mark, spring, at: at_ };
})();
