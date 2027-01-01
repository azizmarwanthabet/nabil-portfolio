// قسم الفيديو: لقطات متفرقة تترتب في شريط فيلم، والشريط يتحرك، ولقطة منه تكبر وتصير الفيديو. التصميم في css/reel.css
// الفيديوهات من قائمة "videos" حق القسم في data/site-data.js. تجهيز فيديو جديد: tools/video.py
const REEL = (() => {
  const DIR = 'assets/video/',
    N = 12, // لقطات كل فيديو
    HOLE = 10, // حافة الثقوب في الشريط الصغير، ونفسها في reel.css
    INK = '#f4efe4',
    FILM = '#1b1b1e',
    // مدد الحركة بالثواني: b يتكسر المشغل، h لقطات متفرقة، o تترتب، m الشريط يسرع، g لقطة تكبر
    INTRO = { b: 0, h: 1.05, o: 0.95, m: 1.05, g: 0.95, run: 6.5 },
    NEXT_ = { b: 0.42, h: 0, o: 0.36, m: 0.27, g: 0.45, run: 1.5 },
    esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'),
    lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
    mix = (a, b, t) => a + (b - a) * t,
    io = (t) => t * t * (3 - 2 * t),
    out = (t) => 1 - (1 - t) ** 3,
    mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`,
    ic = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`,
    PLAY = ic('<path class="fl" d="M7.500 4.800v14.400L19 12z"/>'),
    PAUSE = ic('<path class="fl" d="M6.500 5h3.600v14H6.500zM13.900 5h3.600v14h-3.600z"/>'),
    SOUND = ic('<path class="fl" d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.200 9.200a4 4 0 0 1 0 5.600M17.800 6.800a7.400 7.400 0 0 1 0 10.400"/>'),
    MUTE = ic('<path class="fl" d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9.500l5 5M20.500 9.500l-5 5"/>'),
    FULL = ic('<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>'),
    SMALL = ic('<path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/>'),
    AGAIN = ic('<path d="M5 12a7 7 0 1 0 2.300-5.200M5 4.500v4h4"/>'),
    saver = () => !!navigator.connection?.saveData;

  const list = (i) =>
    ((SITE.on && SITE.raw.sk.filter((s) => s.on)[i]?.videos) || [])
      .filter((v) => v && v.on !== false && /^[\w-]+$/.test(v.f) && +v.d > 0)
      .map((v) => ({ f: v.f, n: [v.n?.ar || v.n?.en || '', v.n?.en || v.n?.ar || ''], d: +v.d, ar: +v.w / +v.h || 16 / 9, s: +v.s || 0 }));
  const shot = (v, k) => `${DIR}${v.f}-${String(k + 1).padStart(2, '0')}.webp`;

  // نفس روابط قسم التواصل (SOCIAL في core.js) ونفس أيقوناته
  const social = () =>
    [['ig', 'إنستقرام', 'Instagram'], ['fb', 'فيسبوك', 'Facebook'], ['x', 'إكس', 'X']]
      .map(([k, a, e]) => {
        const u = SOCIAL[k](),
          d = $('ect').querySelector(`a[data-k="${k}"] .nd`);
        return u && d ? `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer" aria-label="${tr(`${a}، يفتح في نافذة جديدة`, `${e}, opens in a new tab`)}">${d.innerHTML}</a>` : '';
      })
      .join('');

  const html = (i) => {
    const n = list(i).length,
      dir = ar() ? 'rtl' : 'ltr';
    if (!n) return '';
    return `<div class="rl"><div class="rl-s" dir="ltr">
<div class="rl-hd" dir="${dir}"><h3></h3><p><b>${n}</b> ${tr(n > 2 && n < 11 ? 'فيديوهات' : 'فيديو', n == 1 ? 'video' : 'videos')}</p></div>
<div class="rl-ed">
<div class="rl-fr"><video playsinline muted preload="none"></video><img class="rl-cv" alt="" draggable="false"><button type="button" class="rl-tap" tabindex="-1" aria-hidden="true"><span>${PLAY}</span></button><div class="rl-e" dir="${dir}" hidden><button type="button" class="rl-re">${AGAIN}${tr('أعد المشاهدة', 'Replay')}</button>${n > 1 ? `<button type="button" class="rl-nx">${tr('الفيديو التالي', 'Next video')}</button>` : ''}</div></div>
<div class="rl-sp" role="slider" tabindex="0" aria-label="${tr('مكان الفيديو', 'Position in the video')}" aria-valuemin="0"><div class="rl-st"></div><i class="rl-ph"></i></div>
<div class="rl-bar"><button type="button" class="rl-pl"></button><span class="rl-t"><b>00:00</b> / <span></span></span><button type="button" class="rl-mu" dir="${dir}"></button><button type="button" class="rl-fu"></button></div>
<p class="rl-er" role="alert" dir="${dir}" hidden>${tr('ما اشتغل الفيديو. تأكد من النت واضغط تشغيل مرة ثانية.', 'The video did not load. Check your connection and press play again.')}</p>
</div>
<canvas class="rl-c" aria-hidden="true"></canvas>
<button type="button" class="rl-sk" dir="${dir}">${tr('تخطي', 'Skip')}</button>
</div>
<div class="rl-end"><h3>${tr('الحركة ما وقفت هنا', 'The motion doesn’t stop here')}</h3><p>${tr('باقي أعمالي المتحركة على أكثر من منصة، تابعها من الروابط التالية', 'More of my motion work lives on other platforms. Follow it here:')}</p><div class="rl-so">${social()}</div></div>
</div>`;
  };

  let off = null; // يوقف كل شي في القسم المفتوح
  const stop = () => {
    off?.();
    off = null;
  };

  const mount = (root, i, works) => {
    const box = root.querySelector('.rl');
    if (!box) return;
    stop();
    const L = list(i),
      q = (s) => box.querySelector(s),
      stage = q('.rl-s'),
      ed = q('.rl-ed'),
      fr = q('.rl-fr'),
      V = q('video'),
      cv = q('.rl-cv'),
      sp = q('.rl-sp'),
      st = q('.rl-st'),
      ph = q('.rl-ph'),
      pl = q('.rl-pl'),
      mu = q('.rl-mu'),
      fu = q('.rl-fu'),
      fin = q('.rl-e'),
      cn = q('.rl-c'),
      x = cn.getContext('2d'),
      still = calm || saver(), // بدون حركة: غلاف وزر تشغيل وشريط ثابت
      AC = new AbortController(),
      on = (e, n, f) => e.addEventListener(n, f, { signal: AC.signal });
    let cur = 0,
      F = [], // لقطات الفيديو الحالي
      A = null, // الحركة الجارية
      live = false, // الفيديو الحالي انطلب تحميله
      ready = false, // واقف على لقطة البداية وجاهز
      prim = 0, // تجهيز جاري
      turn = 0, // رقم التجهيز، حتى ما يرد تجهيز قديم على فيديو جديد
      go = false, // يشتغل أول ما يجهز
      want = 0,
      seeking = false,
      seen = false, // المسرح قدام الزائر
      near = false, // جزء منه ظاهر
      raf = 0,
      last = 0,
      clock = 0,
      said = -1,
      begun = still, // الافتتاحية بدت: مرة في كل زيارة
      bar = null,
      G = null; // المقاسات

    // ===== الصور =====
    const load = (v) =>
        Array.from({ length: N }, (_, k) => {
          const m = new Image();
          m.src = shot(v, k);
          m.decode?.().catch(() => {});
          return m;
        }),
      full = (P) => P.length && P.every((m) => m.complete),
      ok = (m) => m.naturalWidth > 0;

    // ===== المشغل =====
    const dur = () => (live && isFinite(V.duration) && V.duration) || L[cur].d,
      time = () => (live && V.readyState && !seeking ? V.currentTime : want),
      label = (b, t, s, text) => (b.setAttribute('aria-label', t), (b.innerHTML = s + (text ? `<span>${t}</span>` : '')));
    const paint = () => {
      const t = lim(time(), 0, dur());
      ph.style.transform = `translate3d(${((t / dur()) * sp.clientWidth).toFixed(2)}px,0,0)`;
      const s = Math.floor(t + 0.02);
      if (s == said) return;
      said = s;
      q('.rl-t b').textContent = mmss(t + 0.02);
      sp.setAttribute('aria-valuenow', s);
      sp.setAttribute('aria-valuetext', `${mmss(t + 0.02)} / ${mmss(dur())}`);
    };
    const state = () => {
      const p = !V.paused && !prim;
      box.classList.toggle('rl-go', p || go);
      label(pl, p ? tr('إيقاف مؤقت', 'Pause') : tr('تشغيل', 'Play'), p ? PAUSE : PLAY);
      if (p) run();
    };
    const muted = () => label(mu, V.muted ? tr('شغّل الصوت', 'Turn on sound') : tr('اكتم الصوت', 'Mute'), V.muted ? MUTE : SOUND, true);
    const isFull = () => (document.fullscreenElement || document.webkitFullscreenElement) == ed,
      fulls = () => label(fu, isFull() ? tr('اخرج من ملء الشاشة', 'Exit full screen') : tr('ملء الشاشة', 'Full screen'), isFull() ? SMALL : FULL);
    const showErr = (e) => (q('.rl-er').hidden = !e);

    const drop = () => {
      turn++; // أي تجهيز قديم ينلغي
      prim = 0;
      ready = go = seeking = false;
      V.pause();
      if (live) {
        live = false;
        V.removeAttribute('src');
        V.load();
      }
      V.muted = true;
      box.classList.remove('rl-wt');
    };
    // يبدّل الفيديو الحالي: الغلاف والشريط والاسم. التحميل لحاله
    const select = (k) => {
      drop();
      const v = L[(cur = k)];
      F = load(v);
      want = 0;
      said = -1;
      box.style.setProperty('--ar', v.ar.toFixed(4));
      cv.src = DIR + v.f + '.webp';
      cv.hidden = false;
      fin.hidden = true;
      showErr(false);
      q('.rl-hd h3').textContent = tr(...v.n);
      q('.rl-t > span').textContent = mmss(v.d);
      sp.setAttribute('aria-valuemax', Math.floor(v.d));
      st.innerHTML = Array.from({ length: N }, (_, j) => `<i><img src="${shot(v, j)}" alt="" draggable="false"></i>`).join('');
      bar?.at(k);
      size();
      state();
      paint();
    };
    const src = () => {
      if (live) return;
      live = true;
      V.preload = 'auto';
      V.src = DIR + L[cur].f + '.mp4';
    };
    // يشغّل لحظة مكتوم ويوقف على لقطة البداية: كذا يجهز في كل المتصفحات، ونعرف لو التشغيل التلقائي ممنوع
    const prime = async () => {
      if (ready || prim) return;
      const me = ++turn;
      prim = 1;
      src();
      V.muted = true;
      try {
        await V.play();
        if (me != turn || !live) return;
        V.pause();
        await new Promise((y) => {
          V.addEventListener('seeked', y, { once: true });
          V.currentTime = L[cur].s + 0.01;
        });
        if (me != turn || !live) return;
        prim = 0;
        ready = true;
        want = V.currentTime;
        if (go) begin();
      } catch (e) {
        if (me != turn || !live) return;
        prim = 0;
        // انقطع لأن الصفحة اختفت: يرجع يجهز مع رجوع الزائر
        if (e.name == 'AbortError') return;
        A = null;
        rest();
        if (e.name != 'NotAllowedError') showErr(true);
      }
      state();
    };
    // آخر لقطة في الحركة هي نفسها الفيديو الواقف تحتها، فما فيه وميض
    const begin = () => {
      go = false;
      cv.hidden = true;
      V.play().catch(state);
      state();
    };
    // بدون تشغيل تلقائي: الغلاف وزر التشغيل
    const rest = () => {
      drop();
      want = 0;
      cv.hidden = false;
      settle();
      paint();
      state();
    };
    const settle = () => {
      A = null;
      box.classList.remove('rl-mv');
      x.clearRect(0, 0, cn.width, cn.height);
    };
    const land = () => {
      A = null;
      box.classList.remove('rl-mv');
      cv.hidden = go = true;
      state();
      // الفيديو ينرسم تحت الأول، وبعدها تنشال اللوحة
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (A || !ready) return;
          x.clearRect(0, 0, cn.width, cn.height);
          begin();
        }),
      );
      paint();
    };
    // لمسة أثناء الحركة: على المشغل على طول
    const skip = () => {
      if (!A) return;
      if (ready) return land();
      settle();
      cv.src = shot(L[cur], 0);
      go = true;
      box.classList.add('rl-wt');
      state();
      prime();
    };
    const play = () => {
      showErr(false);
      fin.hidden = true;
      if (prim) {
        go = true;
        return state();
      }
      src();
      if (V.ended) V.currentTime = 0;
      V.play().catch(state);
    };
    const toggle = () => (go ? ((go = false), state()) : V.paused || prim ? play() : V.pause());
    const seek = (t) => {
      want = lim(t, 0, Math.max(0, dur() - 0.04));
      fin.hidden = true;
      if (live && V.readyState && !prim) {
        if (!seeking) {
          seeking = true;
          V.currentTime = want;
        }
      } else if (!live) cv.src = want < 0.2 ? `${DIR}${L[cur].f}.webp` : shot(L[cur], Math.min(N - 1, Math.floor((want / L[cur].d) * N))); // ما تحمل بعد: لقطته القريبة
      paint();
    };
    on(V, 'loadedmetadata', () => !prim && want > 0.1 && seek(want));
    on(V, 'seeked', () => {
      if (!seeking) return;
      seeking = false;
      if (Math.abs(V.currentTime - want) > 0.08) seek(want);
      else paint();
    });
    for (const n of ['play', 'pause']) on(V, n, state);
    on(V, 'playing', () => {
      box.classList.remove('rl-wt');
      if (!prim) cv.hidden = true;
    });
    on(V, 'waiting', () => !A && box.classList.add('rl-wt'));
    on(V, 'volumechange', muted);
    on(V, 'error', () => {
      if (!live || prim) return;
      const t = time();
      rest();
      want = t;
      showErr(true);
    });
    // خلص: يوقف على آخر لقطة ويعرض الإعادة أو التالي
    on(V, 'ended', () => {
      paint();
      state();
      fin.hidden = false;
    });

    // ===== من فيديو لفيديو =====
    const jump = (k) => {
      if (k == cur) return;
      if (still) return select(k);
      // صورة من اللي ظاهر الآن، تتكسر للقطات
      const from = cv.hidden && V.readyState > 1 ? V : cv,
        w = from.videoWidth || from.naturalWidth,
        s = A ? null : document.createElement('canvas'),
        old = F;
      if (s && w) {
        const h = from.videoHeight || from.naturalHeight,
          z = Math.min(1, 1600 / Math.max(w, h));
        s.width = w * z;
        s.height = h * z;
        s.getContext('2d').drawImage(from, 0, 0, s.width, s.height);
      }
      size();
      const P = G.p;
      select(k);
      begun = true;
      A = { ...NEXT_, t: 0, old, nf: 0, shot: s && w ? s : null, P };
      if (!A.shot) A.b = 0.01;
      box.classList.add('rl-mv');
      prime();
      run();
    };
    if (L.length > 1) {
      // نفس الشريط السفلي حق باقي الأقسام
      box.insertAdjacentHTML(
        'beforeend',
        HINT.dock({
          label: tr('التنقل بين الفيديوهات', 'Browse the videos'),
          prev: tr('الفيديو السابق', 'Previous video'),
          next: tr('الفيديو التالي', 'Next video'),
          parts: tr('الفيديوهات', 'Videos'),
          L: L.map((v) => ['#c9c9cf', esc(tr(...v.n))]),
        }),
      );
      bar = HINT.run(box, (d) => jump((cur + d + L.length) % L.length), jump, AC.signal);
      // لون كل فيديو من غلافه
      L.forEach((v, k) => HINT.tone([DIR + v.f + '.webp']).then((c) => c && bar.color(k, HINT.line(c))));
    }

    // ===== الرسم =====
    const size = () => {
      const o = stage.getBoundingClientRect(),
        r = (e) => ((e = e.getBoundingClientRect()), { x: e.left - o.left, y: e.top - o.top, w: e.width, h: e.height });
      const v = L[cur],
        W = o.width,
        H = o.height;
      sp.style.setProperty('--p', sp.clientWidth / N / 4 + 'px');
      sp.style.setProperty('--ch', lim(sp.clientWidth / N / v.ar, 34, 56).toFixed(1) + 'px');
      // حتى 3 بكسل للنقطة، وبسقف حتى ما تثقل على الجوال
      const d = Math.min(devicePixelRatio || 1, 3, Math.sqrt(7e6 / Math.max(1, W * H)));
      if (!still && (cn.width != Math.round(W * d) || cn.height != Math.round(H * d))) {
        cn.width = Math.round(W * d);
        cn.height = Math.round(H * d);
      }
      // أكبر مقاس للقطات المتفرقة: نجرب عدد الأعمدة
      const top = 84,
        room = Math.max(200, H - top - 84);
      let best = { w: 0 };
      for (let c = 2; c <= 6; c++) {
        const n = Math.ceil(N / c),
          w = Math.min((W / c) * 0.8, (room / n) * 0.84 * v.ar);
        if (w > best.w) best = { w, c, n };
      }
      const cw = Math.min(W / (W < 700 ? 3 : 5.4), room * 0.34 * v.ar);
      G = { W, H, d, top, room, best, p: r(fr), s: r(sp), cw, cy: top + room / 2, ar: v.ar };
    };
    // مكان اللقطة المتفرقة: شبكة مكسورة بأرقام ثابتة، وتطفو بهدوء
    const scat = (k, amp) => {
      const { best: b } = G,
        r = (n) => ((Math.sin(k * 127.1 + n * 311.7) * 43758.5) % 1),
        c = k % b.c,
        l = Math.floor(k / b.c);
      return {
        x: ((c + 0.5) / b.c) * G.W + r(1) * G.W * 0.012 + Math.sin(clock * 0.8 + k * 1.7) * 5 * amp,
        y: G.top + ((l + 0.5) / b.n) * G.room + r(2) * G.room * 0.02 + Math.cos(clock * 0.65 + k * 2.3) * 7 * amp,
        w: b.w,
        h: b.w / G.ar,
        r: r(3) * 0.13 + Math.sin(clock * 0.5 + k) * 0.012 * amp,
      };
    };
    // يملأ المكان من وسط الصورة بدون مط
    const pic = (m, X, Y, w, h, sx = 0, sy = 0, sw = m.videoWidth || m.naturalWidth || m.width, sh = m.videoHeight || m.naturalHeight || m.height) => {
      if (!sw) return;
      const k = Math.max(w / sw, h / sh),
        cw = w / k,
        ch = h / k;
      x.drawImage(m, sx + (sw - cw) / 2, sy + (sh - ch) / 2, cw, ch, X, Y, w, h);
    };
    // شريط الفيلم: o وسطه بعدد اللقطات، cw عرض اللقطة، m حافة الثقوب، والقص من a إلى b
    const film = (o, cx, cy, cw, ch, m, a, b, al, pics) => {
      const y = cy - ch / 2 - m,
        H = ch + 2 * m;
      x.save();
      x.beginPath();
      x.rect(a, y, b - a, H);
      x.clip();
      x.globalAlpha = al;
      x.fillStyle = FILM;
      x.fillRect(a, y, b - a, H);
      const s0 = Math.floor(o - (cx - a) / cw),
        s1 = Math.ceil(o + (b - cx) / cw);
      x.fillStyle = INK;
      for (let s = s0; s < s1; s++)
        for (let k = 0; k < 4; k++) {
          const X = cx + (s - o + (k + 0.25) / 4) * cw;
          x.fillRect(X, y + m * 0.3, cw / 8, m * 0.4);
          x.fillRect(X, y + H - m * 0.7, cw / 8, m * 0.4);
        }
      if (pics) for (let s = s0; s < s1; s++) {
        const f = F[((s % N) + N) % N];
        if (ok(f)) pic(f, cx + (s - o) * cw + cw * 0.015, cy - ch / 2, cw * 0.97, ch);
      }
      x.restore();
    };
    const draw = () => {
      const t = A.t,
        { W, H, d, p, s, cw, cy } = G,
        gate = A.b + A.h,
        eb = A.b ? lim(t / A.b) : 1,
        eo = lim((t - gate) / A.o),
        em = lim((t - gate - A.o) / A.m),
        eg = lim((t - gate - A.o - A.m) / A.g),
        ch = (cw * 0.97) / G.ar,
        mg = Math.max(9, ch * 0.13),
        o0 = N + 0.5 - A.run,
        cx = W / 2;
      x.setTransform(d, 0, 0, d, 0, 0);
      x.clearRect(0, 0, W, H);
      x.imageSmoothingQuality = 'high';
      if (eo < 1) {
        if (eo > 0) film(o0, cx, cy, cw, ch, mg, 0, W, io(eo), false);
        const a = out(eb);
        for (let k = 0; k < N; k++) {
          const u = io(lim(eo * 1.3 - (0.3 * k) / N)),
            c = scat(k, 1 - u),
            f = k + 0.5 + N * Math.round((o0 - k - 0.5) / N); // أقرب مكان له في الشريط
          let r = { x: mix(c.x, cx + (f - o0) * cw, u), y: mix(c.y, cy, u), w: mix(c.w, cw * 0.97, u), h: mix(c.h, ch, u), r: c.r * (1 - u) },
            tile = 0;
          if (eb < 1) {
            // قطعته من صورة المشغل، 4 × 3
            const P = A.P;
            r = { x: mix(P.x + ((k % 4) + 0.5) * (P.w / 4), r.x, a), y: mix(P.y + (Math.floor(k / 4) + 0.5) * (P.h / 3), r.y, a), w: mix(P.w / 4, r.w, a), h: mix(P.h / 3, r.h, a), r: r.r * a };
            tile = A.shot ? 1 - lim(eb * 2 - 0.5) : 0;
          }
          x.save();
          x.translate(r.x, r.y);
          x.rotate(r.r);
          const old = A.old?.[k],
            al = Math.min(1, clock * 2);
          if (old && A.nf < 1 && ok(old)) pic(old, -r.w / 2, -r.h / 2, r.w, r.h);
          x.globalAlpha = A.old ? A.nf : al;
          if (x.globalAlpha && F[k].complete && ok(F[k])) pic(F[k], -r.w / 2, -r.h / 2, r.w, r.h);
          if (tile) {
            x.globalAlpha = tile;
            const S = A.shot;
            pic(S, -r.w / 2, -r.h / 2, r.w, r.h, ((k % 4) * S.width) / 4, (Math.floor(k / 4) * S.height) / 3, S.width / 4, S.height / 3);
          }
          x.restore();
        }
        return;
      }
      // يسرع، وبعدها يهدا وهو يصغر لمكانه تحت المشغل
      const e = io(eg),
        o = mix(o0, N + 0.5, em * em) + (eg ? (1.5 * N - N - 0.5) * (1 - (1 - eg) ** 2) : 0),
        c = mix(cw, s.w / N, e),
        h = mix(ch, s.h - 2 * HOLE, e),
        X = mix(cx, s.x + s.w / 2, e),
        Y = mix(cy, s.y + s.h / 2, e);
      film(o, X, Y, c, h, mix(mg, HOLE, e), mix(0, s.x, e), mix(W, s.x + s.w, e), 1, true);
      if (!eg) return;
      // اللقطة تنسحب من وسط الشريط وتكبر، والشريط يكمل تحتها
      const w = mix(c * 0.97, p.w, e),
        hh = mix(h, p.h, e);
      pic(ready ? V : F[0], mix(cx, p.x + p.w / 2, e) - w / 2, mix(cy, p.y + p.h / 2, e) - hh / 2, w, hh);
    };
    const tick = (n) => {
      raf = 0;
      const dt = Math.min(0.05, last ? (n - last) / 1000 : 0.016);
      last = n;
      if (A && near && !document.hidden) {
        clock += dt;
        const gate = A.b + A.h;
        if (A.old && A.t > A.b * 0.6 && full(F)) A.nf = Math.min(1, A.nf + dt / 0.2);
        if (begun && seen) {
          const T = A.t + dt,
            can = ready && full(F) && (!A.old || A.nf == 1);
          // النت بطيء: اللقطات تبقى تطفو لين يجهز الفيديو
          A.t = T < gate || can ? T : gate;
        }
        if (A.t >= gate + A.o + A.m + A.g) {
          A.t = gate + A.o + A.m + A.g;
          draw();
          land();
        } else draw();
      }
      if (!V.paused && !prim) paint();
      if ((A && near && !document.hidden) || (!V.paused && !prim)) run();
      else last = 0;
    };
    const run = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    // ===== الأزرار =====
    on(stage, 'click', (e) => {
      if (A && begun) return skip();
      const b = e.target.closest('button');
      if (!b) return;
      if (b == pl || b.matches('.rl-tap')) toggle();
      else if (b == mu) V.muted = !V.muted;
      else if (b.matches('.rl-re')) {
        want = 0;
        play();
      } else if (b.matches('.rl-nx')) {
        // الحركة في المسرح نفسه، فيطلع من ملء الشاشة أول
        const k = (cur + 1) % L.length;
        if (!isFull()) return jump(k);
        document.addEventListener(document.fullscreenElement ? 'fullscreenchange' : 'webkitfullscreenchange', () => requestAnimationFrame(() => jump(k)), { once: true, signal: AC.signal });
        exit();
      } else if (b == fu) {
        if (isFull()) return exit();
        const f = ed.requestFullscreen || ed.webkitRequestFullscreen;
        if (f) return f.call(ed)?.catch?.(() => {});
        // الآيفون: ملء الشاشة للفيديو نفسه، ولازم يكون محمّل
        const enter = () => {
          try {
            V.webkitEnterFullscreen();
          } catch (e) {}
        };
        if (live && V.readyState) return enter();
        V.addEventListener('loadedmetadata', enter, { once: true, signal: AC.signal });
        play();
      }
    });
    const exit = () => (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    for (const n of ['fullscreenchange', 'webkitfullscreenchange']) on(document, n, fulls);

    // ===== السحب على الشريط. touch-action: pan-y يخلي التمرير لفوق وتحت شغال =====
    let drag = null;
    const at = (e) => ((e.clientX - sp.getBoundingClientRect().left) / sp.clientWidth) * dur();
    on(sp, 'pointerdown', (e) => {
      if (e.button || A) return;
      drag = { x: e.clientX, id: e.pointerId, go: !V.paused, moved: false };
      sp.setPointerCapture(e.pointerId);
    });
    on(sp, 'pointermove', (e) => {
      if (!drag || e.pointerId != drag.id || (!drag.moved && Math.abs(e.clientX - drag.x) < 4)) return;
      if (!drag.moved) {
        drag.moved = true;
        V.pause();
        box.classList.add('rl-dr');
      }
      seek(at(e));
    });
    for (const n of ['pointerup', 'pointercancel'])
      on(sp, n, (e) => {
        if (!drag || e.pointerId != drag.id) return;
        const d = drag;
        drag = null;
        box.classList.remove('rl-dr');
        if (!d.moved && n == 'pointerup') seek(at(e));
        if (d.moved && d.go) play(); // كان شغال: يكمل من المكان الجديد
      });
    on(sp, 'keydown', (e) => {
      const t = time(),
        k = { ArrowRight: t + 1, ArrowUp: t + 1, ArrowLeft: t - 1, ArrowDown: t - 1, PageUp: t + 5, PageDown: t - 5, Home: 0, End: dur() }[e.key];
      if (e.key == ' ' || e.key == 'Enter') toggle();
      else if (k === undefined) return;
      else seek(k);
      e.preventDefault();
      e.stopPropagation();
    });

    // «شوف الأعمال». إذا في القسم صور بعد، الزر ينزل لها
    const cue = !works && root.querySelector('.cue');
    if (cue) on(cue, 'click', () => root.scrollTo({ top: root.scrollTop + box.getBoundingClientRect().top, behavior: calm ? 'instant' : 'smooth' }));

    // ===== يبدأ لما يدخل المسرح الشاشة، ويوقف لما يطلع أو تختفي الصفحة =====
    const wake = () => {
      if (!seen || document.hidden || still) return;
      if (!begun) begun = true;
      if ((A || go) && !ready) prime();
      run();
    };
    const eye = new IntersectionObserver(
      (l) => {
        const e = l.at(-1),
          v = e.intersectionRect.height / Math.min(e.boundingClientRect.height, innerHeight);
        if (isFull() || V.webkitDisplayingFullscreen) return;
        near = v > 0;
        seen = v > 0.6;
        bar?.show(v > 0.5);
        if (v < 0.35) V.pause();
        if (near) run();
        wake();
      },
      { threshold: Array.from({ length: 21 }, (_, k) => k / 20) },
    );
    eye.observe(stage);
    // شريط القسم فوق الخلفية الغامقة يفتح لونه
    const edge = new IntersectionObserver((l) => root.classList.toggle('rl-dk', l.at(-1).isIntersecting), { rootMargin: '-40px 0px -100% 0px' });
    edge.observe(box);
    on(document, 'visibilitychange', () => (document.hidden ? V.pause() : wake()));
    const ro = new ResizeObserver(() => {
      size();
      paint();
      if (A) draw();
    });
    ro.observe(stage);
    ro.observe(ed);
    off = () => {
      AC.abort();
      eye.disconnect();
      edge.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
      A = null;
      turn++;
      drop();
      cv.hidden = false; // نسخة الصفحة وقت الانتقال تعرض الغلاف
      box.classList.remove('rl-go', 'rl-dr', 'rl-mv');
      bar?.show(false);
      if (isFull()) exit();
    };
    muted();
    fulls();
    select(0);
    if (!still) {
      A = { ...INTRO, t: 0 };
      box.classList.add('rl-mv');
      src(); // التحميل يبدأ مع فتح القسم، واللقطات انطلبت قبله
    }
  };
  return { list, html, mount, stop };
})();
