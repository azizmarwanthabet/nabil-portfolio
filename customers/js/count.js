// عدد الأعمال والصور والمجالات. كل رقم في الموقع يطلع من COUNT()، ولا رقم مكتوب باليد
// المشروع = عمل واحد. المجموعة = كل تصميم فيها عمل. من اللوحة: زر «كل صورة عمل لحاله»
// المونتاج والموشن: كل فيديو في قائمة "videos" حق القسم داخل data/site-data.js ينحسب عمل
const COUNT = (() => {
  // مجموعات البورتفوليو الأصلي: كل تصميم داخل صفحاتها عمل لحاله
  const MANY = new Set('01 11 13 14 15 26 27 28 29 30 31 32 33 34 35 40 43 44 45 46 47 48 49 50 51 52 55 56'.split(' ').map((n) => 'wpf' + n)),
    // صفحات كل قطعها لعمل واحد: وجهين لبطاقة، أو لقطات لنفس المحل
    ONE = new Set(['pf064', 'pf065', 'pf067', 'pf069', 'pf070', 'pf072', 'pf124']),
    // ما تنحسب صور: نسخ الشعارات بالأبيض والأسود، والمكرر، والشرح المكتوب
    SKIP = new Set(['pf007', 'pf042-4', 'pf043-3', 'pf044-1', 'pf020-1', 'pf021-1']),
    // نفس الشعار ظاهر في مجموعة الشعارات وفي مشروعه: ينحسب مرة وحدة في المجموع
    SAME = { wpf03: 'pf006-12', wpf05: 'pf006-4', wpf06: 'pf006-0', wpf08: 'pf006-6', wpf10: 'pf006-2' };
  const parts = (im) => {
    const p = (/^(pf\d{3})-/.exec(im) || [])[1];
    if (!p || !CUTS[p]) return [im];
    return SKIP.has(p) ? [] : CUTS[p].map((_, n) => p + '-' + n).filter((k) => !SKIP.has(k));
  };
  // by: رقم كل قسم بترتيبه في الموقع. null = القسم فاضي أو ما ينعرف رقمه، ويظهر شرطة
  return () => {
    const all = new Set(),
      pics = new Set(),
      sk = SITE.on ? SITE.raw.sk.filter((s) => s.on) : [];
    let extra = 0;
    const by = sk.map((s, i) => {
      const mine = new Set();
      for (const w of SITE.works.filter((w) => w.i == i)) {
        const P = w.im.map((im) => [im, parts(im)]).filter(([, k]) => k.length);
        P.forEach(([, k]) => k.forEach((x) => pics.add(x)));
        if (!P.length) continue;
        if (w.each || MANY.has(w.id)) P.forEach(([im, k]) => (ONE.has(im.slice(0, 5)) ? [k[0]] : k).forEach((x) => mine.add(x)));
        else mine.add(SAME[w.id] || w.id);
      }
      const vids = REEL.list(i).length;
      if (!vids && Number.isInteger(s.count) && s.count > 0) {
        extra += s.count;
        return s.count;
      }
      mine.forEach((x) => all.add(x));
      extra += vids;
      return mine.size + vids || null;
    });
    return { works: all.size + extra || null, images: pics.size || null, fields: sk.length || null, by };
  };
})();

// صف الأرقام تحت اسم نبيل. يبنيه about.js، و mag.js يشغله بعد ما يوقف رقم 7
const STATS = {
  el: null,
  build() {
    const c = COUNT(),
      L = [
        [c.works, 'عمل', 'Works'],
        [c.images, 'صورة', 'Images'],
        [c.fields, 'مجال', 'Fields'],
      ],
      a = document.createElement('a');
    a.className = 'sts';
    a.href = '#skills';
    a.innerHTML = L.map(([n, x, y]) => `<span><b data-n="${n || ''}">${n || '–'}</b><small><span data-ar>${x}</span><span data-en>${y}</span></small></span>`).join('');
    document.querySelector('.nls[data-l="1"]').append(a);
    this.el = a;
  },
  // مرة وحدة بس
  play() {
    if (this.on) return;
    this.on = true;
    this.el.classList.add('on');
    const B = [...this.el.querySelectorAll('b')].filter((b) => +b.dataset.n),
      t0 = performance.now(),
      run = (n) => {
        const u = Math.min(1, (n - t0) / 900),
          e = 1 - (1 - u) ** 3;
        for (const b of B) b.textContent = Math.max(1, Math.round(b.dataset.n * e));
        if (u < 1) requestAnimationFrame(run);
      };
    requestAnimationFrame(run);
  },
};

// الرقم المليان بالأعمال (.nw): شريط أرقام فوق بعض يطلع رقم رقم. لسنوات الخبرة (mag.js) ولعدد المهارات (تحت)
const ROLL = {
  at: (i) => `translateY(${-0.88 * i}em)`,
  // first: طلوع أول رقم، each: كل رقم بعده، last: وقفة آخر رقم. كلها بالملي ثانية
  play(e, first, each, last, delay = 0) {
    const n = e.children.length,
      all = first + Math.max(0, n - 2) * each + last,
      K = [{ transform: ROLL.at(-1), offset: 0, easing: 'cubic-bezier(.2,.8,.2,1)' }];
    for (let i = 0; i < n; i++) K.push({ transform: ROLL.at(i), offset: i == n - 1 ? 1 : (first + i * each) / all, easing: i == n - 2 ? 'cubic-bezier(.25,1.25,.5,1)' : 'cubic-bezier(.65,0,.15,1)' });
    return e.animate(K, { duration: all, delay, fill: 'backwards' });
  },
};

// عنوان المهارات: «15 مهارة». الرقم عدد الأقسام الظاهرة، ويعد مرة في كل زيارة للقسم
{
  const n = S.length,
    e = $('nsk'),
    box = e.parentNode,
    h = box.parentNode,
    SK = $('skills'),
    stay = ROLL.at(n - 1),
    [a, b] = h.querySelectorAll('.sr + span');
  e.innerHTML = Array.from({ length: n }, (_, i) => `<s>${i + 1}</s>`).join('');
  e.style.transform = stay;
  box.classList.toggle('two', n > 9);
  h.querySelectorAll('.sr').forEach((x) => (x.textContent = n + ' '));
  a.textContent = n > 2 && n < 11 ? 'مهارات' : 'مهارة';
  b.textContent = n == 1 ? 'Skill' : 'Skills';
  if (!calm) {
    let due = true; // زيارة جديدة ما عد فيها بعد
    e.style.transform = ROLL.at(-1);
    const go = () => {
      if (!due) return;
      // جاي من القائمة: ينتظر لين تنكشف الستارة
      if ($('veil')?.style.display == 'block') return requestAnimationFrame(go);
      due = false;
      e.style.transform = stay;
      ROLL.play(e, 200, 960 / Math.max(1, n - 2), 340); // المجموع ثانية ونص
    };
    COV.io(
      new IntersectionObserver(
        (l) => {
          for (const x of l) {
            if (x.target == h) x.isIntersecting && go();
            else {
              box.classList.toggle('live', x.isIntersecting);
              if (x.isIntersecting) continue;
              due = true;
              e.style.transform = ROLL.at(-1);
            }
          }
        },
        { rootMargin: '0px 0px -10% 0px' },
      ),
      SK,
      h,
    );
  }
}
