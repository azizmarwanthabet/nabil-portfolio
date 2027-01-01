// التنقل واللغة والتمرير والحركات العامة
const rl = new ResizeObserver(lay);
rl.observe(cov);
lay();
im.decode()
  .then(sea)
  .catch(() => {
    c.remove();
    H = 0.4644;
    still();
    lay();
  })
  .then(() =>
    Promise.race([
      HQ.then((m) => {
        const w = hq(...m);
        if (!c.isConnected) im.src = m[0].src;
        return w;
      }).catch(() => {}),
      new Promise((r) => setTimeout(r, 3500)),
    ]),
  )
  .finally(() => {
    if (R.classList.contains('intro')) open();
  });

// The edge between night and paper is one Bezier curve with real handles
const V = $('cv');
let hs = [
    [0.3, 0.12],
    [0.7, 0.9],
  ],
  gr = -1;
const curve = () => {
  const w = V.clientWidth,
    h = V.clientHeight,
    q = hs.map((p) => [p[0] * w, p[1] * h]),
    a = [0, h * 0.72],
    b = [w, h * 0.3];
  V.innerHTML =
    `<path d="M${a}C${q[0]} ${q[1]} ${b}V${h + 2}H0Z" fill="#e1e1e1"/><g stroke="#f1f1f1" fill="none"><path stroke-width="3" d="M${a}C${q[0]} ${q[1]} ${b}"/><path d="M${a}L${q[0]}M${b}L${q[1]}" stroke="#8d8e94" stroke-width="1.500"/></g>` +
    q
      .map(
        (p, n) =>
          `<g class="h" data-n="${n}"><circle cx="${p[0]}" cy="${p[1]}" r="26" fill="transparent"/><rect x="${p[0] - 9}" y="${p[1] - 9}" width="18" height="18" rx="3" fill="#f1f1f1" stroke="#111" stroke-width="2.500"/></g>`,
      )
      .join('');
};
V.addEventListener('pointerdown', (e) => {
  const n = e.target.closest('.h');
  if (n) {
    gr = +n.dataset.n;
    V.setPointerCapture(e.pointerId);
  }
});
V.addEventListener('pointermove', (e) => {
  if (gr < 0) return;
  const b = V.getBoundingClientRect();
  hs[gr] = [
    Math.min(0.95, Math.max(0.05, (e.clientX - b.left) / b.width)),
    Math.min(0.95, Math.max(0.05, (e.clientY - b.top) / b.height)),
  ];
  curve();
});
for (const n of ['pointerup', 'pointercancel']) V.addEventListener(n, () => (gr = -1));
const rv = new ResizeObserver(curve);
rv.observe(V);

// Navigation
const ln = [...$('dk').querySelectorAll('a')],
  pill = () => {
    // قبل «من أنا» (الغلاف وقسم نبيل) ما فيه زر محدد، فالخلفية تختفي وتكبر من وسط أول زر
    const on = $('dk').querySelector('.on'),
      a = on || ln[0];
    $('pl').style.width = (on ? a.offsetWidth : 0) + 'px';
    $('pl').style.transform = `translateX(${a.offsetLeft + (on ? 0 : a.offsetWidth / 2)}px)`;
  };
const spy = () => {
  // ترتيب الأزرار غير ترتيب الأقسام في الصفحة: المحدد آخر قسم وصله الزائر
  let k = -1,
    y = -Infinity;
  ln.forEach((a, n) => {
    const t = document.querySelector(a.hash).getBoundingClientRect().top;
    if (t < innerHeight * 0.45 && t > y) (k = n), (y = t);
  });
  ln.forEach((a, n) => {
    a.classList.toggle('on', n == k);
    n == k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
  });
  pill();
};
addEventListener('scroll', spy, { passive: true });
addEventListener('resize', spy);
document.fonts?.ready.then(spy);
const lang = () => {
  $('lang').setAttribute('aria-label', tr('English', 'العربية'));
  spy();
};
$('lang').onclick = () => {
  const l = ar() ? 'en' : 'ar',
    // طول الكلام يختلف بين اللغتين، فالقسم اللي قدام الزائر يبقى في مكانه
    here = [...document.querySelectorAll('body > section,body > footer')].filter((e) => e.getBoundingClientRect().top < innerHeight * 0.45).pop(),
    y = here?.getBoundingClientRect().top;
  R.lang = l;
  R.dir = l == 'ar' ? 'rtl' : 'ltr';
  try {
    localStorage.setItem('nabil.lang', l);
  } catch (e) {}
  lang();
  dispatchEvent(new Event('lang'));
  if (here && scrollY > 0) scrollBy({ top: here.getBoundingClientRect().top - y, behavior: 'instant' });
};
lang();

