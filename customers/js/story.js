// جديدنا: ملفات نبيل الحديثة ستوري. تضاف من القائمة NEW في js/core.js، وطول ما هي فاضية تظهر نماذج توضيحية
const STORY = { open() {}, list: () => [] };
{
  const G5 = [0, 8, 4, 5, 14],
    ul = $('stl'),
    V = $('sv'),
    MS = 6500,
    cap = {
      0: ['علامة تنحفظ من أول نظرة', 'A mark you remember at first sight'],
      8: ['العلبة تبيع قبل البائع', 'The box sells before the seller does'],
      4: ['بوست يوقّف الإصبع', 'A post that stops the thumb'],
      5: ['الفيلم كله في صورة', 'A whole film in one picture'],
      14: ['لما يتحرك التصميم يوصل', 'When design moves, it lands'],
    };
  // أعمال نبيل من اللوحة: كل عمل حلقة، وكل صورة فيه شريط. بدون أي أعمال تظهر النماذج
  const flat = (W) => W.flatMap((w, g) => w.im.map((p, j) => ({ i: w.i, id: w.id, g, p, j, f: w.f, t: w.n, d: w.t }))),
    fresh = SITE.works.filter((w) => w.nw),
    home = SITE.works.length || !SITE.demos ? flat(fresh) : NEW.length ? NEW : G5.map((i) => ({ i: ID.indexOf(i), demo: true })).filter((o) => o.i >= 0);
  let L = home;
  const img = (o) => (o.p ? PIX.get(o.p) : o.img),
    key = (o) => o.id || o.img || 'd' + ID[o.i],
    nm = (o) => (o.t ? tr(...o.t) : tr(S[o.i][0], S[o.i][1])),
    sub = (o) => (o.demo ? tr(...cap[ID[o.i]]) : [tr(S[o.i][0], S[o.i][1]), o.d && tr(...o.d)].filter(Boolean).join('، '));
  let seen = {};
  try {
    seen = JSON.parse(localStorage.getItem('nabil.st') || '{}');
  } catch (e) {}
  const rings = () => {
    ul.innerHTML = home.map(
      (o, n) =>
        o.j ? '' : `<li><button type="button" data-n="${n}" class="${seen[key(o)] ? 'sn' : ''}"><span><svg class="rg" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47.500" pathLength="100"/></svg><i>${img(o) ? `<img ${o.p ? `data-pic="${o.p}" style="object-position:${o.f[0]}% ${o.f[1]}%"` : 'loading="lazy"'} src="${img(o)}" alt="">` : `<svg viewBox="0 0 200 134" aria-hidden="true">${S[o.i][3]}</svg>`}</i></span>${nm(o)}</button></li>`,
    ).join('');
    for (const b of ul.querySelectorAll('button')) b.onclick = () => ((L = home), open(+b.dataset.n, b));
  };
  let k = 0,
    t = 0,
    last = 0,
    id = 0,
    hold = false,
    from = null;
  const put = () => {
    const o = L[k],
      i = o.i,
      u = img(o);
    seen[key(o)] = 1;
    try {
      localStorage.setItem('nabil.st', JSON.stringify(seen));
    } catch (e) {}
    t = 0;
    V.className = S[i][2][0];
    V.querySelector('.sbr').innerHTML = L.map((_, n) => `<i><b style="transform:scaleX(${n < k ? 1 : 0})"></b></i>`).join('');
    V.querySelector('.sfg').innerHTML = u
      ? `<img ${o.p ? `class="fit" data-pic="${o.p}"` : ''} src="${u}" alt="${nm(o)}">`
      : `<canvas role="img" aria-label="${tr('نموذج متحرك', 'Animated sample')}: ${nm(o)}"></canvas>`;
    V.querySelector('h2').textContent = nm(o);
    V.querySelector('.scp').textContent = sub(o);
    V.querySelector('.sdm').hidden = !!u;
    V.querySelector('.sw1').href =
      `https://wa.me/${ME.wa}?text=` +
      encodeURIComponent(tr(`السلام عليكم نبيل، شفت (${nm(o)}) في موقعك وأشتي مثله.`, `Hi Nabil, I saw (${nm(o)}) on your site and want one like it.`));
    if (!calm)
      for (const [e, d] of [
        ['.sfg', 0],
        ['h2', 90],
        ['.scp', 160],
      ])
        V.querySelector(e).animate(
          [
            { opacity: 0, transform: e == '.sfg' ? 'scale(1.06)' : 'translateY(26px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 620, delay: d, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' },
        );
  };
  const step = (d) => {
    if (k + d < 0) {
      t = 0;
      return;
    }
    if (k + d >= L.length) return close();
    k += d;
    put();
  };
  const tick = (n) => {
    id = 0;
    if (V.hidden) return;
    const dt = Math.min(60, n - (last || n));
    last = n;
    if (!hold) t += dt;
    const c = V.querySelector('.sfg canvas');
    if (c) {
      const w = c.clientWidth,
        h = c.clientHeight,
        d = Math.min(devicePixelRatio || 1, 2, 1400 / Math.max(1, w)),
        W = (w * d) | 0,
        Q = (h * d) | 0;
      if (c.width != W || c.height != Q) {
        c.width = W;
        c.height = Q;
      }
      const x = c.getContext('2d'),
        z = Math.max(W / 160, Q / 100);
      x.setTransform(z, 0, 0, z, W / 2, Q / 2);
      x.globalAlpha = 1;
      x.direction = ar() ? 'rtl' : 'ltr';
      LAB.demo(x, L[k].i, calm ? 3.6 : 0.35 + t / 1000);
    }
    const b = V.querySelectorAll('.sbr b')[k];
    if (b) b.style.transform = `scaleX(${calm ? 1 : Math.min(1, t / MS)})`;
    if (t >= MS && !calm) step(1);
    if (!V.hidden) id = requestAnimationFrame(tick);
  };
  const open = (g, b) => {
    from = b;
    k = g;
    V.hidden = false;
    V.dir = ar() ? 'rtl' : 'ltr';
    V.setAttribute('aria-label', tr('أعمال نبيل', "Nabil's work"));
    R.classList.add('stv');
    V.innerHTML = `<div class="sbr" dir="${V.dir}"></div><div class="sfg"></div><button type="button" class="stp sn1" aria-label="${tr('اللي بعده', 'Next')}"></button><button type="button" class="stp sp1" aria-label="${tr('اللي قبله', 'Previous')}"></button><button type="button" class="sx gl" aria-label="${tr('إغلاق', 'Close')}"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M4 4l10 10M14 4L4 14"/></svg></button><div class="sft"><small class="sdm">${tr('نموذج توضيحي', 'Illustrative sample')}</small><h2></h2><p class="scp"></p><a class="kb sw1" target="_blank" rel="noopener">${tr('أشتي مثله', 'I want one like this')}</a></div>`;
    V.querySelector('.sx').onclick = close;
    V.querySelector('.sn1').onclick = () => !moved && step(1);
    V.querySelector('.sp1').onclick = () => !moved && step(-1);
    last = 0;
    put();
    V.querySelector('.sx').focus({ preventScroll: true });
    if (!calm) {
      const r = (b.querySelector('span') || b).getBoundingClientRect(),
        x = r.left + r.width / 2,
        y = r.top + r.height / 2;
      V.animate(
        [{ clipPath: `circle(${r.width / 2}px at ${x}px ${y}px)` }, { clipPath: `circle(150vmax at ${x}px ${y}px)` }],
        { duration: 620, easing: 'cubic-bezier(.65,0,.15,1)' },
      );
    }
    if (!id) id = requestAnimationFrame(tick);
  };
  const close = () => {
    if (V.hidden) return;
    R.classList.remove('stv');
    const end = () => {
      V.hidden = true;
      V.innerHTML = '';
      V.style.transform = '';
    };
    rings();
    if (calm) end();
    else
      V.animate([{ opacity: 1, transform: V.style.transform || 'none' }, { opacity: 0, transform: 'translateY(12vh) scale(.94)' }], {
        duration: 260,
        easing: 'ease-in',
      }).onfinish = end;
(from?.isConnected ? from : ul.querySelector(`[data-n="${from?.dataset?.n || 0}"]`))?.focus({ preventScroll: true });
  };
  // ضغطة مطوّلة توقفه، وسحبة لتحت تقفله
  let y0 = 0,
    dy = 0,
    t1 = 0,
    moved = false;
  V.addEventListener('pointerdown', (e) => {
    y0 = e.clientY;
    dy = 0;
    t1 = performance.now();
    moved = false;
    hold = true;
  });
  V.addEventListener('pointermove', (e) => {
    if (!hold) return;
    dy = Math.max(0, e.clientY - y0);
    if (dy > 8) {
      moved = true;
      V.style.transform = `translateY(${dy * 0.7}px) scale(${1 - Math.min(0.1, dy / 4000)})`;
    }
  });
  for (const n of ['pointerup', 'pointercancel', 'pointerleave'])
    V.addEventListener(n, () => {
      if (!hold) return;
      hold = false;
      if (performance.now() - t1 > 320) moved = true;
      if (dy > 110) close();
      else V.style.transform = '';
      dy = 0;
    });
  V.addEventListener('keydown', (e) => {
    if (e.key == 'Escape') close();
    if (e.key == 'ArrowLeft') step(ar() ? 1 : -1);
    if (e.key == 'ArrowRight') step(ar() ? -1 : 1);
    if (e.key == 'Tab') {
      const f = [...V.querySelectorAll('button,a')],
        i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus();
    }
  });
  STORY.show = (W, n, b) => {
    L = flat(W);
    open(L.findIndex((o) => o.g == n), b);
  };
  STORY.open = (n) => ((L = home), open(n, ul.querySelectorAll('button')[n]));
  STORY.list = () => home.map((o) => [nm(o), sub(o), o.i]);
  addEventListener('lang', rings);
  $('new').hidden = !home.length;
  rings();
}
