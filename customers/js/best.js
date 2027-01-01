// قسم «أفضل أعمالي»: ستة أعمال مختارة تمشي بهدوء وبدون نهاية، واللي في الوسط يفتح صفحة مشروعه (cases.js).
// القائمة في looks.js (BEST_WORKS) والتصميم في css/best.css
const BEST = (() => {
  const box = $('best'),
    CALM = 0.13, // السرعة الهادية: عمل كل ثمان ثواني تقريباً
    lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
    mix = (a, b, t) => a + (b - a) * t;
  // كل تصميم: قسمه i، وعمله j داخل القسم، ورقمه n، وقطعته q
  let L = BEST_WORKS.flatMap(([id, name]) => {
    const [im, n] = id.split('-');
    for (let i = 0; i < PGS.length; i++) {
      const W = WORKS[PGS[i][0]] || [],
        j = W.findIndex((w) => w.im.some((m) => m.startsWith(im)));
      if (j < 0) continue;
      const q = CASES.pieces(W[j]),
        k = q.findIndex((q) => q.im.startsWith(im) && (q.n ?? 0) == n);
      if (k >= 0) return [{ i, j, n: k, q: q[k], name: name || W[j].n }];
    }
    return []; // عمل انحذف أو انخفى من اللوحة
  });
  const none = { again() {} };
  if (!L.length) {
    box.remove();
    $('dk').querySelector('a[href="#best"]').remove();
    return none;
  }
  // الدوران يحتاج ستة على الأقل
  const real = L.length;
  while (L.length < 6) L = L.concat(L.slice(0, real));
  const N = L.length;

  const say = (o) => [tr(...o.name), tr(S[o.i][0], S[o.i][1])];
  box.innerHTML = `<h2 id="bs-t"><span data-ar>أفضل أعمالي</span><span data-en>My best work</span></h2>
<div class="bs-s" role="group">${L.map((o, k) => `<button type="button" class="bs-w" data-i="${k}" tabindex="-1" style="--ar:${o.q.ar.toFixed(5)}"></button>`).join('')}</div>
<p class="bs-n"><b></b><small></small></p>
<a class="bs-a" href="#skills"><span data-ar>شوف كل الأعمال</span><span data-en>See all works</span></a>`;
  const stage = box.querySelector('.bs-s'),
    B = [...stage.children],
    cap = box.querySelector('.bs-n');
  let VW = 1,
    gap = 1, // المسافة بين كل عمل والثاني
    p = 0, // العمل اللي في الوسط
    v = calm ? 0 : CALM,
    way = 1, // آخر اتجاه دفعه الزائر
    to = null, // عمل مطلوب يجي للوسط
    rest = 0, // وقفة قصيرة بعده
    seen = false,
    ready = false,
    hover = false,
    drag = null,
    slid = false, // آخر لمسة كانت سحب
    mid = -1,
    raf = 0,
    last = 0;
  const near = (x = p) => ((Math.round(x) % N) + N) % N,
    idle = () => !seen || document.hidden || COV.on || !$('cs').hidden || !$('fd').hidden || !$('sv').hidden;

  // ===== المقاسات: العرض الأساسي من الشاشة، وما شي يطلع أطول من مكانه =====
  const size = () => {
    VW = stage.clientWidth;
    const H = stage.clientHeight - 12,
      m = VW <= 760;
    gap = VW * (m ? 0.58 : 0.205);
    L.forEach((o, k) => {
      const ar = o.q.ar,
        // العمل العريض ياخذ عرض أكثر شوي، فما يبان صغير جنب الطويل
        w = Math.round(Math.min(VW * (m ? (ar > 1.2 ? 0.68 : 0.62) : ar > 1.2 ? 0.25 : 0.19), H * ar, CASES.native(o.q)));
      o.w = w;
      B[k].style.width = w + 'px';
      B[k].style.marginInlineStart = -w / 2 + 'px';
    });
    draw();
  };
  const label = () => {
    const [n, t] = say(L[mid]);
    cap.firstChild.textContent = n;
    cap.lastChild.textContent = t;
    if (!calm) for (const e of cap.children) e.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' });
  };
  const draw = () => {
    const s = ar() ? -1 : 1;
    B.forEach((e, k) => {
      let d = (((k - p) % N) + N) % N;
      if (d > N / 2) d -= N;
      const a = Math.abs(d),
        u = Math.min(1, a),
        z = u * u * (3 - 2 * u),
        on = a * gap - L[k].w / 2 < VW / 2 + 20;
      if (e.on !== on) e.style.visibility = (e.on = on) ? '' : 'hidden';
      if (!on) return;
      e.style.transform = `translate3d(${(d * gap * s).toFixed(2)}px,-50%,0) rotateY(${(-Math.sign(d) * s * z * 16).toFixed(2)}deg) scale(${(1 - 0.25 * z - 0.05 * lim(a - 1)).toFixed(4)})`;
      e.style.opacity = (1 - 0.48 * z - 0.14 * lim(a - 1)).toFixed(3);
      const i = 10 - Math.round(a * 2);
      if (e.z !== i) e.style.zIndex = e.z = i;
    });
    const m = near();
    if (m == mid) return;
    mid = m;
    B.forEach((e, k) => {
      e.tabIndex = k == m ? 0 : -1;
      k == m ? e.setAttribute('aria-current', 'true') : e.removeAttribute('aria-current');
    });
    // المربع اللي عليه المؤشر من لوحة المفاتيح يبقى في الوسط
    if (stage.contains(document.activeElement) && document.activeElement != B[m]) B[m].focus({ preventScroll: true });
    label();
  };
  const frame = (t) => {
    raf = 0;
    if (idle()) return (last = 0);
    const dt = Math.min(0.05, last ? (t - last) / 1000 : 0.016);
    last = t;
    if (drag?.on) {
      // المكان من الإصبع نفسه
    } else if (to !== null) {
      [p, v] = SHOW.spring(p, v, to, 7, dt * 1000);
      if (Math.abs(p - to) < 0.002 && Math.abs(v) < 0.02) (p = to), (v = 0), (to = null), (rest = 1.6);
    } else if (rest > 0) (rest -= dt), (v = 0);
    else {
      const key = stage.querySelector(':focus-visible'),
        aim = drag || key ? 0 : way * CALM * (hover ? 0.25 : 1);
      // بعد الدفعة ترجع السرعة للهدوء شوي شوي
      v += (aim - v) * (1 - Math.exp(-dt / (drag ? 0.08 : 0.55)));
      p += v * dt;
    }
    draw();
    if (!calm || to !== null) go();
    else last = 0;
  };
  const go = () => raf || (raf = requestAnimationFrame(frame));
  // يجي للوسط من أقصر طريق
  const bring = (x) => {
    rest = 0;
    if (!calm) return (to = x), go();
    p = x;
    draw();
  };

  // ===== فتح العمل والرجوع لنفس المكان =====
  const back = (y) => () => {
    COV.on = false;
    R.style.overflow = '';
    document.body.style.paddingRight = '';
    if (y !== undefined) scrollTo({ top: y, behavior: 'instant' });
    v = 0;
    rest = 1.6;
    go();
  };
  const open = (k, push = true) => {
    const o = L[k],
      sb = innerWidth - R.clientWidth,
      y = scrollY;
    if (!CASES.guest(o.i, WORKS[PGS[o.i][0]], push === true ? o.j : push, push === true || push == o.j ? o.n : -1, B[k], push === true, back(y))) return;
    COV.on = true;
    dispatchEvent(new Event('halt'));
    R.style.overflow = 'hidden';
    if (sb > 0) document.body.style.paddingRight = sb + 'px';
    if (push === true)
      try {
        history.replaceState({ ...history.state, best: k }, '');
      } catch (e) {}
    // وهو مغطى يجلس في الوسط بالضبط، والرجوع يكون له
    to = null;
    v = 0;
    p = k;
    draw();
  };
  // زر الرجوع من التواصل: القسم أول، وبعده نفس المشروع
  const again = (s) => {
    if (!L[s.best]) return;
    load();
    p = s.best;
    scrollTo({ top: box.getBoundingClientRect().top + scrollY, behavior: 'instant' });
    draw();
    open(s.best, s.cs);
  };

  // ===== اللمس والماوس: السحب الجانبي لنا، والعمودي للصفحة (touch-action) =====
  stage.addEventListener('pointerdown', (e) => {
    slid = false;
    if (!e.isPrimary || e.button) return;
    drag = { id: e.pointerId, x: e.clientX, x0: e.clientX, t: e.timeStamp, v: 0, on: false };
    go();
  });
  stage.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId != drag.id) return;
    if (!drag.on) {
      if (Math.abs(e.clientX - drag.x0) < 8) return;
      drag.on = slid = true;
      to = null;
      rest = 0;
      drag.x = e.clientX;
      try {
        stage.setPointerCapture(e.pointerId);
      } catch (x) {}
      stage.classList.add('bs-g');
      return;
    }
    const d = ((e.clientX - drag.x) / gap) * (ar() ? 1 : -1),
      dt = Math.max(1, e.timeStamp - drag.t) / 1000;
    p += d;
    drag.v = mix(drag.v, d / dt, 0.4);
    drag.x = e.clientX;
    drag.t = e.timeStamp;
    draw();
  });
  const up = (e) => {
    if (!drag || e.pointerId != drag.id) return;
    const g = drag;
    drag = null;
    stage.classList.remove('bs-g');
    if (g.on) {
      // وقف إصبعه قبل ما يرفعه: ما فيه دفعة
      v = e.timeStamp - g.t > 90 ? 0 : lim(g.v, -7, 7);
      if (v) way = Math.sign(v);
      if (calm) return bring(Math.round(p + lim(v * 0.25, -1, 1)));
    }
    go();
  };
  for (const n of ['pointerup', 'pointercancel']) stage.addEventListener(n, up);
  // ماوس انرفع برا القسم
  addEventListener('blur', () => drag && up({ pointerId: drag.id, timeStamp: 1e12 }));
  stage.addEventListener('dragstart', (e) => e.preventDefault());
  stage.addEventListener('click', (e) => {
    if (slid && e.detail) return (slid = false);
    const b = e.target.closest('.bs-w');
    if (!b) return;
    const k = +b.dataset.i;
    if (k == near()) return open(k);
    let d = (((k - p) % N) + N) % N;
    if (d > N / 2) d -= N;
    bring(Math.round(p + d));
  });
  stage.addEventListener('pointerenter', (e) => (hover = e.pointerType == 'mouse'));
  stage.addEventListener('pointerleave', () => (hover = false));
  stage.addEventListener('keydown', (e) => {
    if (e.key != 'ArrowLeft' && e.key != 'ArrowRight') return;
    e.preventDefault();
    bring(Math.round(to ?? p) + ((e.key == 'ArrowLeft') == ar() ? 1 : -1));
  });

  // ===== الصور تتحمل قبل ما يوصل القسم بشاشة تقريباً، والحركة وهو ظاهر بس =====
  const load = () => {
    if (ready) return;
    ready = true;
    L.forEach((o, k) => (B[k].innerHTML = CASES.pc(o.q, 'span', '', Math.max(o.w, 200), false)));
  };
  const text = () => {
    stage.setAttribute('aria-label', tr('أفضل أعمالي، السهمين يمين ويسار للتنقل', 'My best work, use the left and right arrow keys'));
    B.forEach((e, k) => e.setAttribute('aria-label', say(L[k]).join(tr('، ', ', '))));
    mid = -1;
    draw();
  };
  size();
  text();
  COV.io(new IntersectionObserver((l) => l.at(-1).isIntersecting && (size(), load()), { rootMargin: '90% 0px' }), box);
  COV.io(
    new IntersectionObserver((l) => {
      seen = l.at(-1).isIntersecting;
      if (seen) go();
    }),
    stage,
  );
  new ResizeObserver(size).observe(stage);
  addEventListener('lang', text);
  document.addEventListener('visibilitychange', go);
  // رجع من قسم أو بحث: الحركة تكمل
  const eye = new MutationObserver(() => go());
  for (const id of ['cs', 'pg', 'fd', 'sv']) eye.observe($(id), { attributes: true, attributeFilter: ['hidden'] });
  return { again };
})();
