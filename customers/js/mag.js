// الغلاف الحي: خلفية الغلاف تتوسع لين تملأ الشاشة، ونبيل يتنقل حسب الكلام
if (!calm) {
  const V = $('nlv'),
    C = $('cvc'),
    H = V.querySelector('.cvw'),
    q = (c) => C.querySelector(c),
    IM = q('.y4'),
    CV = $('ncv'),
    X = CV.getContext('2d'),
    // قطع شعار نبيل الخمس، المقاس 33.66 في 47.5
    PC = [
      [2.9, 4.3, 28.7, 4.3, 18.1, 23.1],
      [32.9, 0, 33.3, 0.2, 25.2, 46, 24.9, 46, 19.2, 24.4],
      [33.1, 9.2, 33.6, 9.3, 33.66, 42.3, 29.2, 47.5, 26.6, 47.5, 26.6, 45],
      [2.4, 6.6, 3.2, 6.9, 17.9, 24.2, 23.5, 45.6, 11.2, 29.4],
      [0.1, 6.6, 0.9, 6.6, 10, 29.6, 0.1, 46.2],
    ],
    PX = 17.1, // قلب القطعة العليا، منه ندخل
    PY = 11.08,
    NIGHT = getComputedStyle(R).getPropertyValue('--night').trim() || '#0c0d10',
    SHEET = new Image(), // نفس ورق المهارات (--sheet)، يرسم به الغلاف
    FADE = 90, // وين تختفي صورة نبيل من تحت، بالمية من ارتفاعها
    S = [...V.querySelectorAll('.nls')],
    STEP = 62, // الوقت بين كل كلمة والثانية بالملي ثانية
    PN = S.length, // عدد صفحات الكلام
    SO = S.map(() => 0),
    // وقفات نبيل [مكان وجهه بالعرض، أعلى شعره بالطول، حجمه]. العرض بالعربي، والإنجليزي ينعكس
    POS = [
      [0.13, 0.43, 1.15],
      [0.5, 0.55, 1.2],
      [0.5, 0.09, 0.62],
      [0.5, 0.5, 1.25],
      [0.5, 1.15, 1.25], // الختام: نبيل ينزل ويترك المكان لأعماله
    ],
    BIG = [
      [0.24, 0.2, 1.4],
      [0.76, 0.2, 1.4],
      [0.5, 0.115, 0.78],
      [0.5, 0.49, 1.3],
      [0.5, 1.15, 1.3],
    ],
    // جوال مقلوب بالعرض: الكلام في جهة ونبيل في الجهة الثانية
    LOW = [
      [0.2, 0.2, 1.3],
      [0.84, 0.2, 1.3],
      [0.5, 0.17, 0.6],
      [0.26, 0.34, 1.15],
      [0.5, 1.15, 1.3],
    ],
    cl = (v) => Math.max(0, Math.min(1, v)),
    io = (v) => ((v = cl(v)), v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2),
    sm = (v) => ((v = cl(v)), v * v * v * (v * (v * 6 - 15) + 10));
  // التنقل: السابق في بداية السطر، والتالي في آخره، وبينهم علامة لكل صفحة تفتحها على طول
  const NAR = document.createElement('div');
  NAR.className = 'nar';
  NAR.setAttribute('role', 'group');
  NAR.setAttribute('aria-label', 'صفحات من أنا / About pages');
  NAR.innerHTML =
    '<button class="ar" type="button" aria-label="الصفحة السابقة / Previous page"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button><div class="tk">' +
    S.map((_, i) => `<button type="button" aria-label="صفحة ${i + 1} من ${PN} / Page ${i + 1} of ${PN}"></button>`).join('') +
    '</div><button class="ar" type="button" aria-label="الصفحة التالية / Next page"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>';
  V.firstElementChild.append(NAR);
  const [PV, NX] = NAR.querySelectorAll('.ar'),
    TK = [...NAR.querySelectorAll('.tk button')];
  // على الغلاف (0) التالي بس، وعلى آخر صفحة السابق بس
  const mark = (i) => {
    PV.setAttribute('aria-disabled', i <= 1);
    NX.setAttribute('aria-disabled', i >= PN);
    TK.forEach((b, j) => (j + 1 == i ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')));
  };
  // كل كلمة لحالها عشان تضوي بدورها
  for (const e of V.querySelectorAll('.nls [data-ar],.nls [data-en]')) {
    if (e.closest('.ty-end,.sts')) continue; // هذي تظهر سطر سطر من about.css
    // نصوص about.js مركبة من قطع بأحجام مختلفة، فنقسم كل قطعة في مكانها
    const T = [],
      tw = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
    while (tw.nextNode()) if (tw.currentNode.data.trim()) T.push(tw.currentNode);
    for (const x of T) {
      const w = x.data.trim().split(/\s+/),
        f = document.createDocumentFragment();
      w.forEach((t, i) => {
        const m = document.createElement('em');
        m.textContent = t;
        f.append(m, i < w.length - 1 ? ' ' : '');
      });
      x.replaceWith(f);
    }
  }
  SHEET.src = getComputedStyle($('skills')).backgroundImage.match(/url\("?(.+?)"?\)/)?.[1] || '';
  let E = [],
    P = [],
    PAT = null,
    st = -1,
    t0 = -1e9,
    from = [0, 0, 1, 0, FADE],
    goal = from,
    now = from,
    on = false,
    id = 0,
    W,
    G,
    pw,
    home,
    back, // نبيل ورا الشعار، ووجهه في وسط النافذة
    DUR = 1150,
    o = 0,
    ln = 0,
    A0 = 1e12; // متى يبدأ تركيب الشعار
  const lay = () => {
    W = V.clientWidth;
    G = V.firstElementChild.offsetHeight;
    pw = H.offsetWidth;
    home = [(W - pw) / 2, (G - pw * 1.6) / 2 + (roomy.matches ? 22 : -6), 1];
    back = [(W - pw * 1.05) / 2, G / 2 - pw * 0.5, 1.05];
    P = S.map((s) => (flat.matches ? LOW : roomy.matches ? BIG : POS)[s.dataset.l - 1]).map(([x, y, s]) => [(ar() ? x : 1 - x) * W - 0.5 * pw * s, Math.max(y * G, 80) - 0.22 * pw * s, s]);
    const k = STATS.el;
    if (k && !roomy.matches) {
      // الجوال: نبيل تحت صف الأرقام، ووجهه كامل بين الصف والأسهم
      const y = k.offsetTop + k.offsetHeight + k.offsetParent.offsetTop + 10,
        z = Math.max(0.6, Math.min(1.15, (NAR.offsetTop - y) / (0.53 * pw)));
      P[0] = [(ar() ? 0.2 : 0.8) * W - 0.5 * pw * z, y - 0.2 * pw * z, z];
    }
    const c = ABOUT.page();
    if (c) {
      // صفحة الأفكار على الجوال: النص كامل أول، ونبيل وأعماله ياخذون الباقي فوقه
      const room = Math.min((NAR.offsetTop - 78) * 0.45, S[c - 1].offsetTop - 90),
        h = room < 80 ? 0 : room, // أقل من كذا الصورة ما تنفهم
        z = (h * 0.89) / pw;
      V.classList.toggle('slim', !h);
      V.style.setProperty('--ph', h + 'px');
      P[c - 1] = [(W - pw * z) / 2, 78 + h * 0.2 - 0.22 * pw * z, z];
    }
    const t = ABOUT.crew();
    if (t) {
      // صفحة الفريق: الصورة كاملة من الشعر (44 من 1080) لآخرها داخل المكان المحجوز، وشعره يطلع عن اللوح شوي
      const a = t[1].getBoundingClientRect(),
        b = V.firstElementChild.getBoundingClientRect(),
        x = a.left - b.left + a.width / 2,
        y = a.top - b.top,
        k = (a.height * 1.03) / 1036,
        z = (720 * k) / 1.04 / pw;
      V.style.setProperty('--wx', x + 'px');
      V.style.setProperty('--wt', y + 'px');
      V.style.setProperty('--wh', a.height + 'px');
      P[t[0]] = [x - 368 * k + 0.024 * pw * z, y - a.height * 0.03 - 44 * k - 0.155 * pw * z, z];
    }
    // صفحة الأفكار: كلامها تحت نبيل، فصورته تذوب في الورق قبل أول سطر
    const d = S.findIndex((s) => s.dataset.v == 'p2');
    if (d >= 0) {
      const [, y, z] = P[d],
        top = S[d].querySelector('p').getBoundingClientRect().top - V.firstElementChild.getBoundingClientRect().top;
      P[d][3] = Math.max(30, Math.min(FADE, ((top - 6 - y - 0.155 * pw * z) / (1.56 * pw * z)) * 100));
    }
    E = S.map((s) => [...s.querySelectorAll(ar() ? '[data-ar] em' : '[data-en] em')]);
    const s0 = st < 0 ? 0 : st;
    to(s0, -1e9);
    from = goal.slice();
    E.flat().forEach((m) => (m.u = -1));
    o = goal[3];
    if (s0) t0 = performance.now() - 1e5;
  };
  const tf = (o) => `translate(${o[0].toFixed(2)}px,${o[1].toFixed(2)}px) scale(${o[2].toFixed(4)})`;
  // ينقل نبيل والخلفية للوقفة الجديدة من مكانهم الحالي. النزول يختار الفقرة بس، والباقي يمشي لحاله
  const to = (i, n) => {
    st = i;
    t0 = n;
    mark(i);
    from = now.slice();
    const t = i > 0 && i <= PN ? P[i - 1] : back;
    DUR = (now[3] > 0.5) == (i > 0 && i <= PN) ? (ABOUT.fast(i) ? 500 : 1150) : 2300; // فتح الشعار وقفله أهدى، وصفحة الأفكار على الجوال والختام أسرع
    if (i == 1 && n > 0) seven();
    goal = [t[0], t[1], t[2], i > 0 && i <= PN ? 1 : 0, t[3] ?? FADE];
  };
  const mix = (n) => {
    const w = DUR > 1200 && goal[3] > 0.5 ? 0.46 : 0, // وقت الدخول يبقى ورا النافذة لين تنفتح، وبعدها يروح مكانه
      u = sm(((n - t0) / DUR - w) / (1 - w));
    return from.map((v, j) => v + (goal[j] - v) * u);
  };
  const line = (cx, cy, s, p) => {
    X.moveTo(cx + (p[0] - PX) * s, cy + (p[1] - PY) * s);
    for (let i = 2; i < p.length; i += 2) X.lineTo(cx + (p[i] - PX) * s, cy + (p[i + 1] - PY) * s);
    X.closePath();
  };
  const paint = (o, n) => {
    const r = Math.min(2, devicePixelRatio || 1),
      w = Math.round(W * r),
      h = Math.round(G * r);
    if (CV.width != w || CV.height != h) {
      CV.width = w;
      CV.height = h;
    }
    const q = (pw * 0.62) / 33.66, // حجم وحدة الشعار بالبكسل
      ox = home[0] + pw * 0.19 + PX * q,
      oy = home[1] + pw * 0.363 + PY * q,
      full = Math.log((Math.hypot(W, G) / 2 / (6.78 * q)) * 1.12), // كم يكبر لين تغطي القطعة الشاشة
      from = Math.log(0.05),
      t0 = 0.5, // متى تبدأ النافذة من زوم الشعار الأول
      end = t0 + (full - from) / full,
      u = ((1 - Math.cos(Math.PI * o)) / 2) * end,
      s = Math.exp(Math.min(u, 1.4) * full),
      m = sm(u / 0.75),
      cx = ox + (W / 2 - ox) * m,
      cy = oy + (G / 2 - oy) * m;
    X.setTransform(r, 0, 0, r, 0, 0);
    X.globalCompositeOperation = 'source-over';
    X.globalAlpha = 1;
    X.fillStyle = NIGHT;
    X.fillRect(0, 0, W, G);
    if (u < 1.1) {
      // الغلاف
      const L = cx - (ox - home[0]) * s,
        U = cy - (oy - home[1]) * s,
        H2 = pw * 1.6 * s;
      if (!PAT && SHEET.complete && SHEET.naturalWidth) PAT = X.createPattern(SHEET, 'repeat');
      X.fillStyle = PAT || '#dedede';
      X.beginPath();
      X.roundRect ? X.roundRect(L, U, pw * s, H2, 6) : X.rect(L, U, pw * s, H2);
      X.fill();
      // الشعار: أول ما يوصل الزائر ينرسم خطه بالقلم، وبعدها يمتلي أسود
      const a = cl((n - A0) / 1500),
        ink = o > 0 ? 1 : sm((a - 0.5) / 0.5);
      const g = X.createLinearGradient(cx - PX * q * s, cy - PY * q * s, cx + 16 * q * s, cy + 36 * q * s);
      g.addColorStop(0, '#1b1d22');
      g.addColorStop(0.7, NIGHT);
      X.fillStyle = g;
      X.globalAlpha = ink;
      X.beginPath();
      for (const p of PC) line(cx, cy, q * s, p);
      X.fill();
      if (ink < 1 && a > 0) {
        X.globalAlpha = 1;
        X.strokeStyle = NIGHT;
        X.lineWidth = 1.8;
        X.lineJoin = 'round';
        for (const p of PC) {
          let len = 0;
          for (let i = 0; i < p.length; i += 2) len += Math.hypot(p[(i + 2) % p.length] - p[i], p[(i + 3) % p.length] - p[i + 1]);
          len *= q;
          X.setLineDash([len * io(a / 0.62), len]);
          X.beginPath();
          line(cx, cy, q, p);
          X.stroke();
        }
        X.setLineDash([]);
      }
    }
    // النافذة: شعار ثاني يكبر من داخل السواد ونشوف نبيل من خلاله
    if (u > t0) {
      const z = q * Math.exp(from + (u - t0) * full);
      X.globalAlpha = sm((u - t0) / 0.35);
      X.globalCompositeOperation = 'destination-out';
      X.fillStyle = '#000';
      X.beginPath();
      for (const p of PC) line(W / 2, G / 2, z, p);
      X.fill();
    }
  };
  const draw = (n) => {
    id = on ? requestAnimationFrame(draw) : 0;
    if (COV.on) return;
    const r = V.getBoundingClientRect(),
      go = cl(-r.top / (r.height - G)),
      i = Math.round(go * PN);
    if (i != st) to(i, n);
    now = mix(n);
    IM.style.transform = tf(now);
    IM.style.setProperty('--m', now[4].toFixed(1) + '%');
    // الدخول: زوم واحد متصل. o من 0 غلاف إلى 1 الصفحة مفتوحة
    o = Math.max(0, Math.min(1, o + ((goal[3] > 0.5 ? 1 : -1) * Math.min(60, n - ln)) / DUR));
    ln = n;
    CV.style.visibility = o < 1 ? '' : 'hidden';
    V.classList.toggle('sheet', st > 0 && st < PN && o > 0.6); // علامات التنقل تغمق على الورق
    if (o < 1) paint(o, n);
    S.forEach((s, i) => {
      const me = i + 1 == st,
        d = n - t0 - (DUR > 1200 ? 2050 : DUR < 1000 ? 220 : 560); // الكلام يبدأ ونبيل واصل مكانه
      SO[i] = me ? (d > 0 ? 1 : SO[i] < 0.02 ? 0 : SO[i]) : Math.max(0, SO[i] - 0.09);
      s.style.opacity = SO[i].toFixed(3);
      s.style.visibility = SO[i] ? '' : 'hidden';
      ABOUT.show(i, me && d > 0);
      if (me)
        E[i].forEach((m, j) => {
          const u = cl((d - j * (i ? (i + 1 == ABOUT.page() ? 24 : STEP) : 155)) / 380),
            z = 1 - (1 - u) * (1 - u);
          if (m.u === z) return;
          m.u = z;
          m.style.opacity = z.toFixed(2);
          m.style.transform = z < 1 ? `translateY(${((1 - z) * 14).toFixed(1)}px)` : '';
        });
    });
  };
  // الرقم يطلع من تحت ويتزايد من 1 إلى 7، والكلام يظهر كلمة كلمة معه من أول لحظة لين يوقف
  const N = $('n7');
  N.style.transform = ROLL.at(N.children.length - 1);
  // بعد آخر صفحة يطلع القسم مع إصبع الزائر على طول، والشعار يسافر معه (TRIP في about.js)
  V.style.height = PN * 60 + 100 + 'svh';
  V.querySelectorAll(':scope > i').forEach((e) => e.remove());
  for (let i = 0; i <= PN; i++) {
    const e = document.createElement('i');
    e.style.setProperty('--i', i);
    V.append(e);
  }
  let up = null;
  const seven = () => {
    up && up.cancel();
    // 1 يطلع مع الكلام، وكل رقم بعده 250، و7 يوقف بهدوء
    up = ROLL.play(N, 420, 250, 620, DUR > 1200 ? 2050 : 560);
    // الأرقام تعد بعد ما يوقف 7، ولو الزائر راح لصفحة ثانية تنتظر رجوعه
    up.finished.then(() => st == 1 && STATS.play()).catch(() => {});
  };
  // كل ما يدخل الزائر على الغلاف يتركب الشعار من جديد
  let seen = false;
  COV.io(new IntersectionObserver(
    (e) => {
      const v = e[e.length - 1].isIntersecting;
      if (v && !seen) A0 = st > 0 ? -1e9 : performance.now() + 120;
      if (!v) A0 = 1e12;
      seen = v;
    },
    { rootMargin: '-45% 0px -45% 0px' },
  ), V);
  V.classList.add('nlgo');
  lay();
  COV.io(new IntersectionObserver((e) => {
    on = e[0].isIntersecting;
    if (!on) R.classList.remove('sf');
    if (on && !id) id = requestAnimationFrame(draw);
  }), V);
  // سحبة وحدة = صفحة وحدة. المشهد مثبت، فالنقلة تصير بدون ما تهتز الشاشة
  const pin = () => {
    const r = V.getBoundingClientRect();
    return r.top <= 2 && r.bottom >= G - 2;
  };
  const step = (d) => {
    dispatchEvent(new Event('halt'));
    const i = Math.max(0, Math.min(PN, st + d)),
      r = V.getBoundingClientRect();
    scrollTo({ top: Math.round(scrollY + r.top + ((r.height - G) * i) / PN), behavior: 'instant' });
    to(i, performance.now());
  };
  PV.onclick = () => st > 1 && step(-1);
  NX.onclick = () => st < PN && step(1);
  TK.forEach((b, j) => (b.onclick = () => j + 1 != st && step(j + 1 - st)));
  NAR.addEventListener('keydown', (e) => {
    const d = { ArrowLeft: 1, ArrowRight: -1 }[e.key] * (ar() ? 1 : -1);
    if (!d) return;
    e.preventDefault();
    (d > 0 ? NX : PV).click();
  });
  const can = (d) => pin() && st + d >= 0 && st + d <= PN;
  let ty = null, // بداية السحبة، و null يعني خلصت أو تركناها للمتصفح
    done = false;
  V.addEventListener('touchstart', () => pin() && R.classList.remove('sf'), { passive: true });
  V.addEventListener('touchstart', (e) => ((ty = e.touches.length == 1 ? e.touches[0].clientY : null), (done = false)), { passive: true });
  V.addEventListener(
    'touchmove',
    (e) => {
      if (ty === null) return;
      const d = ty - e.touches[0].clientY;
      if (!done && !can(d > 0 ? 1 : -1)) {
        // خارج من القسم: نوقف نقاط التوقف عشان ما ترجعه
        if (Math.abs(d) > 4) {
          ty = null;
          pin() && R.classList.add('sf');
        }
        return;
      }
      e.cancelable && e.preventDefault();
      if (!done && Math.abs(d) > 26) {
        done = true;
        step(d > 0 ? 1 : -1);
      }
    },
    { passive: false },
  );
  // الماوس ولوحة اللمس: كل دفعة صفحة، وبقية الدفعة ما تحسب
  let wt = -1e9,
    wl = -1e9,
    wv = 0;
  V.addEventListener(
    'wheel',
    (e) => {
      const d = e.deltaY > 0 ? 1 : -1,
        n = performance.now(),
        v = Math.abs(e.deltaY),
        fresh = n - wl > 160 || v > wv * 1.6 + 4;
      if (e.ctrlKey || !e.deltaY || !pin()) return;
      wl = n;
      wv = v;
      const mine = can(d);
      if (!mine && (fresh || n - wt > 1300)) return;
      e.preventDefault();
      e.stopPropagation();
      if (n - wt < 700 || !mine) return;
      if (fresh || n - wt > 1300) {
        wt = n;
        step(d);
      }
    },
    { passive: false },
  );
  addEventListener('keydown', (e) => {
    const d = { ArrowDown: 1, PageDown: 1, ' ': e.shiftKey ? -1 : 1, ArrowUp: -1, PageUp: -1 }[e.key];
    if (!d || e.defaultPrevented || e.target.closest('input,textarea,button,a,dialog,[role=dialog]') || !can(d)) return;
    e.preventDefault();
    step(d);
  });
  addEventListener('resize', lay);
  addEventListener('lang', lay);
  // الخط يوصل متأخر فيتغير ارتفاع الكلام، فنعيد قياس مكان نبيل
  const eye = new ResizeObserver(lay);
  V.querySelectorAll('.p2n > p,.tri').forEach((e) => eye.observe(e));
}
