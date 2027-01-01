// عرض أعمال نبيل: كل مشروع مسرح بلونه داخل صفحة القسم، ويفتح كعرض كامل (#cs). أماكن القص والأشكال في looks.js
const CASES = (() => {
  const C = $('cs'),
    RATIO = 2400 / 1697, // نسبة صفحة البورتفوليو
    SRC = [3508, 2480], // مقاس الصفحات الأصلية، ومنها مقصوصة ملفات assets/works
    page = (k) => (/^pf(\d{3})-/.exec(k) || [])[1],
    esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'),
    phone = () => innerWidth <= 760;
  // قطعة = تصميم واحد مقصوص من صفحته. الصورة اللي ما لها خريطة تبقى كاملة
  const AW = {}, // عرض الصور المرفوعة الأصلي
    AR = {}, // نسب الصور المرفوعة من اللوحة، تنعرف بعد التحميل
    whole = (im) => ({ im, x: 0, y: 0, w: 1, h: 1, ar: page(im) ? RATIO : AR[im] || 1.25, all: true, free: !page(im) }),
    pieces = (w) =>
      w.im.flatMap((im, g) => {
        const p = page(im),
          L = p && CUTS['pf' + p];
        return (L || [null]).map((c, n) => {
          if (!c) return { ...whole(im), g };
          const [x, y, W, H] = c.map((v) => v / 1e4),
            ar = (W / H) * RATIO,
            // زوايا التصاميم المدوّرة تنقص بنفس استدارتها، حتى ما يظهر لون الصفحة
            r = SQUARE.has(+p) ? 0 : Math.min(W > 0.55 ? 0.026 : 0.036, Math.max(0.0125, (+p > 41 && +p < 51 ? 0.106 : 0.075) * Math.min(W, H / RATIO)));
          return { im, g, n, x, y, w: W, h: H, ar, rx: (r / W) * 100, ry: (r / W) * 100 * ar };
        });
      }),
    look = (w) => LOOKS['pf' + page(w.im[0])] || { k: w.im.length > 1 ? 'collage' : 'solo', bg: '' };
  const pct = (v) => +(v * 100).toFixed(3) + '%',
    native = (p) => p.free ? AW[p.im] || 9e3 : VEC.has(`pf${page(p.im)}-${p.n}`) ? 9e3 : Math.round((p.x + p.w) * SRC[0]) - Math.round(p.x * SRC[0]),
    sheet = (im) => `assets/works/pf${page(im)}.webp`,
    crop = (p) => `width:${pct(1 / p.w)};height:${pct(1 / p.h)};left:${pct(-p.x / p.w)};top:${pct(-p.y / p.h)}`,
    // كل تصميم له ملفه مقصوص من الأصل بدقته الكاملة، والمتصفح يختار الحجم المناسب للشاشة. لو الملف ناقص ينقص من صفحته
    // المقاسات الجاهزة لكل تصميم (tools/images.py يصنعها): [العرض، نهاية الاسم، موجود لو التصميم أعرض من كذا]
    STEPS = [[320, '-320', 400], [640, '-s', 760], [1080, '-1080', 1300], [1600, '-1600', 2000]],
    steps = (u, n) => [...STEPS.filter((s) => n > s[2]).map((s) => `${u}${s[1]}.webp ${s[0]}w`), `${u}.webp ${n}w`].join(', '),
    // w: العرض على الشاشة بالبكسل. lazy: ما يتحمل إلا لما يقرب
    file = (p, w, lazy = !w) => {
      const z = (w ? `sizes="${Math.ceil(w * 1.06)}px"` : 'sizes="auto, (max-width: 760px) 94vw, 50vw"') + (lazy ? ' loading="lazy"' : '');
      if (p.free) return `data-free data-pic="${p.im}"${lazy ? ' loading="lazy"' : ''} src="${PIX.get(p.im)}"`;
      // الصفحة كاملة: النسخة الأكبر هي الأصل بمقاسه الكامل
      if (p.all) return `data-im="${p.im}" data-c="" srcset="${sheet(p.im).replace('.webp', '-640.webp')} 640w, ${sheet(p.im)} 1200w, ${PIX.get(p.im)} 2400w, assets/works/pf${page(p.im)}-f.webp ${SRC[0]}w" ${z} src="${PIX.get(p.im)}"`;
      const u = `assets/works/pf${page(p.im)}-${p.n}`,
        n = native(p);
      if (VEC.has(`pf${page(p.im)}-${p.n}`)) return `data-im="${p.im}" data-c="${crop(p)}" src="${u}.svg"`;
      return `data-im="${p.im}" data-c="${crop(p)}" ${n > 400 ? `srcset="${steps(u, n)}" ` : ''}${z} src="${u}.webp"`;
    },
    pc = (p, tag = 'span', at = '', w = 0, lazy) =>
      `<${tag} class="cz-p"${at} data-k="${p.im}:${p.all ? 'a' : p.n}" style="--ar:${p.ar.toFixed(4)}${p.rx ? `;border-radius:${p.rx.toFixed(2)}%/${p.ry.toFixed(2)}%` : ''}"><img ${file(p, w, lazy)} decoding="async" alt="" draggable="false"></${tag}>`;
  // لون الكلام فوق لون المشروع: الأوضح من الأبيض والأسود
  const lum = (h) => {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    },
    paint = (bg) => (bg ? `--cb:${bg};--ci:${lum(bg) > 0.2 ? '#111113' : '#fff'}` : '');
  // صفوف متساوية الارتفاع بدون أي قص، وبدون قطعة وحيدة في الأخير
  const rows = (P, T) => {
    const sum = P.reduce((a, p) => a + p.ar, 0),
      n = Math.min(P.length, Math.max(1, Math.round(sum / T))),
      out = [];
    let i = 0,
      left = sum;
    for (let r = 0; r < n; r++) {
      const goal = left / (n - r),
        row = [];
      let s = 0;
      while (i < P.length && P.length - i > n - r - 1 && (!row.length || r == n - 1 || s + P[i].ar / 2 <= goal)) {
        s += P[i].ar;
        row.push(P[i++]);
      }
      left -= s;
      out.push(row);
    }
    return out;
  };
  const wall = (w) => {
    const P = pieces(w),
      a = P.filter((p) => !p.g),
      b = P.filter((p) => p.g == 1),
      two = a.length == b.length;
    return `<div class="cz-wall">${a.map((p, i) => `<span class="cz-lg" style="--i:${i % 10}">${pc(p)}${two ? pc(b[i]) : ''}</span>`).join('')}</div>`;
  };
  const inks = `<div class="cz-ink" role="group"><button type="button" data-ink="0" aria-pressed="true">${'%c'}</button><button type="button" data-ink="1" aria-pressed="false">${'%b'}</button></div>`,
    inkBar = () => inks.replace('%c', tr('بالألوان', 'In color')).replace('%b', tr('بالأسود', 'In black'));
  // ===== تكوين المسرح لكل نوع =====
  const stage = (w, full) => {
    const o = look(w),
      all = pieces(w),
      P = o.s ? o.s.map((i) => all[i]).filter(Boolean) : all,
      take = (n) => P.slice(0, n);
    switch (o.k) {
      case 'wall':
        return wall(w);
      case 'board':
        return `<div class="cz-cov">${pc(P[0])}</div><div class="cz-side">${P.slice(1, 4).map((p) => pc(p)).join('')}</div>`;
      case 'feed': {
        const n = full ? 3 : 2,
          c = Array.from({ length: n }, () => []);
        for (let i = 0; i < n * 3; i++) c[i % n].push(P[(i + ((i / n) | 0) * (P.length % n ? 0 : 1)) % P.length]);
        return `<div class="cz-cols">${c.map((l, i) => `<div style="--d:${i % 2 ? -1 : 1}">${l.map((p) => pc(p)).join('')}</div>`).join('')}</div>`;
      }
      case 'fan': {
        const F = take(full ? 5 : 3),
          m = (F.length - 1) / 2;
        // نص القائمة أول قطعة فوق الكل
        return `<div class="cz-fan" style="--n:${F.length}">${F.map((p, i) => `<i style="--k:${i - m};--ar:${p.ar.toFixed(3)};z-index:${9 - Math.abs(i - m) * 2}">${pc(p)}</i>`).join('')}</div>`;
      }
      case 'strip':
        return `<div class="cz-strip" tabindex="-1">${P.map((p) => pc(p)).join('')}</div>`;
      case 'lineup':
        return `<div class="cz-line">${take(full ? 5 : 3).map((p) => `<div class="cz-cov">${pc(p)}</div>`).join('')}</div>`;
      case 'duo':
        return `<div class="cz-duo">${take(2).map((p) => pc(p)).join('')}</div>`;
      case 'solo':
        return `<div class="cz-solo">${pc(P[0])}</div>`;
      default:
        return `<div class="cz-rows">${rows(P, Math.sqrt(P.reduce((a, p) => a + p.ar, 0) * (phone() ? 1.1 : full ? 2.4 : 1.4)))
          .map((r) => `<div>${r.map((p) => pc(p)).join('')}</div>`)
          .join('')}</div>`;
    }
  };
  const LOW = ['wall', 'strip', 'lineup', 'collage']; // المسرح بعرض الشاشة والاسم تحته
  const card = (w, j, full, flip) => {
    const o = look(w);
    return `<article class="cz is-${o.k} ${full ? 'cz-full' : 'cz-half'}${full && LOW.includes(o.k) ? ' cz-low' : ''}${flip ? ' cz-flip' : ''}" data-w="${j}" style="${paint(o.bg)}"><div class="cz-st" aria-hidden="true">${stage(w, full)}</div><div class="cz-tx">${w.nw ? NB() : ''}<h4><button type="button" data-w="${j}">${tr(...w.n)}</button></h4>${tr(...w.t) ? `<p>${tr(...w.t)}</p>` : ''}${o.k == 'wall' ? inkBar() : ''}</div></article>`;
  };
  // إيقاع الصفحة: مشروع بعرض الشاشة، بعده اثنين جنب بعض
  const layout = (L) => {
    let h = '',
      i = 0,
      wide = true,
      flip = false;
    while (i < L.length) {
      const left = L.length - i;
      if (left == 1 || (wide && left != 2)) {
        h += `<div class="cz-row">${card(...L[i++], true, flip)}</div>`;
        flip = !flip;
      } else h += `<div class="cz-row cz-two">${card(...L[i++], false)}${card(...L[i++], false)}</div>`;
      wide = !wide;
    }
    return h;
  };
  const html = (W) => {
    const grp = (w) => {
      const p = +page(w.im[0]);
      return GROUPS.findIndex((g) => p >= g[0] && p <= g[1]);
    };
    const B = [];
    W.forEach((w, j) => {
      const g = grp(w),
        b = B.find((x) => x.g == g);
      b ? b.L.push([w, j]) : B.push({ g, L: [[w, j]] });
    });
    if (SHOW.on()) return SHOW.html(W, B.map((b) => ({ name: b.g >= 0 && B.length > 1 ? tr(GROUPS[b.g][2], GROUPS[b.g][3]) : '', L: b.L })));
    return `<div class="cz-all"><h3>${tr('من أعمال نبيل', 'Work by Nabil')}</h3>${B.map((b) => (b.g >= 0 && B.length > 1 ? `<h3 class="cz-g">${tr(GROUPS[b.g][2], GROUPS[b.g][3])}</h3>` : '') + layout(b.L)).join('')}</div>`;
  };
  // صورة انقطع تحميلها: نعيد نفس الرابط 3 مرات، بعدها البديل من صفحته وله 3 مرات، وبعدها نوقف.
  // العدد محسوب لكل صورة ويبدأ من جديد مرة وحدة بس، عند البديل، فما فيه إعادة بلا نهاية
  const WAIT = [500, 1500, 4000],
    tries = new WeakMap();
  addEventListener(
    'error',
    (e) => {
      const m = e.target;
      if (m?.tagName != 'IMG' || !(m.dataset.im || 'pic' in m.dataset || tries.has(m)) || !m.getAttribute('src')) return;
      const n = tries.get(m) || 0;
      if (n < WAIT.length) {
        tries.set(m, n + 1);
        // لون الانتظار يبقى لين تنجح أو تخلص المحاولات
        e.stopPropagation();
        setTimeout(() => m.isConnected && m.setAttribute('src', m.getAttribute('src')), WAIT[n]);
        return;
      }
      if (!m.dataset.im) return;
      tries.set(m, 0);
      e.stopPropagation();
      // right/bottom: في العربي المتصفح يتجاهل left لو الجهتين محددة
      m.style.cssText = m.dataset.c && m.dataset.c + ';right:auto;bottom:auto';
      m.removeAttribute('srcset');
      m.removeAttribute('sizes');
      m.src = PIX.get(m.dataset.im);
      delete m.dataset.im;
    },
    true,
  );
  // صورة مرفوعة من اللوحة: نسبتها تنعرف بعد التحميل
  const measure = (e) => {
    const m = e.target;
    if (m.tagName == 'IMG' && 'free' in m.dataset && m.naturalWidth) {
      const a = (m.naturalWidth / m.naturalHeight).toFixed(4);
      AR[m.dataset.pic] = +a;
      AW[m.dataset.pic] = m.naturalWidth;
      m.parentNode.style.setProperty('--ar', a);
      if (m.parentNode.parentNode.tagName == 'I') m.parentNode.parentNode.style.setProperty('--ar', a);
    }
  };
  const ink = (box, v) => {
    box.classList.toggle('cz-bw', v == 1);
    for (const b of box.querySelectorAll('[data-ink]')) b.setAttribute('aria-pressed', b.dataset.ink == v);
  };
  // ===== أعمدة السوشيال تنزلق مع التمرير =====
  let raf = 0;
  const slide = (root) => {
    raf = 0;
    const H = innerHeight;
    for (const c of root.querySelectorAll('.cz-cols')) {
      const r = c.getBoundingClientRect();
      if (r.bottom > -50 && r.top < H + 50) c.style.setProperty('--s', (((r.top + r.height / 2) / H - 0.5) * 2).toFixed(3));
    }
  };
  let W = [],
    sec = 0,
    cur = -1,
    P = [],
    from = null,
    pushed = false,
    soon = 0,
    z = -1,
    lone = null, // العارض مفتوح لحاله بدون صفحة المشروع، وهذا اللي ينادى بعد الإغلاق
    wide = 0;
  const mount = (root, works, i) => {
    W = works;
    sec = i;
    root.querySelector('.wk')?.addEventListener('load', measure, true);
    const box = root.querySelector('.cz-all');
    if (!box) return SHOW.on() && SHOW.mount(root, works, i);
    box.addEventListener('click', (e) => {
      const k = e.target.closest('[data-ink]');
      if (k) return ink(k.closest('.cz'), k.dataset.ink);
      const a = e.target.closest('.cz');
      if (a) open(+a.dataset.w, a, true);
    });
    if (!calm) slide(root);
  };
  if (!calm)
    $('pg').addEventListener(
      'scroll',
      () => {
        if (SHOW.on()) return;
        if (!raf && C.hidden) raf = requestAnimationFrame(() => slide($('pg')));
      },
      { passive: true },
    );
  // ===== عرض المشروع كامل =====
  const X = '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M4 4l10 10M14 4L4 14"/></svg>',
    ARR = '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M11.500 3.500 6 9l5.500 5.500"/></svg>';
  let first = true;
  const btn = (i, w, lazy) => pc(P[i], 'button', ` type="button" data-p="${i}" aria-label="${esc(tr(...W[cur].n))} ${i + 1}, ${tr('كبّر', 'enlarge')}"`, w, lazy),
    // أول صف يتحمل فوراً بمقاسه الصحيح، والباقي لما يقرب منه الزائر
    line = (L) => {
      const now = first,
        room = innerWidth * (phone() ? 0.94 : 0.92),
        sum = L.reduce((a, p) => a + p.ar, 0);
      first = false;
      return `<div class="cs-r">${L.map((p) => (now ? btn(p.i, Math.min(native(p), (room * p.ar) / sum), false) : btn(p.i))).join('')}</div>`;
    },
    TARGET = { feed: 3.5, fan: 3.5, strip: 2.4, lineup: 2.7, collage: 3.4, solo: 1.9, duo: 2.6, board: 3.4 };
  const body = (w) => {
    const o = look(w),
      n = phone(),
      T = n ? (o.k == 'solo' || o.k == 'board' ? 1.5 : 1.75) : TARGET[o.k] || 3;
    if (o.k == 'wall') return inkBar() + wall(w);
    const G = w.im.map((_, g) => P.filter((p) => p.g == g && !p.end));
    // الهوية: اللوحة الكبيرة لحالها، وبعدها التطبيقات
    if (o.k == 'board') return G.map((g) => line(g.slice(0, 1)) + (g.length > 1 ? rows(g.slice(1), n ? 2.4 : 3.6).map(line).join('') : '')).join('');
    // بطاقات الدعوة: وجه البطاقة وظهرها جنب بعض
    if (page(w.im[0]) == '064') return `<div class="cs-cards">${G.map(line).join('')}</div>`;
    return (o.k == 'solo' || o.k == 'feed' ? G.map((g) => rows(g, T)) : [rows(G.flat(), T)])
      .flat()
      .map(line)
      .join('');
  };
  const fill = (j) => {
    const w = W[j],
      o = look(w),
      nx = (j + 1) % W.length,
      nw = W[nx],
      no = look(nw);
    cur = j;
    z = -1;
    first = true;
    P = pieces(w);
    const pages = w.im.filter((im) => page(im) && CUTS['pf' + page(im)] && !CUTS['pf' + page(im)].every((c) => c[2] == 1e4));
    P.push(...pages.map((im) => ({ ...whole(im), end: true })));
    P.forEach((p, i) => (p.i = i));
    wide = phone();
    C.dir = ar() ? 'rtl' : 'ltr';
    C.className = 'cs-' + o.k + ' ' + S[sec][2][0];
    C.style.cssText = paint(o.bg);
    C.innerHTML = `<div class="cs-bar"><button type="button" class="cs-x">${X}<span>${tr('إغلاق', 'Close')}</span></button></div>
<header class="cs-hd"><h2 id="cs-t">${tr(...w.n).split(/\s+/).map((x) => `<span class="cs-w"><span>${x}</span></span>`).join(' ')}</h2><div><p>${tr(S[sec][0], S[sec][1])}${tr(...w.t) ? `<br>${tr(...w.t)}` : ''}</p>${o.c ? `<div class="cs-sw" aria-hidden="true">${o.c.map((c) => `<i style="background:${c}"></i>`).join('')}</div>` : ''}</div></header>
<div class="cs-bd">${body(w)}</div>
${pages.length ? `<div class="cs-pg"><h3>${tr('إيـــش قـــــــــررت؟', 'As printed in the portfolio')}</h3><div>${P.filter((p) => p.end).map((p) => btn(p.i)).join('')}</div></div>` : ''}
${ASK.html(sec, P[(o.s || [0])[0]] || P[0])}
${W.length > 1 ? `<button type="button" class="cs-nx" style="${paint(no.bg)}"><span><small>${tr('العمل التالي', 'Next project')}</small><b>${tr(...nw.n)}</b></span><span class="cs-nt" aria-hidden="true">${(no.s || [0, 1, 2]).slice(0, 3).map((i) => pieces(nw)[i]).filter(Boolean).map((p) => pc(p)).join('')}</span></button>` : ''}
${W.length > 1 ? `<nav class="cs-nv wbar" aria-label="${tr('التنقل بين الأعمال', 'Browse the works')}">${HINT.bar(['cs-po', `${tr('العمل السابق', 'Previous work')}: ${esc(tr(...W[(j + W.length - 1) % W.length].n))}`], ['cs-no', `${tr('العمل التالي', 'Next work')}: ${esc(tr(...nw.n))}`], j + 1, W.length)}</nav>` : ''}
<div class="cs-z" hidden></div>`;
    C.scrollTop = 0;
    // تصميم المشروع التالي يتحمل بهدوء بعد ما يستقر هذا، فالانتقال له يكون جاهز
    clearTimeout(soon);
    if (W.length > 1 && !navigator.connection?.saveData)
      soon = setTimeout(() => {
        if (cur != j) return;
        const q = pieces(nw)[(no.s || [0])[0]],
          t = document.createElement('div');
        if (!q || q.free || o.k == 'wall') return;
        t.innerHTML = `<img fetchpriority="low" ${file(q, Math.min(native(q), innerWidth * 0.92), false)}>`;
      }, 2200);
    C.querySelector('.cs-x').onclick = () => shut();
    C.querySelector('.ak-b').onclick = () => ASK.go(sec, w);
    const n = C.querySelector('.cs-nx');
    if (n) n.onclick = () => turn(nx, 0);
    for (const [k, d] of [['.cs-po', -1], ['.cs-no', 1]]) {
      const b = C.querySelector(k);
      if (b) b.onclick = () => step(d);
    }
  };
  // ===== من مشروع لمشروع: way صفر من الكرت اللي تحت، و1 أو -1 من الأسهم =====
  const step = (d) => W.length > 1 && turn((cur + d + W.length) % W.length, d);
  const turn = (j, way) => {
    if (C.querySelector('.cs-ov')) return;
    const n = way ? null : C.querySelector('.cs-nx'),
      nw = W[j],
      no = look(nw),
      // لون المشروع الجاي يكبر فوق الحالي وتصاميمه تطلع معه، وبعدها يتبدل المحتوى بدون ما يبان
      v = document.createElement('div');
    let M = n && SHOW.rects(n);
    try {
      history.replaceState({ ...history.state, cs: j }, '');
    } catch (e) {}
    const go = () => {
      fill(j);
      land(M);
      C.querySelector(way > 0 ? '.cs-no' : way ? '.cs-po' : '.cs-x').focus({ preventScroll: true });
    };
    if (calm) return go();
    v.className = 'cs-ov';
    v.style.cssText = paint(no.bg);
    const q = { duration: 620, easing: 'cubic-bezier(.65,0,.15,1)', fill: 'both' };
    let a;
    if (n) {
      for (const e of n.querySelectorAll('[data-k]')) {
        const b = M.get(e.dataset.k),
          c = e.cloneNode(true);
        if (!b) continue;
        c.style.cssText += `;position:absolute;left:${b.left}px;top:${b.top}px;width:${b.width}px;height:${b.height}px`;
        v.append(c);
      }
      C.append(v);
      a = v.animate([{ clipPath: inset(n.getBoundingClientRect()) }, { clipPath: 'inset(0px 0px 0px 0px round 0px)' }], q);
    } else {
      // بالأسهم: صفحة المشروع تدخل من جهة السهم وتصميمه في وسطها، وبعدها يطير لمكانه
      const L = pieces(nw),
        p = L[(no.s || [0])[0]] || L[0],
        t = way * (ar() ? -1 : 1);
      v.innerHTML = `<div class="cs-lead">${pc(p, 'span', '', innerWidth * 0.74, false)}</div>`;
      C.append(v);
      v.firstChild.animate([{ transform: `translateX(${t * -46}vw)` }, { transform: 'none' }], q);
      a = v.animate([{ transform: `translateX(${t * 100}%)` }, { transform: 'none' }], q);
    }
    a.onfinish = () => {
      if (!v.isConnected) return;
      if (way) M = SHOW.rects(v);
      go();
    };
  };
  const inset = (r) =>
      `inset(${Math.max(0, r.top)}px ${Math.max(0, innerWidth - r.right)}px ${Math.max(0, innerHeight - r.bottom)}px ${Math.max(0, r.left)}px round 20px)`,
    grow = (r) => !calm && C.animate([{ clipPath: inset(r) }, { clipPath: 'inset(0px 0px 0px 0px round 0px)' }], { duration: 820, easing: 'cubic-bezier(.65,0,.15,1)' });
  // القطعة نفسها تطير من مكانها القديم للجديد
  const fly = (e, r0, wait = 0, r = e?.getBoundingClientRect()) => {
    if (calm || !e || !r0) return;
    if (!r.width || r.top > innerHeight * 1.4 || r.bottom < -innerHeight * 0.4) return;
    const x = r0.left - r.left,
      y = r0.top - r.top,
      k = r0.width / r.width,
      t = x > 0 ? 1 : -1;
    e.animate(
      [
        { transformOrigin: '0 0', transform: `perspective(1400px) translate(${x}px,${y}px) scale(${k})`, zIndex: 9 },
        { transformOrigin: '0 0', transform: `perspective(1400px) translate(${x * 0.45}px,${y * 0.45 - 30}px) scale(${1 + (k - 1) * 0.45}) rotateY(${t * 14}deg)`, zIndex: 9, offset: 0.45 },
        { transformOrigin: '0 0', transform: 'perspective(1400px) translate(0px,0px) scale(1)', zIndex: 9 },
      ],
      { duration: 1050, delay: wait, easing: 'cubic-bezier(.65,0,.15,1)', fill: 'backwards' },
    );
  };
  const land = (M) => {
    if (calm) return;
    C.classList.add('cs-in');
    let k = 0;
    // القياس كله أول، وبعده الحركة: بدون إعادة حساب الصفحة مع كل قطعة
    const L = [...C.querySelectorAll('.cs-bd [data-k]')].map((e) => [e, e.getBoundingClientRect()]);
    for (const [e, b] of L) {
      const r = M?.get(e.dataset.k);
      if (r) {
        e.firstElementChild.loading = 'eager';
        fly(e, r, Math.min(k++, 10) * 18, b);
      } else {
        // اللي ما كانت ظاهرة تنفتح مثل صفحة
        if (b.top < innerHeight)
          e.animate([{ transform: 'perspective(1400px) rotateX(-50deg) translateY(60px)', opacity: 0, transformOrigin: '50% 0' }, { transform: 'perspective(1400px) rotateX(0deg) translateY(0px)', opacity: 1, transformOrigin: '50% 0' }], {
            duration: 1000,
            delay: 220 + Math.min(k++, 10) * 45,
            easing: 'cubic-bezier(.3,.6,.2,1)',
            fill: 'backwards',
          });
      }
    }
    C.querySelectorAll('.cs-w > span').forEach((e, i) =>
      e.animate([{ transform: 'translateY(125%)' }, { transform: 'none' }], { duration: 1000, delay: 220 + i * 80, easing: 'cubic-bezier(.3,.6,.2,1)', fill: 'backwards' }),
    );
    setTimeout(() => C.classList.remove('cs-in'), 1700);
  };
  // عمل يفتح من برا صفحات الأقسام (best.js): L أعمال القسم i، و n رقم التصميم، و done لما ينقفل
  let host = null;
  const guest = (i, L, j, n, a, push, done) => {
    if (!C.hidden || !L[j]) return false;
    sec = i;
    W = L;
    host = done;
    open(j, a, push, SHOW.rects(a), n);
    if (!push) pushed = true;
    return true;
  };
  const open = (j, a, push, M, n) => {
    if (!W[j] || !C.hidden || INFO.at()) return;
    from = a;
    C.hidden = false;
    $('pg').inert = true;
    fill(j);
    // التصميم المطلوب نفسه يكون قدام الزائر
    const e = n >= 0 && C.querySelector(`.cs-bd [data-p="${n}"]`),
      r = e && e.getBoundingClientRect();
    if (r && r.bottom > innerHeight * 0.9) C.scrollTop += r.top - Math.max(84, (innerHeight - r.height) / 2);
    if (a) grow(a.getBoundingClientRect());
    land(M);
    C.querySelector('.cs-x').focus({ preventScroll: true });
    if (push)
      try {
        history.pushState({ pg: sec, cs: j }, '');
        pushed = true;
      } catch (e) {
        pushed = false;
      }
  };
  // العارض مباشرة من المسرح (info.js). L: كل التصاميم [{ q، j العمل، n رقمه }]، وdone تاخذ آخر تصميم شافه الزائر
  const view = (L, i, a, done) => {
    if (!C.hidden) return;
    const r = a.getBoundingClientRect();
    lone = done;
    cur = L[i].j;
    P = L.map((o, k) => ({ ...o.q, i: k, j: o.j, k: o.n, name: o.name }));
    C.dir = ar() ? 'rtl' : 'ltr';
    C.className = 'cs-lone ' + S[sec][2][0];
    C.style.cssText = '';
    C.innerHTML = `<h2 class="sr" id="cs-t"></h2><div class="cs-z" hidden></div>`;
    C.hidden = false;
    $('pg').inert = true;
    C.lastChild.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        scale(Z.k * Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.002)), e.clientX, e.clientY);
      },
      { passive: false },
    );
    zoom(i);
    fly(C.querySelector('.cs-zi .cz-p'), r);
    try {
      history.pushState({ pg: sec }, '');
      pushed = true;
    } catch (e) {
      pushed = false;
    }
  };
  const hide = () => {
    if (C.hidden) return;
    if (lone) {
      const f = lone,
        i = z;
      leave();
      return f(i);
    }
    host?.();
    host = null;
    const a = $('pg').querySelector(`.cz[data-w="${cur}"]`) || from,
      j = cur,
      M = SHOW.rects(C);
    cur = -1;
    pushed = false;
    $('pg').inert = false;
    const end = () => {
      if (cur < 0) {
        C.hidden = true;
        C.innerHTML = '';
      }
    };
    if (!$('pg').hidden && !$('pg').querySelector('.cz-all') && !(a && a.closest('.sh-ix') && +a.dataset.w == j) && SHOW.back(j, M)) return end();
    if (a?.isConnected) {
      const r = a.getBoundingClientRect();
      if (r.bottom < 80 || r.top > innerHeight - 80) a.scrollIntoView({ block: 'center', behavior: 'instant' });
      (a.querySelector('h4 button') || a).focus({ preventScroll: true });
      if (!calm) {
        const an = C.animate([{ clipPath: 'inset(0px 0px 0px 0px round 0px)', opacity: 1 }, { clipPath: inset(a.getBoundingClientRect()), opacity: 1, offset: 0.8 }, { clipPath: inset(a.getBoundingClientRect()), opacity: 0 }], {
          duration: 760,
          easing: 'cubic-bezier(.65,0,.15,1)',
          fill: 'forwards',
        });
        an.onfinish = () => {
          end();
          an.cancel();
        };
        return;
      }
    }
    end();
  };
  // خروج فوري والشاشة مغطاة (ask.js)
  const leave = () => {
    host?.();
    host = null;
    cur = z = -1;
    lone = null;
    pushed = false;
    $('pg').inert = false;
    C.hidden = true;
    C.innerHTML = '';
  };
  const shut = () => {
    if (pushed) history.back();
    else hide();
  };
  addEventListener('popstate', (e) => {
    const j = e.state?.cs;
    // الرجوع أو التقدم لعمل مفتوح من «أفضل أعمالي»
    if (j >= 0 && C.hidden && e.state.best >= 0) return BEST.again(e.state);
    if (!C.hidden && !(j >= 0)) hide();
    else if (j >= 0 && C.hidden && e.state.pg == sec && !$('pg').hidden) {
      open(j, $('pg').querySelector(`.cz[data-w="${j}"]`), false);
      pushed = true;
    } else if (j >= 0 && C.hidden && $('pg').hidden) {
      // رجوع من التواصل: القسم ينفتح أول (pages.js)، وبعده نفس المشروع
      const s = e.state,
        end = performance.now() + 9000,
        wait = () => {
          if (history.state?.cs !== j || !C.hidden || performance.now() > end) return;
          if ($('pg').hidden || sec != s.pg || !$('pr').hidden || !$('pg').querySelector('.wk')) return requestAnimationFrame(wait);
          open(j, null, false);
          pushed = true;
        };
      requestAnimationFrame(wait);
    }
  });
  // ===== التكبير =====
  // tap: الزر اللي انضغط، يبقى عليه التحديد عشان يكمل فيه
  const zoom = (i, way = 0, tap = '.cs-zx') => {
    const b = C.querySelector('.cs-z'),
      p = P[i],
      src = z < 0 && C.querySelector(`[data-p="${i}"]`)?.getBoundingClientRect(),
      old = b.querySelector('.cs-zi');
    if (!p) return;
    z = i;
    b.hidden = false;
    const turn = page(p.im) == '105' && !p.all; // الوجه المقلوب مرسوم عشان ينقلب
    b.innerHTML = `<div class="cs-zi" style="--ar:${p.ar.toFixed(4)};--mx:${p.free ? 9999 : Math.round(Math.min((p.all ? SRC[0] : native(p)) * 1.15, (p.all ? SRC[0] : native(p)) / (0.6 * (devicePixelRatio || 1))))}px">${pc(p, 'span', '', Math.min(innerWidth * 0.94, (innerHeight - 100) * p.ar))}</div>
<button type="button" class="cs-zx" aria-label="${tr('إغلاق الصورة', 'Close image')}">${X}</button>${P.length > 1 || W.length > 1 ? `<button type="button" class="cs-zp" aria-label="${tr('السابق', 'Previous')}">${ARR}</button><button type="button" class="cs-zn" aria-label="${tr('التالي', 'Next')}">${ARR}</button>${P.length > 1 ? `<output class="cs-zc" dir="ltr">${i + 1} / ${P.length}</output>` : ''}` : ''}${turn ? `<button type="button" class="cs-zt">${tr('اقلب الوجه', 'Turn the face')}</button>` : ''}<button type="button" class="cs-za">${tr('أشتي مثله', 'I want one like this')}</button>`;
    const img = b.querySelector('.cz-p'),
      had = C.querySelector(`[data-p="${i}"] img`);
    // الصورة الظاهرة تبقى تحت النسخة الأدق لين تجهز، فما فيه لحظة فراغ
    if (had?.naturalWidth && !had.style.width) {
      img.style.background = `url("${had.currentSrc}") 0 0/100% 100%`;
      img.firstChild.addEventListener('load', () => (img.style.background = ''), { once: true });
    }
    b.querySelector('.cs-zx').onclick = () => unzoom();
    b.querySelector('.cs-za').onclick = () => {
      if (!lone) return ASK.go(sec, W[cur], p.end ? -1 : i);
      history.replaceState({ ...history.state, nf: i }, '');
      ASK.go(sec, W[p.j], p.k);
    };
    if (lone) {
      $('cs-t').textContent = p.name;
      img0(b, p.name);
    }
    if (P.length > 1) {
      b.querySelector('.cs-zp').onclick = () => zoom((z + P.length - 1) % P.length, -1, '.cs-zp');
      b.querySelector('.cs-zn').onclick = () => zoom((z + 1) % P.length, 1, '.cs-zn');
    } else if (W.length > 1) {
      // تصميم وحيد في مشروعه: الأسهم تنقل للعمل اللي قبله أو بعده
      b.querySelector('.cs-zp').onclick = () => (unzoom(), step(-1));
      b.querySelector('.cs-zn').onclick = () => (unzoom(), step(1));
    }
    if (turn) b.querySelector('.cs-zt').onclick = () => img.classList.toggle('cs-up');
    b.querySelector(tap).focus({ preventScroll: true });
    if (calm) return;
    if (src) fly(img, src);
    else if (way && old) {
      // الصورة تنقلب مثل صفحة: القديمة تروح والجديدة تجي من الجهة الثانية
      const t = way * (ar() ? 1 : -1),
        q = { duration: 620, easing: 'cubic-bezier(.65,0,.15,1)', fill: 'both' };
      old.classList.add('cs-zo');
      b.prepend(old);
      old.animate([{ transform: 'none' }, { transform: `translateX(${t * 75}vw) rotateY(${t * -95}deg)` }], q).onfinish = () => old.remove();
      img.parentNode.animate([{ transform: `translateX(${t * -75}vw) rotateY(${t * 95}deg)` }, { transform: 'none' }], { ...q, fill: 'backwards' });
    }
  };
  const unzoom = () => {
    if (lone) return shut();
    const b = C.querySelector('.cs-z');
    b.hidden = true;
    b.innerHTML = '';
    C.querySelector(`[data-p="${z}"]`)?.focus({ preventScroll: true });
    z = -1;
  };
  C.addEventListener('load', measure, true);
  C.addEventListener('click', (e) => {
    const k = e.target.closest('[data-ink]');
    if (k) return ink(C, k.dataset.ink);
    const p = e.target.closest('[data-p]');
    if (p) zoom(+p.dataset.p);
    else if (e.target.classList.contains('cs-z') || e.target.classList.contains('cs-zi')) unzoom();
  });
  // سحب لليمين واليسار داخل التكبير
  let x0 = null;
  // تكبير بإصبعين، أو بضغطتين، أو بعجلة الماوس. للعارض المباشر بس
  const Z = { k: 1, x: 0, y: 0, F: new Map(), busy: false, moved: false, tap: 0 },
    img0 = (b, name) => {
      Object.assign(Z, { k: 1, x: 0, y: 0 });
      b.classList.remove('cs-big');
      b.querySelector('.cz-p img').alt = name;
    },
    lens = () => {
      const e = C.querySelector('.cs-zi .cz-p:not(.cs-zo *)'),
        b = C.querySelector('.cs-z'),
        w = e.offsetWidth * Z.k,
        h = e.offsetHeight * Z.k,
        r = e.parentNode.getBoundingClientRect(),
        // الحافة ما تبعد عن الشاشة
        edge = (v, o, s, full) => (s <= full ? (full - s) / 2 - o : Math.min(-o, Math.max(full - s - o, v)));
      if (Z.k > 1) e.getAnimations().forEach((a) => a.cancel());
      if (Z.k <= 1.01) (Z.k = 1), (Z.x = Z.y = 0);
      else {
        Z.x = edge(Z.x, r.left + e.offsetLeft, w, innerWidth);
        Z.y = edge(Z.y, r.top + e.offsetTop, h, innerHeight);
      }
      e.style.transform = Z.k == 1 ? '' : `translate(${Z.x}px,${Z.y}px) scale(${Z.k})`;
      b.classList.toggle('cs-big', Z.k > 1);
    },
    // التكبير حول نقطة على الشاشة
    scale = (k, X, Y) => {
      const e = C.querySelector('.cs-zi .cz-p:not(.cs-zo *)'),
        r = e.parentNode.getBoundingClientRect(),
        ox = X - r.left - e.offsetLeft,
        oy = Y - r.top - e.offsetTop,
        n = Math.min(5, Math.max(1, k)),
        m = n / Z.k;
      Z.x = ox - (ox - Z.x) * m;
      Z.y = oy - (oy - Z.y) * m;
      Z.k = n;
      lens();
    };
  C.addEventListener('pointerdown', (e) => {
    if (!lone || z < 0 || e.target.closest('button')) return;
    if (e.isPrimary) {
      Z.F.clear();
      Z.busy = Z.moved = false;
    }
    Z.F.set(e.pointerId, [e.clientX, e.clientY]);
    if (Z.F.size > 1 || Z.k > 1) Z.busy = true;
    try {
      if (Z.busy) C.setPointerCapture(e.pointerId);
    } catch (x) {}
  });
  C.addEventListener('pointermove', (e) => {
    const a = Z.F.get(e.pointerId);
    if (!lone || !a || !Z.busy) return;
    const b = [e.clientX, e.clientY],
      o = [...Z.F].find(([i]) => i != e.pointerId)?.[1];
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 2) Z.moved = true;
    Z.F.set(e.pointerId, b);
    Z.x += (b[0] - a[0]) / (o ? 2 : 1);
    Z.y += (b[1] - a[1]) / (o ? 2 : 1);
    if (o) scale((Z.k * Math.hypot(b[0] - o[0], b[1] - o[1])) / Math.max(1, Math.hypot(a[0] - o[0], a[1] - o[1])), (b[0] + o[0]) / 2, (b[1] + o[1]) / 2);
    else lens();
  });
  for (const n of ['pointerup', 'pointercancel'])
    C.addEventListener(n, (e) => {
      if (!lone || !Z.F.delete(e.pointerId)) return;
      if (Z.busy) x0 = null;
      if (n != 'pointerup' || Z.moved || Z.F.size || !e.target.closest('.cz-p,#cs') || (x0 !== null && Math.abs(e.clientX - x0) > 12)) return (Z.tap = 0);
      // ضغطتين
      if (e.timeStamp - Z.tap < 320) {
        Z.tap = 0;
        scale(Z.k > 1 ? 1 : 2.5, e.clientX, e.clientY);
      } else Z.tap = e.timeStamp;
    });
  // بعد سحب الصورة المكبرة ما ينحسب ضغط على الخلفية
  C.addEventListener(
    'click',
    (e) => {
      if (lone && (Z.moved || Z.k > 1) && !e.target.closest('button')) e.stopPropagation();
    },
    true,
  );
  C.addEventListener('pointerdown', (e) => (x0 = z >= 0 && Z.k == 1 && e.isPrimary && !e.target.closest('button') ? e.clientX : null));
  C.addEventListener('pointerup', (e) => {
    if (x0 === null || z < 0 || P.length < 2) return;
    const d = e.clientX - x0;
    x0 = null;
    if (Math.abs(d) > 50) zoom((z + (d > 0 == ar() ? 1 : P.length - 1)) % P.length, d > 0 == ar() ? 1 : -1);
  });
  C.addEventListener('wheel', (e) => e.stopPropagation(), { passive: true });
  C.addEventListener('keydown', (e) => {
    if (e.key == 'Escape') {
      e.stopPropagation();
      z >= 0 ? unzoom() : shut();
    } else if (z >= 0 && P.length > 1 && (e.key == 'ArrowLeft' || e.key == 'ArrowRight')) {
      e.preventDefault();
      zoom((z + ((e.key == 'ArrowLeft') == ar() ? 1 : P.length - 1)) % P.length, (e.key == 'ArrowLeft') == ar() ? 1 : -1);
    } else if (z < 0 && (e.key == 'ArrowLeft' || e.key == 'ArrowRight')) {
      e.preventDefault();
      step((e.key == 'ArrowLeft') == ar() ? 1 : -1);
    } else if (e.key == 'Tab') {
      const f = [...(z >= 0 ? C.querySelector('.cs-z') : C).querySelectorAll('button,a')],
        i = f.indexOf(document.activeElement);
      if (e.shiftKey ? i <= 0 : i == f.length - 1) {
        e.preventDefault();
        f[e.shiftKey ? f.length - 1 : 0]?.focus();
      }
    }
  });
  // الصفوف تتوزع من جديد لما يتغير بين الجوال والكمبيوتر
  addEventListener('resize', () => {
    if (C.hidden || lone || cur < 0 || wide == phone()) return;
    fill(cur);
  });
  return { html, mount, open, guest, view, leave, fly, look, pieces, pc, paint, native, sheet, esc };
})();