// Smooth travel: the wheel glides, links ease from page to page; touch keeps the phone's own momentum
if (!calm) {
  let to = null,
    at = 0,
    id = 0,
    an = null;
  const lim = () => R.scrollHeight - innerHeight,
    put = (y) => scrollTo({ top: y, behavior: 'instant' }),
    stop = () => {
      R.classList.remove('tv');
      an = null;
      to = null;
    };
  let pt = 0;
  const run = (n) => {
      const dt = Math.min(0.05, (n - pt) / 1000 || 0.016);
      pt = n;
      if (an) {
        const u = Math.min(1, (n - an.t) / an.d),
          e = u < 0.5 ? 8 * u * u * u * u : 1 - Math.pow(-2 * u + 2, 4) / 2;
        put(an.a + (an.b() - an.a) * e);
        if (u >= 1) {
          at = scrollY;
          an = null;
          R.classList.remove('tv');
        }
      } else if (to !== null) {
        at += (to - at) * (1 - Math.exp(-dt * 10));
        if (Math.abs(to - at) < 0.4) {
          at = to;
          to = null;
        }
        put(at);
      }
      id = an || to !== null ? requestAnimationFrame(run) : 0;
    },
    go = () => {
      if (!id) {
        pt = performance.now();
        id = requestAnimationFrame(run);
      }
    };
  addEventListener(
    'wheel',
    (e) => {
      if (e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      // لوحة اللمس حركتها ناعمة من نفسها، فما نأخرها
      if (!e.deltaMode && Math.abs(e.deltaY) < 50 && to === null && !an) return;
      e.preventDefault();
      an = null;
      if (to === null) {
        at = scrollY;
        to = at;
      }
      to = Math.max(0, Math.min(lim(), to + e.deltaY * (e.deltaMode == 1 ? 32 : e.deltaMode == 2 ? innerHeight : 1)));
      go();
    },
    { passive: false },
  );
  for (const n of ['touchstart', 'pointerdown', 'keydown', 'halt']) addEventListener(n, stop, { passive: true });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]'),
      s = a && document.querySelector(a.hash);
    if (!s || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    const b = () => Math.min(lim(), Math.max(0, s.getBoundingClientRect().top + scrollY)),
      d = Math.abs(b() - scrollY);
    to = null;
    if (d > innerHeight * 1.3) {
      // مشوار بعيد: ستارة تغطي وتنكشف على المكان الجديد، بدون ما تمر الصفحات بسرعة
      an = null;
      history.replaceState(null, '', a.hash);
      return VEIL.go(a.hash.slice(1), () => {
        put(b());
        s.tabIndex = -1;
        s.focus({ preventScroll: true });
      });
    }
    R.classList.add('tv'); // وقت الانتقال بين الأقسام نوقف نقاط التوقف
    an = { a: scrollY, b, t: performance.now(), d: Math.min(1900, 800 + d * 0.4) };
    history.replaceState(null, '', a.hash);
    s.tabIndex = -1;
    s.focus({ preventScroll: true });
    go();
  });
}
// Scroll motion (Motion, from the makers of Framer Motion)
if (M && !calm) {
  const { animate, scroll, inView, stagger } = M;
  const lift = () => {
    $('wm').style.transform = `translateY(${-Math.min(scrollY, cov.clientHeight) * 0.06}px)`;
  };
  addEventListener('scroll', lift, { passive: true });
  lift();
  inView('.say', () => {
    animate('.say li', { y: [40, 0] }, { delay: stagger(0.09), type: 'spring', stiffness: 120, damping: 18 });
  });
}
