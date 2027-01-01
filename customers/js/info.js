// قسم الإنفوجرافيك: أرقام صغيرة متفرقة تتجمع وتصير الأعمال نفسها، كبيرة وصغيرة مثل صفحة مجلة. ومع التمرير ترجع أرقام وتكوّن اللي بعدها.
// بين كل مجموعتين موجة أرقام تطلع مع السحب: فوقها القديمة وتحتها الجديدة، والثنتين ثابتات في الشاشة (sticky) لين تعدّي، فما فيه شاشة فاضية.
// الصفحة عادية والتمرير عادي: الصور الأصلية في أماكنها، ولوحة رسم وحدة ثابتة خلفها ترسم الأرقام. المجموعات في looks.js والتصميم في css/info.css
const INFO = (() => {
  const INK = '#f4efe4',
    GAP = 8,
    lim = (v) => Math.min(1, Math.max(0, v)),
    mix = (a, b, t) => a + (b - a) * t,
    io = (t) => t * t * (3 - 2 * t),
    rnd = (k, n) => {
      const v = Math.sin(k * 127.1 + n * 311.7) * 43758.5453;
      return v - Math.floor(v);
    };
  // اسم كل تصميم لقارئ الشاشة، حسب صفحته ورقمه فيها. اللي ما له اسم ياخذ اسم العمل ورقمه
  const NAMES = {
    'pf085-0': ['ارفع جودة البورتفوليو', 'Raise the quality of your portfolio'],
    'pf085-1': ['التميز وسط الزحمة', 'Standing out in the crowd'],
    'pf085-2': ['مصمم سوابق: التهمة والدليل', 'A designer with a record: charge and evidence'],
    'pf085-3': ['مراحل تصميم الشعار والهوية البصرية', 'Stages of designing a logo and visual identity'],
    'pf085-4': ['حين ينكسر المألوف يولد الإبداع', 'When the familiar breaks, creativity is born'],
    'pf085-5': ['الفرق بين الهوية البصرية والعلامة التجارية', 'Visual identity versus brand'],
    'pf085-6': ['مشكلتك مش في التصميم، في النظام', 'Your problem is the system, not the design'],
    'pf085-7': ['كيف يخفض مصمم السوشيال ميديا تكاليف التسويق', 'How a social media designer lowers marketing costs'],
    'pf086-0': ['اللي يبدأ بدري مكانه في الترتيب يتقدم', 'Start early and move up the ranking'],
    'pf086-1': ['التصميم سلسلة قرارات', 'Design is a chain of decisions'],
    'pf086-2': ['2026: بداية رحلتك من هنا', '2026: your journey starts here'],
    'pf086-3': ['تطور مفاتيح مرسيدس بنز', 'The evolution of Mercedes-Benz keys'],
    'pf086-4': ['أجزاء الجنبية', 'Parts of the janbiya dagger'],
    'pf086-5': ['تفاصيل السيف', 'Details of a sword'],
    'pf087-0': ['امتنع عن شرب المشروبات الغازية', 'Stop drinking fizzy drinks'],
    'pf087-1': ['اشرب كميات كافية من الماء', 'Drink enough water'],
    'pf087-2': ['ارتد ملابس مريحة ومناسبة', 'Wear comfortable, suitable clothes'],
    'pf087-3': ['حافظ على الاستمرارية والاعتدال', 'Stay consistent and moderate'],
    'pf087-4': ['ابدأ بـ 5 إلى 10 دقائق من الإحماء', 'Start with 5 to 10 minutes of warm-up'],
    'pf087-5': ['امنح جسمك فترات راحة كافية', 'Give your body enough rest'],
    'pf088-0': ['ما هي شروط التجهيز للربح؟', 'What you need before you can earn'],
    'pf088-1': ['تفعيل ميزات الربح المباشرة من إنستقرام: الاشتراكات', 'Instagram earning features: subscriptions'],
    'pf088-2': ['شارة البث المباشر', 'Live badges'],
    'pf088-3': ['التسويق بالعمولة', 'Affiliate marketing'],
    'pf088-4': ['الحساب الاحترافي: حوّل نوع حسابك', 'Professional account: switch your account type'],
    'pf088-5': ['الالتزام بالسياسات', 'Following the policies'],
  };
  const on = (i) => ID[i] == 9 && !!WORKS[PGS[i][0]]?.length;
  const topic = (g) => TOPICS[g] || [['أعمال أخرى', 'More works'], '', '#c9c9cf', []];
  // كل التصاميم بترتيب عرضها: قطعته q، وعمله j، ورقمه داخل العمل n، ومجموعته g. عمل جديد ما له مجموعة يظهر آخر شي
  const list = (W) =>
    W.flatMap((w, j) => {
      const P = CASES.pieces(w);
      return P.map((q, n) => {
        const id = `${/^pf\d{3}/.exec(q.im)?.[0]}-${q.n}`,
          t = NAMES[id],
          g = TOPICS.findIndex((g) => g[3].includes(id));
        return { q, j, n, g: g < 0 ? TOPICS.length : g, at: g < 0 ? 0 : TOPICS[g][3].indexOf(id), bg: TOPICS[g]?.[1] || CASES.look(w).bg || '#1d1e23', name: t ? tr(...t) : P.length > 1 ? `${tr(...w.n)} ${n + 1}` : tr(...w.n) };
      });
    }).sort((a, b) => a.g - b.g || a.at - b.at);
  // [المجموعة، أول عمل فيها، عدد أعمالها]
  const groups = (L) => [...new Set(L.map((o) => o.g))].map((g) => [g, L.findIndex((o) => o.g == g), L.filter((o) => o.g == g).length]);

  // ===== توزيع الأعمال =====
  // 1 عمل كبير، 2 عملين صغار (على الشاشة العريضة فوق بعض جنب الكبير)، و'=' صف كله صغار
  const plan = (n) => {
    const out = [];
    if (n == 8) return [[1, 2, 1], ['=', 2, 2]];
    for (; n >= 6; n -= 6) out.push([1, 2, 2, 1]);
    if (n == 5) out.push([1, 2], ['=', 2]);
    else if (n == 4) out.push(['=', 2, 2]);
    else if (n) out.push(n == 3 ? [1, 2] : n == 2 ? ['=', 2] : [1]);
    return out;
  };
  // الأعمال مربعة تقريباً بس مش بالضبط، فالعرض ينحسب من نسبة كل عمل: الصف يستوي بدون قص ولا مط
  const css = (a, b) => `calc(${(a * 100).toFixed(4)}% ${b < 0 ? '-' : '+'} ${Math.abs(b).toFixed(3)}px)`;
  const mosaic = (L, k0, n, tile) => {
    let k = k0;
    return plan(n)
      .map((row) => {
        const flatRow = row[0] == '=',
          R = (flatRow ? row.slice(1) : row).map((c) => Array.from({ length: c }, () => k++)),
          ar = (k) => L[k].q.ar,
          one = flatRow ? R.flat().map((k) => [k]) : R,
          // الارتفاع h: عرض الكبير ar*h، وعرض العمود c*(h-GAP)
          C = one.map((c) => (c.length > 1 ? 1 / (1 / ar(c[0]) + 1 / ar(c[1])) : 0)),
          D = one.reduce((s, c, i) => s + (C[i] || ar(c[0])), 0),
          E = GAP * C.reduce((a, b) => a + b, 0) - GAP * (one.length - 1), // W = D*h - E
          wide = (i) => (C[i] ? css(C[i] / D, (C[i] * E) / D - GAP * C[i]) : css(ar(one[i][0]) / D, (ar(one[i][0]) * E) / D));
        const cell = (c, i) => {
          if (c.length == 1) return tile(c[0], '100%', wide(i));
          const s = ar(c[0]) + ar(c[1]),
            m = (k) => css(ar(k) / s, (-GAP * ar(k)) / s);
          return `<div class="nf-c2" style="--d:${flatRow ? 'auto' : wide(i)}">${c.map((k, n) => tile(k, m(k), flatRow ? wide(one.findIndex((o) => o[0] == k)) : '100%')).join('')}</div>`;
        };
        return `<div class="nf-r${flatRow ? ' nf-eq' : ''}" style="--hw:${D.toFixed(4)}">${R.map(cell).join('')}</div>`;
      })
      .join('');
  };
  const html = (W) => {
    const L = list(W),
      G = groups(L),
      still = calm || !SHOW.on() || !document.createElement('canvas').getContext?.('2d'),
      tile = (k, m, d) => {
        const { q, name } = L[k];
        return `<button type="button" class="nf-w" data-k="${k}" style="--m:${m};--d:${d};--ar:${q.ar.toFixed(5)}">${still ? CASES.pc(q, 'span', '', innerWidth <= 760 ? innerWidth : 480, true).replace(' alt=""', ` alt="${CASES.esc(name)}"`) : `<span class="cz-p"${q.rx ? ` style="border-radius:${q.rx.toFixed(2)}%/${q.ry.toFixed(2)}%"` : ''}><img alt="${CASES.esc(name)}" decoding="async" draggable="false"></span>`}</button>`;
      },
      skin = (k) => CASES.paint(L[k].bg).replace('--ci:#fff', '--ci:' + INK);
    return `<div class="nf${still ? ' nf-still' : ''}"><div class="nf-bk" aria-hidden="true"><div class="nf-st"><div class="sh-bgs"><div class="sh-bg"></div><div class="sh-bg"></div></div></div></div><div class="nf-bk nf-bc" aria-hidden="true"><div class="nf-st"><canvas class="nf-c"></canvas></div></div><div class="nf-bk nf-bt" aria-hidden="true"><div class="nf-top"><div class="sh-bg"><p></p></div><div class="sh-bg"><p></p></div></div></div>${G.map(
      ([g, a, n]) =>
        `<div class="nf-o"><div class="nf-i"><section class="nf-g" style="${skin(a)}" aria-labelledby="nf-${g}"><h3 id="nf-${g}" tabindex="-1">${tr(...topic(g)[0])} <span>${n}</span></h3><div class="nf-m">${mosaic(L, a, n, tile)}</div><button type="button" class="nf-ask" data-g="${g}">${tr('أشتي تصميم نفس هذا', 'I want one in this spirit')}</button></section><i></i></div><i></i></div>`,
    ).join('')}${
      G.length > 1
        ? HINT.dock({
            label: tr('التنقل بين التصاميم', 'Browse the designs'),
            prev: tr('التصاميم السابقة', 'Previous designs'),
            next: tr('التصاميم التالية', 'Next designs'),
            parts: tr('مجموعات الأعمال', 'Groups of works'),
            L: G.map(([g, , n]) => [topic(g)[2], `${tr(...topic(g)[0])}${tr('، ', ', ')}${n} ${tr('أعمال', 'works')}`, n / Math.max(...G.map((g) => g[2]))]),
          })
        : ''
    }</div>`;
  };

  let off = null;
  const stop = () => {
    off?.();
    off = null;
  };
  let first = null; // ينزل لأول مجموعة

  const mount = (root, W, sec) => {
    const box = root.querySelector('.nf');
    if (!box) return;
    stop();
    const L = list(W),
      N = L.length,
      GR = groups(L),
      q = (s) => box.querySelector(s),
      B = [...box.querySelectorAll('.nf-w')],
      SC = [...box.querySelectorAll('.nf-g')],
      cn = q('.nf-c'),
      still = box.classList.contains('nf-still'),
      x = still ? null : cn.getContext('2d'),
      hr = root.querySelector('.hr'),
      pb = root.querySelector('.pb'),
      AC = new AbortController(),
      ev = (e, n, f, o) => e.addEventListener(n, f, { signal: AC.signal, ...o });
    // حالة كل عمل: t من 0 (أرقام) إلى 1 (كامل). f مكانه في الشاشة، و a نقطة الربط بينهم
    const T = L.map(() => ({ t: 0, f: 0, side: 0, a: [0.5, 0.5], st: 0, px: null, on: false, r: null }));
    const bar = q('.dock') && HINT.run(box, (d) => step(d), (i) => hop(i), AC.signal);
    let VW = 1,
      H = 1,
      d = 1,
      M = 340, // عدد القطع
      cell = 26, // مقاس القطعة
      band = 118, // شريط الاسم من فوق
      top = 0,
      tall = 1,
      sy = 0,
      dy = 0, // سرعة التمرير: بكسل كل ملي ثانية
      moved = -1e9,
      quick = false,
      near = false,
      raf = 0,
      last = 0,
      clock = 0,
      num = null,
      amb = 0, // وضوح الأرقام المتفرقة
      slow = 0,
      light = false,
      jump = null, // قفزة من الشريط: موجة بوقتها بين مجموعتين [{ u، uy، l، ly }، الاتجاه، البداية]
      X = null, // الموجة الآن: u المجموعة اللي فوقها (-1 الافتتاحية)، l اللي تحتها، p كم طلعت
      Hw = 1, // طول سحبة الموجة
      held = false,
      wheel = 0,
      dir = 1,
      now = -1,
      idle = 0,
      gl = null, // انتقال جاري من السابق والتالي
      STOPS = [], // وقفات السابق والتالي: كبير ومعه صغيرين، أو صغيرين
      tail = null,
      F = [];

    // ===== الصور: قبل ما يوصلها الزائر بشاشة =====
    const load = (k) => {
      const o = L[k],
        s = T[k];
      if (s.st == 1 || s.st == 2) return;
      const m = B[k].querySelector('img'),
        t = document.createElement('div');
      s.st = 1;
      t.innerHTML = CASES.pc(o.q, 'span', '', s.r.w, false);
      const done = () => {
        if (off !== end) return;
        s.st = 2;
        go();
      };
      m.onload = () => (m.decode ? m.decode().then(done, done) : done());
      // إعادة المحاولة في cases.js، وهذا بعد ما تخلص كلها: المكان يظهر بدون أرقام
      m.onerror = () => {
        s.st = 3;
        show(k, true);
        go();
      };
      for (const a of t.firstChild.firstChild.attributes) if (!['alt', 'decoding', 'draggable', 'src', 'loading'].includes(a.name)) m.setAttribute(a.name, a.value);
      m.src = t.firstChild.firstChild.getAttribute('src');
    };

    // ===== المقاسات: مرة وحدة، وما تتغير مع التمرير =====
    const size = () => {
      VW = root.clientWidth;
      H = root.clientHeight;
      sy = root.scrollTop;
      Hw = Math.round(H * 0.8);
      box.style.setProperty('--vh', H + 'px');
      box.style.setProperty('--wv', Hw + 'px');
      tail?.style.setProperty('--vh', H + 'px');
      tail?.style.setProperty('--wv', Hw + 'px');
      const R0 = root.getBoundingClientRect();
      top = box.getBoundingClientRect().top - R0.top + sy;
      tall = box.offsetHeight;
      band = still ? 64 : q('.nf-top').offsetHeight;
      SC.forEach((e, i) => {
        const a = e.getBoundingClientRect(),
          h = Math.max(H, Math.round(a.height)),
          o = e.closest('.nf-o');
        e.style.setProperty('--t', H - h + 'px');
        const y = still ? a.top - R0.top + sy : top + o.offsetTop + Hw;
        GR[i].s = Math.round(y); // أول مكان تمرير للمجموعة وآخره
        GR[i].e = Math.round(y + (still ? a.height : h) - H);
        for (let k = GR[i][1]; k < GR[i][1] + GR[i][2]; k++) {
          const b = B[k].getBoundingClientRect();
          Object.assign(T[k], { g: i, r: { x: b.left - R0.left, y: b.top - a.top, w: b.width, h: b.height }, px: null, n: 0 });
        }
      });
      const small = VW <= 760;
      STOPS = [];
      GR.forEach((g, i) => {
        const [, a, n] = g,
          P = [];
        if (small) {
          // كل كبير ومعه الصغيرين اللي بعده أو قبله
          const C = plan(n).flat().filter((v) => v != '=');
          for (let j = 0, k = a; j < C.length; j++) {
            P.push(k);
            k += C[j] + (C[j + 1] && C[j + 1] != C[j] ? C[++j] : 0);
          }
        } else for (const r of SC[i].querySelectorAll('.nf-r')) P.push(+r.querySelector('.nf-w').dataset.k);
        const far = Math.max(g.s, g.e),
          O = [g.s];
        for (const k of P) O.push(Math.min(far, Math.round(g.s + T[k].r.y - band)));
        O.push(far);
        // وقفات قريبة من بعض وقفة وحدة
        for (const y of O) if (!STOPS.length || y - STOPS.at(-1) > H * 0.2) STOPS.push(y);
      });
      if (!x) return;
      M = Math.round((small ? 340 : 640) * (light ? 0.65 : 1));
      // العملين الكبار والصغار اللي بينهم يكفيهم عدد القطع
      cell = Math.sqrt((Math.min(VW, 1240) * Math.min(H, small ? 9e9 : 860) * 0.72) / M);
      d = Math.min(devicePixelRatio || 1, light ? 1.5 : 2, Math.sqrt(4e6 / (VW * H)));
      const cw = Math.round(VW * d),
        ch = Math.round(H * d);
      if (cn.width != cw || cn.height != ch) {
        cn.width = cw;
        cn.height = ch;
      }
      // القطع لكل عمل بحسب مساحته، وكل عمل ياخذ الأرقام اللي بعد اللي قبله
      let at = 0;
      T.forEach((s) => {
        s.cols = Math.max(3, Math.round(s.r.w / cell));
        s.rows = Math.max(3, Math.round(s.r.h / cell));
        s.n = s.cols * s.rows;
        s.at = at;
        at += s.n;
      });
      // أماكن الأرقام المتفرقة على الشاشة: موزعة بدون تكدس
      const cols = Math.max(4, Math.round(Math.sqrt((M * VW) / H))),
        rows = Math.ceil(M / cols),
        Q = Array.from({ length: cols * rows }, (_, i) => i).sort((a, b) => rnd(a, 9) - rnd(b, 9));
      F = Array.from({ length: M }, (_, i) => [((Q[i] % cols) + 0.1 + rnd(i, 1) * 0.8) * (VW / cols), (Math.floor(Q[i] / cols) + 0.1 + rnd(i, 2) * 0.8) * (H / rows), 11 + rnd(i, 3) ** 2 * (small ? 11 : 15), 0.4 + rnd(i, 4) * 0.6]);
      num = null;
    };
    // العمل مرسوم بمقاسه، والقطع تنقص منه على بكسل كامل
    const pic = (k) => {
      const s = T[k];
      if (s.px) return s.px;
      const p = L[k].q,
        m = B[k].querySelector('img'),
        c = document.createElement('canvas'),
        w = (c.width = Math.round(s.r.w * d)),
        h = (c.height = Math.round(s.r.h * d)),
        g = c.getContext('2d');
      g.imageSmoothingQuality = 'high';
      if (p.rx && g.roundRect) {
        g.beginPath();
        g.roundRect(0, 0, w, h, (p.rx / 100) * w);
        g.clip();
      }
      // الملف ناقص: cases.js حط بداله صفحته كاملة مقصوصة
      if (m.style.width) g.drawImage(m, (-p.x / p.w) * w, (-p.y / p.h) * h, w / p.w, h / p.h);
      else g.drawImage(m, 0, 0, w, h);
      return (s.px = { c, w, h });
    };
    const digits = () => {
      const s = Math.ceil(26 * d),
        c = document.createElement('canvas');
      c.width = s * 10;
      c.height = s;
      const g = c.getContext('2d');
      g.fillStyle = CI[0] || INK;
      g.font = `700 ${s * 0.94}px ${FONT}`;
      g.textAlign = 'center';
      g.textBaseline = 'alphabetic';
      for (let i = 0; i < 10; i++) g.fillText(i, (i + 0.5) * s, s * 0.82);
      num = { c, s };
    };

    // أعلى المجموعة i في الشاشة لما يكون التمرير y: ثابتة أول ما تدخل، وثابتة عند آخرها
    const at0 = (i, y) => (still ? GR[i].s - y : -Math.min(Math.max(0, GR[i].e - GR[i].s), Math.max(0, y - GR[i].s))),
      Y = (k, y = sy) => at0(T[k].g, y) + T[k].r.y,
      LAST = GR.length,
      from = (i) => (i ? GR[i - 1].e : GR[0].s - Hw), // بداية الموجة اللي قبل المجموعة i
      here = (y = sy) => GR.findIndex((g) => y >= g.s - 1 && y <= Math.max(g.s, g.e) + 1);
    // الموجة بين مجموعتين من مكان التمرير، أو من قفزة الشريط
    const wave = (n) => {
      if (jump) {
        const e = (n - jump[2]) / 950;
        if (e < 1) return { ...jump[0], p: jump[1] > 0 ? io(lim(e)) : 1 - io(lim(e)), far: jump[1] > 0 ? jump[0].u : jump[0].l };
        jump = null;
      }
      for (let i = 0; i <= LAST; i++) {
        const p = (sy - from(i)) / Hw;
        if (p > 0.001 && p < 0.999) return { u: i - 1, uy: sy, l: i, ly: sy, p, far: -2 };
      }
      return null;
    };
    // خط الموجة عند x: يتمايل بهدوء مثل البحر
    const amp = () => Math.min(26, 8 + VW * 0.04),
      line = (a) => {
        const A = amp(),
          c = X.p * 5 + clock * 0.9,
          w = Math.max(VW * 0.9, 340);
        return mix(H + A + 18, -A - 18, X.p) + A * (0.62 * Math.sin((a * 6.283) / w + c) + 0.38 * Math.sin((a * 6.283) / (w * 0.43) - c * 1.3));
      };

    // ===== لون الخلفية: نفس نظام باقي الأقسام (CASES.paint)، والموجة نفسها هي الحد بين اللونين =====
    const BG = [q('.sh-bgs'), q('.nf-top')].map((e) => e.children),
      skin = SC.map((s) => s.getAttribute('style').split(';--t')[0]),
      CI = skin.map((s) => s.split('--ci:')[1].replace(';', ''));
    const coat = (e, g, clip) => {
      const v = g >= 0 && g < LAST;
      if (e.v !== v) e.style.visibility = (e.v = v) ? '' : 'hidden';
      if (v && e.g !== g) {
        e.g = g;
        e.style.cssText = skin[g];
        e.c = undefined;
        if (e.firstChild) e.firstChild.innerHTML = SC[g].firstChild.innerHTML;
      }
      if (e.c !== clip) e.style.clipPath = e.c = clip;
    };
    const colour = () => {
      let clip = '',
        cur = here(),
        head = cur;
      if (X) {
        const P = [];
        for (let k = 0; k <= 24; k++) P.push(`${((VW * k) / 24).toFixed(1)}px ${line((VW * k) / 24).toFixed(1)}px`);
        clip = `polygon(${P.join()},${VW}px ${H + 60}px,0 ${H + 60}px)`;
        head = line(VW / 2) < 37 ? X.l : X.u;
      }
      for (const P of BG) {
        coat(P[0], X ? X.u : cur, '');
        coat(P[1], X ? X.l : -1, clip);
      }
      const on = head >= 0 && head < LAST;
      box.classList.toggle('sh-top', on);
      box.classList.toggle('nf-wv', !!X);
      if (on && pb && pb.ci !== CI[head]) pb.style.setProperty('--shi', (pb.ci = CI[head]));
      if (tail) {
        // آخر موجة تكشف نهاية القسم من تحتها
        const v = X ? X.l == LAST : sy >= from(LAST) + Hw * 0.5;
        if (tail.v !== v) tail.style.visibility = (tail.v = v) ? 'visible' : 'hidden';
        const c = X && v ? clip : '';
        if (tail.c !== c) tail.firstChild.style.clipPath = tail.c = c;
      }
      // زر «نفس هذا» يروح ويجي مع الموجة
      SC.forEach((e, g) => {
        const b = e.querySelector('.nf-ask');
        let o = g == cur ? 1 : 0;
        if (X && X.far != g && (g == X.u || g == X.l)) {
          const r = b.getBoundingClientRect(),
            w = line(VW / 2);
          o = g == X.u ? lim((w - r.bottom - 8) / 30) : lim((r.top - w - 8) / 30);
        } else if (X) o = 0;
        if (b.o === o) return;
        b.style.opacity = b.o = o;
        b.style.visibility = o ? '' : 'hidden';
      });
    };
    // المجموعة الحالية في الشريط
    const mark = () => {
      let i = X ? (X.p < 0.5 ? X.u : X.l) : still ? Math.max(0, GR.findLastIndex((g) => g.s < sy + H * 0.4)) : here();
      if (!bar) return;
      bar.show(still ? sy > GR[0].s - H * 0.5 && sy < top + tall - 90 : i >= 0 && i < LAST && !(X && ((X.u < 0 && X.p < 0.75) || (X.l == LAST && X.p > 0.25))));
      bar.ends(sy <= STOPS[0] + 8, false);
      bar.at((now = Math.max(0, Math.min(LAST - 1, i))));
    };

    // ===== مكان العمل في الشاشة ← كم اكتمل =====
    // يدخل من تحت: أرقام تتجمع. يوصل مكان القراءة: كامل. يقرب من فوق: يرجع أرقام
    const place = (s, y) => {
      const b = y + s.r.h,
        y1 = Math.min(H * 0.94 - s.r.h, H * 0.68),
        y0 = H * 1.01;
      if (y > y1) return [0, lim((y0 - y) / (y0 - y1))];
      return [1, lim((b - band - H * 0.02) / (H * 0.17))];
    };
    // بعد ما يكتمل العمل لحاله (الزائر وقف) الحركة تكمل من مكانها بدون قفزة
    const want = (s) => {
      const [f0, t0] = s.a,
        f = s.f;
      if (f <= 0 || f >= 1) return f;
      return f >= f0 ? t0 + ((1 - t0) * (f - f0)) / (1 - f0 || 1) : (t0 * f) / f0;
    };
    const show = (k, v) => {
      if (T[k].on == v) return;
      T[k].on = v;
      B[k].classList.toggle('on', v);
    };

    // ===== كل إطار =====
    const frame = (n) => {
      raf = 0;
      if (off !== end || !near || document.hidden) return (last = 0);
      const gone = last ? n - last : 16,
        dt = Math.min(0.05, gone / 1000),
        // آخر الانتقال بطيء جداً: يعتبر وقف
        rest = n - moved > 130 || (gl && Math.abs(gl.y - gl.to) < 14);
      // الجهاز بطيء: قطع أقل ورسم أخف، والشكل نفسه
      if (!light && last && gone < 400 && (slow = Math.max(0, slow + (gone > 30 ? 1 : -0.5))) > 20) {
        light = true;
        size();
      }
      last = n;
      clock += dt;
      if (rest) quick = false;
      if (gl) {
        [gl.y, gl.v] = SHOW.spring(gl.y, gl.v, gl.to, gl.w || 6.5, dt * 1000);
        if (Math.abs(gl.y - gl.to) < 0.6) gl.y = gl.to;
        root.scrollTop = gl.y;
        read(n);
        moved = n;
        // ضغطات متتابعة: العمل الأخير يظهر على طول. ضغطة وحدة: الأرقام تتحول قدام الزائر
        quick = gl.many && Math.abs(gl.y - gl.to) > H * 0.5;
        if (gl.y == gl.to) gl = null;
      }
      let busy = !rest || !!gl;
      X = wave(n);
      // وقف في نص الموجة: تكمل لحالها لأقرب مجموعة (ومع الماوس: للجهة اللي كان رايح لها)
      if (X && !jump && !gl && !held && $('cs').hidden && n - moved > (n - wheel < 900 ? 240 : 130)) {
        const a = from(X.l),
          fwd = n - wheel < 900 ? (dir > 0 ? X.p > 0.06 : X.p > 0.94) : X.p > 0.5;
        gl = { y: root.scrollTop, v: 0, to: fwd ? a + Hw : a, w: 17 };
      }
      if (X) busy = true;
      const D = [],
        cur = here(),
        R = X ? reach() : 0;
      T.forEach((s, k) => {
        const mine = X ? s.g == X.u || s.g == X.l : s.g == cur,
          y = X ? Y(k, s.g == X.u ? X.uy : X.ly) : Y(k);
        if (!mine) {
          s.t = 0;
          s.f = 0;
          s.a = [0.5, 0.5];
          show(k, false);
          // الصور قبلها بشاشة، والبعيد يطلع من الذاكرة
          const far = GR[s.g].s + s.r.y - sy;
          if (s.st < 2 && far < H * 2.2 && far > -H * 2) load(k);
          if (Math.abs(far) > H * 2.5) s.px = null;
          return;
        }
        if (s.st < 2) load(k);
        if (X) {
          // العمل كامل لين تقرب منه الموجة
          const up = s.g == X.u,
            A = amp(),
            base = mix(H + A + 18, -A - 18, X.p),
            room = up ? base - A - y - s.r.h : y - base - A;
          if (s.st == 2) s.t = Math.min(1, s.t ? s.t + dt / 0.25 : 1);
          s.a = [Math.min(0.999, Math.max(0.001, place(s, y)[1])), 1];
          s.side = place(s, y)[0];
          const full = s.st == 3 ? room > 0 : s.t >= 1 && room > R * 1.1 + 1;
          if (s.st != 3 && (!full || X.far == s.g) && y < H && y + s.r.h > 0) D.push(k);
          return show(k, full && X.far != s.g);
        }
        if (s.st == 3) return show(k, true);
        const [side, f] = place(s, y);
        // عدّى من جهة لجهة أو اكتمل أو طلع من الشاشة: الربط من جديد
        if (side != s.side || f <= 0 || f >= 1) s.a = [0.5, 0.5];
        s.side = side;
        s.f = f;
        if (s.st < 2) {
          s.t = 0;
          if (f > 0) (busy = true), D.push(k);
          return show(k, false);
        }
        if (f <= 0) s.t = 0;
        else if (quick) {
          // سحبة قوية: العمل الأخير على طول
          s.t = s.t ? Math.min(1, s.t + dt / 0.12) : 1;
          s.a = [f, s.t];
        } else if (rest && s.t < 1) {
          // وقف التمرير: العمل يكمل
          s.go = s.go || Math.max(0.6, 1 - s.t) / 0.4;
          s.t = Math.min(1, s.t + dt * s.go);
          s.a = [f, s.t];
        } else if (!rest) {
          const w = want(s);
          s.t += (w - s.t) * (1 - Math.exp(-dt / 0.045));
          if (Math.abs(w - s.t) < 0.004) s.t = w;
        }
        if (!rest) s.go = 0;
        if (f > 0 && f < 1 && s.t >= 1) s.a = [f, 1];
        // الصورة الأصلية مكان القطع. القطع تبقى تحتها إطار واحد
        const full = s.t >= 1;
        if (f > 0 && (!full || (!s.on && Math.abs(dy) < 0.6))) D.push(k);
        if (!full && f > 0) busy = true;
        show(k, full && f > 0);
      });
      colour();
      mark();
      // الصورة ما وصلت بعد: الأرقام تطفو لين تجهز
      const am = !X && D.some((k) => T[k].st < 2) ? 1 : 0;
      amb += (am - amb) * (1 - Math.exp(-dt / 0.09));
      if (Math.abs(am - amb) < 0.01) amb = am;
      if (amb > 0) busy = true;
      draw(D);
      box.classList.toggle('nf-mv', busy);
      if (busy) go();
      else last = 0;
    };
    const go = () => {
      if (x && !raf && near && off === end && !document.hidden) raf = requestAnimationFrame(frame);
    };

    // ===== الرسم =====
    const reach = () => Math.min(150, H * 0.17) * lim(Math.min(X.p, 1 - X.p) * 7); // من كم الموجة تسحب القطع
    const digit = (i, X, Y, s, sx, al) => {
      if (al <= 0.01 || sx < 0.02 || Y < -30 || Y > H + 30) return;
      const k = Math.floor(rnd(i, 5) * 10 + clock * (0.25 + rnd(i, 6) * 0.5)) % 10;
      x.globalAlpha = al;
      x.drawImage(num.c, k * num.s, 0, num.s, num.s, X - (s * sx) / 2, Y - s / 2, s * sx, s);
    };
    const drift = (i) => [F[i][0] + Math.sin(clock * 0.9 + i * 1.7) * 7, F[i][1] + Math.cos(clock * 0.7 + i * 2.3) * 9];
    const draw = (D) => {
      if (!num) digits();
      x.setTransform(1, 0, 0, 1, 0, 0);
      x.globalAlpha = 1;
      x.clearRect(0, 0, cn.width, cn.height);
      x.setTransform(d, 0, 0, d, 0, 0);
      x.imageSmoothingQuality = 'high';
      const R = X ? reach() : 0;
      if (X) {
        // الأعمال ما تطلع فوق اسم المجموعة
        x.save();
        x.beginPath();
        x.rect(0, band - 8, VW, H);
        x.clip();
      }
      const used = new Set();
      for (const k of D) {
        const s = T[k],
          // على بكسل كامل، بدون خطوط بين القطع
          X0 = Math.round(s.r.x * d),
          up = X && s.g == X.u,
          Y0 = Math.round(Y(k, X ? (up ? X.uy : X.ly) : sy) * d),
          p = (s.t > 0.3 || X) && s.st == 2 ? pic(k) : null,
          w = Math.round(s.r.w * d),
          h = Math.round(s.r.h * d),
          lag = 0.45;
        if (s.t >= 1 && !X) {
          x.globalAlpha = 1;
          x.setTransform(1, 0, 0, 1, 0, 0);
          x.drawImage(pic(k).c, X0, Y0);
          x.setTransform(d, 0, 0, d, 0, 0);
          for (let i = 0; i < s.n; i++) used.add((s.at + i) % M);
          continue;
        }
        const cy = (Y0 + h / 2) / d;
        for (let i = 0; i < s.n; i++) {
          const j = (s.at + i) % M,
            c = i % s.cols,
            r = Math.floor(i / s.cols),
            // القطعة تقفل من تحت لفوق مثل رسم بياني يرتفع
            x0 = Math.round((c * w) / s.cols),
            y0 = Math.round((r * h) / s.rows),
            cw = Math.round(((c + 1) * w) / s.cols) - x0,
            ch = Math.round(((r + 1) * h) / s.rows) - y0,
            px = (X0 + x0 + cw / 2) / d,
            py = (Y0 + y0 + ch / 2) / d;
          let u = lim(s.t * (1 + lag) - lag * (0.6 * (1 - (r + 1) / s.rows) + 0.4 * rnd(i, 7))),
            wy = 0;
          if (X) {
            // قد إيش القطعة بعيدة عن الموجة
            wy = line(px);
            const far = lim(((up ? wy - py : py - wy) - rnd(i, 7) * R * 0.45) / (R * 0.6 + 1));
            u = s.st == 2 ? Math.min(far, u) : far * 0.45;
            if (u <= 0) continue;
          }
          const m = io(lim(u / 0.74)),
            fl = Math.cos(Math.PI * lim((u - 0.5) / 0.42)),
            twice = used.has(j);
          used.add(j);
          let [ax, ay] = drift(j);
          // داخل المجموعة الأرقام تجي من حول مكان العمل، وبين المجموعات من كل الشاشة
          ay = mix(cy + (ay - H / 2) * 0.62, ay, amb);
          if (X) {
            ax = px + (rnd(i, 1) - 0.5) * 70;
            ay = wy + (rnd(i, 2) - 0.5) * 22;
          }
          const bend = Math.sin(Math.PI * m) * (rnd(i, 8) - 0.5) * 46,
            Px = mix(ax, px, m) + bend,
            Py = mix(ay, py, m) + bend * 0.5,
            z = mix(F[j][2], Math.min(24, (cw / d) * 1.05), m);
          if (fl > 0 || !p) digit(j, Px, Py, z, p ? fl : 1, X ? lim(u * 5) : mix(F[j][3] * (twice ? 0 : amb), 1, lim(u * 3.2)));
          else {
            x.globalAlpha = 1;
            if (u >= 0.92) {
              x.setTransform(1, 0, 0, 1, 0, 0);
              x.drawImage(p.c, x0, y0, cw, ch, X0 + x0, Y0 + y0, cw, ch);
              x.setTransform(d, 0, 0, d, 0, 0);
            } else x.drawImage(p.c, x0, y0, cw, ch, Px - ((cw / d) * -fl) / 2, Py - ch / d / 2, (cw / d) * -fl, ch / d);
          }
        }
      }
      if (X) {
        x.restore();
        // الموجة نفسها: خط متمايل من الأرقام. جنب صفحة فاتحة يبقى على جهة اللون
        const n = Math.round((VW <= 760 ? 72 : 150) * (light ? 0.6 : 1)),
          side = X.u < 0 ? 20 : X.l == LAST ? -20 : 0;
        for (let j = 0; j < n; j++) {
          const a = ((j + 0.5 + (rnd(j, 1) - 0.5) * 0.7) / n) * VW,
            row = j % 3;
          digit(j, a, line(a) + side + (row - 1) * 12 + (rnd(j, 2) - 0.5) * 7, [21, 24, 18][row] * (VW <= 760 ? 0.86 : 1) + rnd(j, 3) * 3, 1, [0.72, 1, 0.6][row]);
        }
      }
      if (amb > 0)
        for (let j = 0; j < M; j++) {
          if (used.has(j)) continue;
          const [X, Y] = drift(j);
          digit(j, X, Y, F[j][2], 1, F[j][3] * amb);
        }
      x.globalAlpha = 1;
    };

    // بدون حركة: كل مجموعة بلونها تحت الثانية مباشرة
    const colour0 = () => {
      const g = GR.findLastIndex((g) => g.s < sy + 37),
        on = g >= 0 && sy < top + tall - 37;
      box.classList.toggle('sh-top', on);
      if (on && pb && pb.ci !== CI[g]) pb.style.setProperty('--shi', (pb.ci = CI[g]));
    };

    // ===== التمرير: عادي تماماً، وهنا ينقرأ بس =====
    let lastT = 0;
    const read = (ts = performance.now()) => {
      const y = root.scrollTop,
        g = ts - lastT;
      if (g > 0 && g < 120) dy = mix(dy, (y - sy) / Math.max(8, g), 0.45);
      else dy = 0;
      if (y != sy) (moved = ts), (dir = y > sy ? 1 : -1);
      lastT = ts;
      sy = y;
      const v = Math.abs(dy);
      quick = quick ? v > 1.3 : v > Math.max(2.6, H / 300);
      if (still) return colour0(), mark();
      near = y < from(LAST) + Hw + H;
      hr?.classList.toggle('off', y > top + H * 0.02);
      // الافتتاحية مغطاة بالكامل: زرها ما يحجز مكان تلميح النزول
      if (hr) hr.style.visibility = y >= GR[0].s - 1 ? 'hidden' : '';
    };
    ev(root, 'scroll', () => {
      if (gl) return;
      read();
      go();
    }, { passive: true });

    // ===== السابق والتالي: الصفحة تنزلق للجزء الجاي، والأرقام تتحول مع الحركة =====
    let aim = 0;
    const step = (way) => {
      const many = !!gl,
        // ضغطات متتابعة: كل ضغطة جزء، حتى لو الحركة ما خلصت
        i = many ? aim + way : way > 0 ? STOPS.findIndex((s) => s > sy + 8) : STOPS.findLastIndex((s) => s < sy - 8),
        last = way > 0 && (i < 0 || i >= STOPS.length);
      if (!last && i < 0) return;
      aim = last ? STOPS.length : i;
      const to = last ? still ? Math.round(top + tall - 60) : from(LAST) + Hw : STOPS[i];
      if (still) return root.scrollTo({ top: to, behavior: 'instant' });
      gl = { y: root.scrollTop, v: gl ? gl.v : 0, to: Math.min(to, root.scrollHeight - H), many };
      go();
    };
    // الزائر دائماً أهم من الحركة
    const drop = () => (gl = null);
    for (const n of ['touchstart', 'wheel', 'keydown']) ev(root, n, (e) => e.target.closest?.('.dock button') || drop(), { passive: true });
    ev(root, 'touchstart', () => (held = true), { passive: true });
    for (const n of ['touchend', 'touchcancel']) ev(root, n, (e) => e.touches.length || ((held = false), (moved = performance.now()), go()), { passive: true });
    for (const n of ['wheel', 'keydown']) ev(root, n, () => (wheel = performance.now()), { passive: true });
    // ===== شريط المجموعات: نفس الموجة بين المجموعة الحالية والمطلوبة =====
    const hop = (i) => {
      drop();
      const a = now,
        y = X && !jump ? (X.p < 0.5 ? from(X.l) : from(X.l) + Hw) : sy;
      SC[i].firstChild.focus({ preventScroll: true });
      if (still) return root.scrollTo({ top: GR[i].s, behavior: 'instant' });
      if (i == a) {
        gl = { y: root.scrollTop, v: 0, to: GR[i].s, many: false };
        return go();
      }
      root.scrollTo({ top: GR[i].s, behavior: 'instant' });
      read();
      quick = false;
      wheel = 0;
      jump = [i > a ? { u: a, uy: y, l: i, ly: GR[i].s } : { u: i, uy: GR[i].s, l: a, ly: y }, i > a ? 1 : -1, performance.now()];
      for (const s of T) s.t = 0;
      for (let k = GR[i][1]; k < GR[i][1] + GR[i][2]; k++) load(k);
      go();
    };
    // ===== العارض: نفس عارض الموقع بملء الشاشة، والرجوع لنفس المكان =====
    ev(box, 'click', (e) => {
      const b = e.target.closest('.nf-w,.nf-ask');
      if (!b) return;
      if (b.matches('.nf-ask')) return ask(SC.indexOf(b.parentNode));
      const k = +b.dataset.k;
      keep();
      CASES.view(L, k, b.querySelector('.cz-p'), (z) => {
        const r = B[z]?.getBoundingClientRect();
        (r && r.bottom > band && r.top < H ? B[z] : b).focus({ preventScroll: true });
      });
    });
    // زر الرجوع من التواصل يرجّع الزائر لنفس المكان
    const keep = () => {
      try {
        history.replaceState({ ...history.state, nfy: root.scrollTop }, '');
      } catch (e) {}
    };
    const ask = (i) => {
      // «نفس هذا»: أقرب عمل لوسط الشاشة في المجموعة
      const [, a, n] = GR[i],
        far = (k) => Math.abs(Y(k, root.scrollTop) + T[k].r.h / 2 - H / 2);
      let k = a;
      for (let j = a; j < a + n; j++) if (far(j) < far(k) - 1) k = j;
      keep();
      ASK.go(sec, W[L[k].j], L[k].n);
    };

    first = () => {
      size();
      if (still) return root.scrollTo({ top: GR[0].s, behavior: 'instant' });
      if (sy >= GR[0].s) return;
      gl = { y: root.scrollTop, v: 0, to: GR[0].s, w: 5.5 };
      near = true;
      go();
    };
    const cue = root.querySelector('.cue');
    if (cue) ev(cue, 'click', () => first());
    ev(document, 'visibilitychange', go);
    const end = () => {
      AC.abort();
      ro.disconnect();
      cancelAnimationFrame(raf);
      box.classList.remove('nf-mv');
      clearTimeout(idle);
      first = null;
    };
    // الجوال انقلب أو تغير العرض: نفس العمل يبقى قدام الزائر
    const fit = () => {
      drop();
      jump = null;
      let k = -1,
        g = X ? (X.p < 0.5 ? X.u : X.l) : here(),
        at = 0;
      const end = sy > from(LAST) + Hw * 0.5;
      if (g >= 0 && g < LAST) {
        k = T.findIndex((s, k) => s.g == g && Y(k) + s.r.h > band + 4);
        if (k >= 0) at = (Y(k) - band) / T[k].r.h;
      }
      const w = VW,
        h = H;
      size();
      if ((VW != w || H != h) && k >= 0) root.scrollTo({ top: Math.min(Math.max(GR[g].s, GR[g].e), Math.max(GR[g].s, Math.round(GR[g].s + T[k].r.y - band - at * T[k].r.h))), behavior: 'instant' });
      else if (VW != w && end) root.scrollTo({ top: from(LAST) + Hw, behavior: 'instant' });
      read();
      moved = -1e9;
      go();
    };
    const ro = new ResizeObserver(() => {
      if (root.clientWidth == VW && root.clientHeight == H && Math.abs(box.offsetHeight - tall) < 1) return;
      clearTimeout(idle);
      idle = setTimeout(() => off === end && fit(), 60);
    });
    // نهاية القسم تنتظر تحت الموجة الأخيرة: نفس المحتوى داخل غلاف يثبته
    const af = box.closest('.wk').nextElementSibling;
    if (!still && af?.classList.contains('af')) {
      tail = document.createElement('div');
      tail.className = 'nf-e';
      af.before(tail);
      tail.append(af, document.createElement('i'));
    }
    off = end;
    size();
    ro.observe(root);
    ro.observe(box);
    document.fonts?.load(`700 20px ${FONT}`, '0123456789').then(() => (num = null));
    // أول صورتين تجهز والزائر في افتتاحية القسم
    if (!still) for (let k = 0; k < Math.min(3, N); k++) load(k);
    const y = history.state?.nfy;
    if (y > 0) root.scrollTo({ top: y, behavior: 'instant' });
    read();
    if (!still) X = wave(0), colour(), mark();
    moved = -1e9;
    go();
  };
  // فتح العمل من البحث: ينزل للأعمال بدل صفحة المشروع
  const at = () => !!off && !!first && (first(), true);
  return { on, html, mount, stop, at };
})();
