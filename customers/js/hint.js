// تلميح السحب وشريط التنقل السفلي: مكوّن واحد لكل صفحات الموقع. التصميم في css/hint.css
const HINT = (() => {
  // ماوس: الأسهم تنزل. لمس: تطلع
  const mouse = matchMedia('(hover:hover) and (pointer:fine)'),
    WAIT = 1500, // بعد ما يوقف الزائر
    GAP = 5, // بينه وبين اللي تحته
    chev = '<svg viewBox="0 0 28 13" aria-hidden="true"><path d="M2 11 14 2 26 11"/></svg>',
    side = (cls, name) => `<button type="button" class="${cls}" aria-label="${name}"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M6.500 3.500 12 9l-5.500 5.500"/></svg></button>`,
    // الشريط: السابق في بداية السطر والتالي في آخره، والرقم بينهم
    bar = (prev, next, n, N) => `${side(...prev)}<span class="wbar-n"><i>${chev}</i><output dir="ltr">${n} / ${N}</output></span>${side(...next)}`;
  // ===== شريط الأقسام: نفسه في كل الأقسام. o.L: [اللون، الاسم، طول الخط من 1] لكل مشروع أو مجموعة =====
  const dock = (o) =>
    `<div class="dock-w"><div class="sh-ar wbar dock" role="group" aria-label="${o.label}">${bar(['dk-pr', o.prev], ['dk-nx', o.next], 1, o.L.length).replace(
      '</output>',
      `</output><nav class="dock-n" aria-label="${o.parts}"${o.L.length > 9 ? ' style="--dp:2px"' : ''}>${o.L.map(([c, name, n = 1]) => `<button type="button" style="--g:${c};--n:${n}" aria-label="${name}"><i></i></button>`).join('')}</nav>`,
    )}</div></div>`;
  // يربط الشريط بالقسم: step(1 أو -1) للسهمين، و go(رقم) للألوان
  const run = (root, step, go, sig) => {
    const e = root.querySelector('.dock'),
      n = e.querySelector('.dock-n'),
      b = [e.querySelector('.dk-pr'), e.querySelector('.dk-nx')],
      L = [...n.children];
    let was = -1,
      on = null;
    b.forEach((b, k) => b.addEventListener('click', () => step(k ? 1 : -1), { signal: sig }));
    n.addEventListener('click', (v) => (v = L.indexOf(v.target.closest('button'))) >= 0 && go(v), { signal: sig });
    return {
      e,
      show: (v) => v !== on && e.classList.toggle('on', (on = v)),
      at(k) {
        if (k == was) return;
        was = k;
        e.querySelector('output').value = `${k + 1} / ${L.length}`;
        L.forEach((b, i) => (i == k ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
      },
      ends: (...v) => v.forEach((v, k) => b[k].o !== v && b[k].setAttribute('aria-disabled', (b[k].o = v))),
      color: (k, c) => L[k].style.setProperty('--g', c),
    };
  };
  // لون المشروع كما هو. والغامق اللي يضيع فوق الشريط الأسود يفتح بنفس درجته لين ينشاف
  const line = (c) => {
    if (!/^#[\da-f]{6}$/i.test(c)) return '#c9c9cf';
    const V = [1, 3, 5].map((i) => parseInt(c.substr(i, 2), 16)),
      lum = (V) => V.reduce((s, v, i) => s + [0.2126, 0.7152, 0.0722][i] * ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4), 0);
    if (lum(V) >= 0.1) return c;
    const a = Math.max(...V),
      b = Math.min(...V),
      h = V.map((v) => (v - b) / (a - b || 1)), // الدرجة
      s = a - b < 12 ? 0 : Math.min(0.75, (a - b) / (a + b)),
      at = (l) => h.map((v) => Math.round(255 * (l + (v - 0.5) * 2 * s * Math.min(l, 1 - l))));
    let l = 0.2;
    while (lum(at(l)) < 0.12) l += 0.01;
    return `rgb(${at(l).join()})`;
  };
  // اللون الأساسي في صورة أو عدة صور: أكثر درجة لونية حاضرة
  const tone = async (U) => {
    const S = 32,
      x = Object.assign(document.createElement('canvas'), { width: S, height: S }).getContext('2d', { willReadFrequently: true }),
      T = Array.from({ length: 13 }, () => [0, 0, 0, 0]);
    for (const u of U) {
      const m = new Image();
      m.src = u;
      try {
        await m.decode();
      } catch (e) {
        continue;
      }
      x.clearRect(0, 0, S, S);
      x.drawImage(m, 0, 0, S, S);
      const D = x.getImageData(0, 0, S, S).data;
      for (let i = 0; i < D.length; i += 4) {
        const [r, g, b, al] = D.subarray(i, i + 4),
          a = Math.max(r, g, b),
          d = a - Math.min(r, g, b);
        if (al < 200) continue;
        const gray = d < 28 || d / a < 0.18,
          h = gray ? 12 : Math.floor((((a == r ? (g - b) / d + 6 : a == g ? (b - r) / d + 2 : (r - g) / d + 4) % 6) + 0.25) * 2) % 12,
          w = gray ? 1 : d / 255;
        [r, g, b].forEach((v, k) => (T[h][k] += v * w));
        T[h][3] += w;
      }
    }
    // الأبيض والرمادي بس إذا ما فيه لون
    const g = T.pop();
    let t = T.sort((a, b) => b[3] - a[3])[0];
    if (t[3] < S * S * U.length * 0.004) t = g;
    return t[3] ? '#' + t.slice(0, 3).map((v) => Math.round(v / t[3]).toString(16).padStart(2, '0')).join('') : '';
  };
  const B = document.createElement('div');
  B.id = 'hint';
  B.setAttribute('aria-hidden', 'true');
  B.innerHTML = `<i>${chev}${chev}</i><b></b>`;
  document.body.append(B);

  let tm = 0,
    off = 0,
    on = false,
    told = 0; // كم مرة ظهر الكلام في هذي الزيارة
  try {
    told = +sessionStorage.getItem('nabil.hint') || 0;
  } catch (e) {}
  const quiet = new Set(), // أقسام نزل فيها الزائر ثلاثة أعمال لحاله
    open = (id) => $(id) && !$(id).hidden,
    // الصفحة اللي قدام الزائر الآن
    page = () => (open('cs') ? $('cs') : open('pg') ? $('pg') : null),
    left = (p) => (p ? p.scrollHeight - p.clientHeight - p.scrollTop : R.scrollHeight - innerHeight - scrollY),
    // شي ثاني شغال: افتتاحية، بحث، تكبير، أو انتقال
    busy = () =>
      document.hidden ||
      ['intro', 'tv', 'ex'].some((c) => R.classList.contains(c)) ||
      ['fd', 'sv', 'pr'].some(open) ||
      !!document.querySelector('.cs-z:not([hidden]),.cs-ov,.trip .nmk:not(.in),#pg:not([hidden]) .nf-mv') ||
      !!$('veil')?.checkVisibility({ visibilityProperty: true });

  // كل زر أو كلام في وسط الشاشة، حتى ما يجلس التلميح فوقه
  const walls = (p) => {
    const L = [],
      x0 = innerWidth / 2 - B.offsetWidth / 2 - GAP,
      x1 = innerWidth / 2 + B.offsetWidth / 2 + GAP,
      add = (r) => r.width && r.right > x0 && r.left < x1 && r.bottom > innerHeight * 0.2 && r.top < innerHeight && L.push([r.top, r.bottom, r.left, r.right]),
      seen = (e) => !e.closest('[inert]') && e.checkVisibility({ visibilityProperty: true }),
      tiny = (e) => {
        const r = e.getBoundingClientRect();
        return r.height < 130 && r.width < innerWidth * 0.7;
      },
      near = (e) => {
        const r = e.getBoundingClientRect();
        return r.bottom > 0 && r.top < innerHeight && r.height > 0;
      },
      roots = p ? [...p.children] : [document.querySelector('.bar'), ...document.querySelectorAll('body > section,body > footer')];
    for (const o of roots) {
      // الشريط الثابت مقاسه غير مقاس اللي داخله
      if (!o || (!near(o) && !o.querySelector('.dk') && !o.matches('.wbar'))) continue;
      for (const e of [o, ...o.querySelectorAll('.dk,.wbar,.bs-o,button,a,input,.sh-o')])
        // أيقونات صفحة نبيل تسبح طول الوقت، فما تحدد المكان
        if (e.matches('.dk,.wbar,.bs-o,button,a,input,.sh-o') && !e.closest('#deep') && near(e) && seen(e)) {
          // كرت كبير أو سطر كامل أرضية مش زر
          if (e.matches('.dk,.wbar,.bs-o') || tiny(e)) add(e.getBoundingClientRect());
        }
      const T = document.createTreeWalker(o, NodeFilter.SHOW_TEXT),
        g = document.createRange();
      while (T.nextNode()) {
        const t = T.currentNode;
        if (!t.data.trim() || !near(t.parentElement) || !seen(t.parentElement)) continue;
        // كلام الزر محسوب مع الزر
        const own = t.parentElement.closest('button,a');
        if (own && tiny(own)) continue;
        g.selectNodeContents(t);
        for (const r of g.getClientRects()) add(r);
      }
    }
    return L;
  };
  // أقرب مكان فاضي من تحت، أو null
  const spot = (L, w, h) => {
    const l = (innerWidth - w) / 2;
    let y = innerHeight - 14; // أسفل التلميح
    for (let k = 0; k < 40; k++) {
      const hit = L.filter(([a, b, c, d]) => a < y + GAP && b > y - h && c < l + w && d > l);
      if (!hit.length) return y;
      y = Math.min(...hit.map((r) => r[0])) - GAP - 1;
      if (y - h < innerHeight * 0.3) return null;
    }
    return null;
  };

  const hide = () => {
    if (!on) return;
    on = false;
    B.classList.remove('h-on');
    // الحركة توقف بعد ما يختفي
    clearTimeout(off);
    off = setTimeout(() => B.classList.remove('h-go'), 200);
  };
  // فوق الورق (المهارات، وصفحات «من أنا» الفاتحة) يصير غامق
  const ink = () => {
    const y = innerHeight - parseFloat(B.style.bottom),
      over = (e) => ((e = e.getBoundingClientRect()), e.top < y && e.bottom > y);
    B.classList.toggle('h-ink', !page() && (over($('skills')) || ($('nlv').classList.contains('sheet') && over($('nlv')))));
  };
  const show = () => {
    const p = page();
    if (busy()) return (tm = setTimeout(show, 600));
    const more = left(p) > 24;
    if (p?.id == 'cs') p.classList.toggle('cs-last', !more);
    if (!more || (p?.id == 'pg' && quiet.has(location.hash))) return;
    clearTimeout(off);
    B.classList.remove('h-go');
    B.classList.toggle('h-dn', mouse.matches);
    B.dir = ar() ? 'rtl' : 'ltr';
    B.lastChild.textContent = mouse.matches ? tr('انزل', 'Scroll down') : tr('اسحب لفوق', 'Swipe up');
    B.classList.toggle('h-tx', told < 2);
    const L = walls(p),
      i = B.firstChild,
      bare = spot(L, i.offsetWidth, i.offsetHeight);
    let y = bare;
    if (told < 2) {
      // الكلام يظهر إذا له مكان قريب، وإلا الأسهم لحالها
      const full = spot(L, B.offsetWidth, B.offsetHeight);
      if (full !== null && bare - full < 60) y = full;
      else B.classList.remove('h-tx');
    }
    if (y === null) return;
    if (B.classList.contains('h-tx')) {
      told++;
      try {
        sessionStorage.setItem('nabil.hint', told);
      } catch (e) {}
    }
    B.style.bottom = innerHeight - y + 'px';
    ink();
    on = true;
    B.classList.add('h-go', 'h-on');
  };
  const wake = () => {
    hide();
    clearTimeout(tm);
    tm = setTimeout(show, WAIT);
  };
  const moved = (e) => {
    // التمرير الجانبي وصناديق داخل الصفحة ما تحسب
    if (e.target != document && e.target != $('pg') && e.target != $('cs')) return;
    const p = e.target == document ? null : e.target;
    // العرض الهادي (تقليل الحركة): الأعمال تحت بعض بدون شريط
    if (p?.id == 'pg' && !p.querySelector('.sh') && [...p.querySelectorAll('.cz')].filter((c) => c.getBoundingClientRect().bottom < 0).length >= 3) quiet.add(location.hash);
    if (p?.id == 'cs') p.classList.toggle('cs-last', left(p) <= 24);
    wake();
  };
  addEventListener('scroll', moved, { capture: true, passive: true });
  for (const n of ['resize', 'lang', 'popstate']) addEventListener(n, wake);
  // الضغطة تفتح شي أو تنقل الزائر
  for (const n of ['click', 'visibilitychange']) document.addEventListener(n, wake, true);
  // فتح أو إغلاق صفحة أو بحث أو تكبير
  const eye = new MutationObserver(wake);
  // كلاسات <html> تنكتب كثير بدون ما تتغير، فاللي يهم بداية الانتقالات ونهايتها بس
  let was = busy();
  new MutationObserver(() => {
    const b = busy();
    if (b == was) return;
    was = b;
    wake();
  }).observe(R, { attributes: true, attributeFilter: ['class'] });
  for (const id of ['fd', 'sv', 'pg', 'cs']) eye.observe($(id), { attributes: true, attributeFilter: ['hidden'], subtree: id == 'cs' });
  // الورق ينكشف بعد ما يظهر التلميح في أول صفحة
  new MutationObserver(() => on && ink()).observe($('nlv'), { attributes: true, attributeFilter: ['class'] });
  wake();
  return { bar, dock, run, line, tone, past: () => quiet.add(location.hash) };
})();
