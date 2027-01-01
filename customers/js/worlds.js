// «لكل حرفة عالمها»: كل قسم له مسرح وتوزيع وانتقال مأخوذ من شغله نفسه. المحرك المشترك (التمرير والنوابض والتحميل) في show.js
// كل عالم: steps كم وقفة داخل المشروع، T مكان العنوان (0 تحت، 1 جنب، 2 فوق)، lay أماكن القطع، dress قطع إضافية، draw الرسم حسب التمرير
const WORLDS = (() => {
  // منحنى واحد لكل شي: يبدأ من السكون ويوصل للسكون، بدون أي بداية مفاجئة
  const E = (x, a = 0, b = 1) => ((x = Math.min(1, Math.max(0, (x - a) / (b - a)))), x * x * x * (x * (6 * x - 15) + 10)),
    mix = (a, b, t) => a + (b - a) * t,
    clamp = (x, a, b) => Math.min(b, Math.max(a, x)),
    // خطوة متأخرة لكل قطعة
    st = (a, k, n, from, span, gap = 0.16) => E(a, from + (gap * k) / Math.max(1, n - 1), from + (gap * k) / Math.max(1, n - 1) + span);
  const put = (q, x, y, o = {}) => {
    const f = q.snap && !o.free ? Math.round : (v) => +v.toFixed(2),
      { z = 0, rx = 0, ry = 0, rz = 0, s = 1 } = o,
      t = `translate3d(${f(x)}px,${f(y)}px,${z.toFixed(1)}px)${rz ? ` rotateZ(${rz.toFixed(2)}deg)` : ''}${rx ? ` rotateX(${rx.toFixed(2)}deg)` : ''}${ry ? ` rotateY(${ry.toFixed(2)}deg)` : ''}${s != 1 ? ` scale(${s.toFixed(4)})` : ''}`;
    if (q.t != t) q.e.style.transform = q.t = t;
    if (o.o !== undefined && q.o !== o.o) q.e.style.opacity = q.o = o.o;
    if (o.on !== undefined && q.on !== o.on) q.e.style.visibility = (q.on = o.on) ? '' : 'hidden';
    if (o.zi !== undefined && q.zi !== o.zi) q.e.style.zIndex = q.zi = o.zi;
  };
  const el = (c, p, css = '') => {
    const e = document.createElement('i');
    e.className = c;
    e.style.cssText = css;
    p.append(e);
    return e;
  };
  const tf = (e, t) => {
    if (e._t != t) e.style.transform = e._t = t;
  };
  const cl = (e, t) => {
    if (e._c != t) e.style.clipPath = e._c = t;
  };
  // صف مضبوط من الطرف للطرف مثل سطر مطبوع. hs نسب الارتفاع
  const line = (F, A, gap, cap, hs = []) => {
    const h = (k) => hs[k % hs.length] || 1,
      u = Math.min(A.h / Math.max(...F.map((_, k) => h(k))), (A.w - gap * (F.length - 1)) / F.reduce((a, q, k) => a + q.ar * h(k), 0));
    const L = F.map((q, k) => {
        const w = Math.min(q.ar * h(k) * u, cap(q));
        return { w, h: w / q.ar };
      }),
      tot = L.reduce((a, b) => a + b.w, 0) + gap * (F.length - 1);
    let x = -tot / 2;
    return L.map((b) => {
      const r = { x: x + b.w / 2, y: 0, w: b.w, h: b.h };
      x += b.w + gap;
      return r;
    });
  };
  // صفان مضبوطان بنفس العرض
  const two = (F, k, A, g, cap) => {
    const sum = (L) => L.reduce((x, q) => x + q.ar, 0),
      a = F.slice(0, k),
      b = F.slice(k),
      w = Math.min(A.w, (A.h - g) / (1 / sum(a) + 1 / sum(b))),
      ra = line(a, { w, h: 1e5 }, g, cap),
      rb = line(b, { w, h: 1e5 }, g, cap),
      ha = Math.max(...ra.map((r) => r.h)),
      hb = Math.max(...rb.map((r) => r.h));
    return [...ra.map((r) => ({ ...r, y: -(hb + g) / 2, ln: 0 })), ...rb.map((r) => ({ ...r, y: (ha + g) / 2, ln: 1 }))];
  };
  // شرائح لونية تملأ الشاشة
  const bars = (s, n, colors, cls = 'wd-bar') =>
    Array.from({ length: n }, (_, k) => el(cls, s.bg, `left:${(k * 100) / n}%;width:${100 / n + 0.12}%;background:${colors ? colors[k % colors.length] : 'var(--cb)'}`));

  const W = {
    // ===== الشعارات: أسطوانة تدور، الملون قدام ونسخته السوداء من ورا =====
    drum: {
      T: 0,
      // وقفة لكل لون في شريط التنقل (PARTS)، والطول نفسه
      steps: () => 4,
      len: 0.35,
      spin: true,
      front: (all) => all.filter((q) => !q.g),
      lay(F, c) {
        const R = c.m ? 5 : 3,
          C = Math.ceil(F.length / R),
          rad = c.m ? c.VW * 0.36 : Math.min(c.VW * 0.36, c.H * 0.66),
          w = Math.min(((c.A.h / R) * 0.86) | 0, ((Math.PI * 2 * rad) / C) * 0.84, c.cap(F[0]));
        return F.map((q, k) => {
          const r = (k / C) | 0;
          return { part: Math.floor((k * 5) / F.length), x: 0, y: c.A.y + c.A.h / 2 - c.H / 2 + (r - (R - 1) / 2) * (c.A.h / R), w, r, rad, a: ((k % C) + (r % 2) / 2) * (360 / C) };
        });
      },
      draw(s, c, a) {
        cl(s.bg, a < 0.56 ? `path("${c.mark(E(a, 0, 0.56))}")` : '');
        const go = (c.time * 0.0032 + s.t * 47.5 + c.cx * 7) % 360;
        for (const q of s.Q) {
          const e = E(a, 0.3 + q.r * 0.04, 0.86 + q.r * 0.04),
            d = q.r % 2 ? -1 : 1,
            g = ((q.a + d * (go - (1 - e) * 150)) * Math.PI) / 180,
            co = Math.cos(g),
            R = q.rad * mix(1.9, 1, e),
            // شعارات الجزء الحالي أقرب شوي
            up = E(1 - Math.abs(s.t - q.part)) * e * 46;
          put(q, Math.sin(g) * R, q.y + (1 - e) * c.H * (0.5 + q.r * 0.12), { free: true, z: (co - 1) * R + up * co, ry: (g * 180) / Math.PI, zi: Math.round(co * 8) + 20, on: e > 0 });
        }
      },
    },

    // ===== مفهوم الشعار: طاولة الرسم. خطوط البناء تتحرك وتفتح التصميم من بينها =====
    draft: {
      T: 1,
      lay(F, c) {
        const g = c.m ? 10 : 18,
          A = c.A,
          n = F.length - 1,
          sum = n ? F.slice(1).reduce((a, q) => a + q.ar, 0) / n : 0;
        if (c.m || !n) {
          const w = Math.min(A.w, (A.h - (n ? (A.w - g * (n - 1)) / (sum * n) + g : 0)) * F[0].ar, c.cap(F[0])),
            sw = n ? w / (sum * n + ((g * (n - 1)) / w) * 0) : 0,
            sh = n ? (w - g * (n - 1)) / (sum * n) : 0,
            h = w / F[0].ar,
            y0 = A.y + A.h / 2 - (h + sh + g) / 2 - c.H / 2;
          let x = -w / 2;
          return F.map((q, k) => {
            if (!k) return { x: 0, y: y0 + h / 2, w, main: true };
            const r = { x: x + (sh * q.ar) / 2, y: y0 + h + g + sh / 2, w: sh * q.ar };
            x += sh * q.ar + g;
            return r;
          });
        }
        // اللوحة الكبيرة والتطبيقات على نفس الشبكة بالضبط
        let h = Math.min(A.h, c.cap(F[0]) / F[0].ar);
        const col = (h) => ((h - g * (n - 1)) / n) * Math.max(...F.slice(1).map((q) => q.ar));
        while (h * F[0].ar + g + col(h) > A.w) h -= 4;
        const w = h * F[0].ar,
          cw = col(h),
          d = c.sd,
          x0 = A.x + A.w / 2 - c.VW / 2,
          y0 = A.y + A.h / 2 - c.H / 2,
          sh = (h - g * (n - 1)) / n;
        return F.map((q, k) => (k ? { x: x0 + (d * (w + g)) / 2 + (d * -(cw - sh * q.ar)) / 2, y: y0 - h / 2 + sh / 2 + (k - 1) * (sh + g), w: sh * q.ar } : { x: x0 - (d * (cw + g)) / 2, y: y0, w, main: true }));
      },
      dress(s) {
        s.X = [0, 1].map(() => el('wd-v', s.el));
        s.Y = [0, 1].map(() => el('wd-h', s.el));
        s.N = [0, 1, 2, 3].map(() => el('wd-node', s.el));
      },
      draw(s, c, a, b) {
        const o = E(a, 0.02, 0.44);
        cl(s.bg, o < 1 ? `inset(0 ${(50 * (1 - o)).toFixed(3)}%)` : '');
        const m = s.Q[0],
          e = E(a, 0.32, 0.8),
          out = E(b, 0, 0.6),
          hw = (m.w / 2) * e + out * c.VW * 0.8,
          hh = (m.h / 2) * e + out * c.H * 0.8,
          l = a > 0.02 && a < 0.44 ? E(a, 0.02, 0.12) : a > 0.02 ? 1 : 0;
        [-1, 1].forEach((d, k) => {
          // قبل ما تفتح اللوحة، الخطان هما حدود الورقة الجديدة وهي تنفتح
          const x = a < 0.44 ? mix((d * o * c.VW) / 2, m.x + d * hw, E(a, 0.3, 0.44)) : m.x + d * hw;
          tf(s.X[k], `translate3d(${x.toFixed(1)}px,0,0) scaleY(${l})`);
          tf(s.Y[k], `translate3d(0,${(m.y + d * hh).toFixed(1)}px,0) scaleX(${E(a, 0.34, 0.6).toFixed(4)})`);
        });
        s.N.forEach((n, k) => tf(n, `translate3d(${(m.x + (k % 2 ? 1 : -1) * hw).toFixed(1)}px,${(m.y + (k > 1 ? 1 : -1) * hh).toFixed(1)}px,0) scale(${(E(a, 0.55, 0.75) * (1 - out)).toFixed(3)})`));
        const n = s.Q.length;
        s.Q.forEach((q, k) => {
          if (!k) {
            put(q, q.x - c.cx * 5, q.y - c.cy * 4, { on: e > 0 });
            const v = ((1 - e) * 50).toFixed(2);
            cl(q.e.firstChild, e < 1 ? `inset(${v}% ${v}%)` : '');
          } else {
            const u = st(a, k - 1, n - 1, 0.58, 0.3, 0.1);
            put(q, q.x - c.cx * 9, q.y - c.cy * 7, { on: u > 0 });
            cl(q.e.firstChild, u < 1 ? `inset(0 0 ${((1 - u) * 100).toFixed(2)}% 0)` : '');
          }
        });
      },
    },

    // ===== الهويات: ألوان الهوية نفسها ترتفع كشرائح، واللوحة بعرض كبير ملتصقة بطرف الشاشة =====
    swatch: {
      T: 0,
      cov: 0.62,
      lay(F, c) {
        const d = c.sd,
          n = F.length - 1;
        if (c.m) {
          const w = Math.min(c.VW, c.cap(F[0])),
            h = w / F[0].ar,
            top = 74,
            sw = Math.min((c.VW - 48) / Math.max(1, n), (c.A.y + c.A.h - c.H * 0.01 - top - h - 20) * 1.02);
          return F.map((q, k) => (k ? { x: ((k - 1 - (n - 1) / 2) * (c.VW - 28)) / n, y: top + h + 14 + sw / q.ar / 2 - c.H / 2 + (k % 2 ? 0 : 6), w: sw } : { x: 0, y: top + h / 2 - c.H / 2, w }));
        }
        const h = Math.min(c.T.t, (c.VW * 0.66) / F[0].ar, c.cap(F[0]) / F[0].ar),
          w = h * F[0].ar,
          free = c.VW - w,
          sh = Math.min((h - 84 - 2 * 18) / 3, free * 0.6);
        return F.map((q, k) => {
          if (!k) return { x: (-d * (c.VW - w)) / 2, y: h / 2 - c.H / 2, w, flush: true };
          const pw = Math.min(sh * q.ar, free * 0.7);
          return { x: d * (w / 2) + d * ((k % 2 ? -1 : 1) * free * 0.12), y: 84 + (k - 1) * (sh + 18) + sh / 2 - c.H / 2, w: pw };
        });
      },
      dress(s) {
        const n = 6,
          col = [...(s.look.c || ['#f1f1f1', '#111113']), '#ffffff'].filter((v) => v.toLowerCase() != (s.look.bg || '').toLowerCase());
        s.B1 = bars(s, n, col);
        s.B2 = bars(s, n);
      },
      draw(s, c, a) {
        const n = s.B1.length;
        s.B1.forEach((e, k) => tf(e, `scaleY(${st(a, c.rtl ? n - 1 - k : k, n, 0, 0.3, 0.14).toFixed(4)})`));
        // اللون الأساسي يغطي الشرائح ويترك منها خيط تحت: ألوان الهوية تبقى ظاهرة
        s.B2.forEach((e, k) => tf(e, `translateY(${(-10 * E(a, 0.3, 0.6)).toFixed(1)}px) scaleY(${(st(a, c.rtl ? n - 1 - k : k, n, 0.16, 0.3, 0.14) * 1.001).toFixed(4)})`));
        const m = s.Q[0],
          d = c.sd,
          e = E(a, 0.34, 0.82);
        s.Q.forEach((q, k) => {
          if (!k) return put(q, q.x - d * (1 - e) * (q.w + 40), q.y, { on: a > 0.3 });
          const u = st(a, k - 1, s.Q.length - 1, 0.54, 0.34, 0.1);
          put(q, mix(m.x, q.x, u) - c.cx * 12, mix(m.y, q.y, u) - c.cy * 9, { rz: (1 - u) * -14 * d, s: mix(0.7, 1, u), on: u > 0, zi: u < 1 ? 0 : 2 });
        });
        if (m.zi != 1) m.e.style.zIndex = m.zi = 1;
      },
    },

    // ===== أفكار ذكية: ضوء ينفتح حول الفكرة، وباقي الأفكار تطلع منها =====
    light: {
      T: 0,
      center: true,
      lay(F, c) {
        const n = F.length,
          A = c.A,
          y0 = A.y + A.h / 2 - c.H / 2;
        if (n == 2 && !c.m) return line(F, { w: A.w * 0.72, h: A.h }, 40, c.cap, [1, 0.8]).map((r) => ({ ...r, y: y0 }));
        if (c.m) return null;
        const w = Math.min(A.h * F[0].ar, A.w * (n > 1 ? 0.4 : 0.8), c.cap(F[0])),
          side = Math.ceil((n - 1) / 2),
          rx = (A.w - w) / 2;
        return F.map((q, k) => {
          if (!k) return { x: 0, y: y0, w };
          const L = k % 2 ? -1 : 1,
            r = (k - 1) >> 1,
            cnt = L < 0 ? side : n - 1 - side,
            box = Math.min(A.h / cnt - 22, A.h * 0.52),
            pw = Math.min(box * q.ar, rx * 0.62, c.cap(q)),
            t = cnt > 1 ? r / (cnt - 1) - 0.5 : 0;
          return { x: L * (w / 2 + rx * (cnt > 1 ? 0.56 - Math.abs(t) * 0.22 : 0.52)), y: y0 + t * (A.h - pw / q.ar), w: pw };
        });
      },
      dress(s) {
        s.R = [0, 1].map(() => el('wd-ring', s.el));
      },
      draw(s, c, a) {
        const m = s.Q[0],
          D = Math.hypot(c.VW, c.H),
          e = E(a, 0, 0.56);
        cl(s.bg, e < 1 ? `circle(${(e * D).toFixed(1)}px at ${(c.VW / 2 + m.x * 0.4).toFixed(1)}px ${(c.H / 2 + m.y).toFixed(1)}px)` : '');
        s.R.forEach((r, k) => {
          const u = E(a, 0.12 + k * 0.1, 0.86);
          tf(r, `translate3d(${(m.x * (s.Q.length == 2 ? 0 : 1) - c.cx * 6).toFixed(1)}px,${(m.y - c.cy * 5).toFixed(1)}px,0) scale(${(u * (0.92 + k * 0.42) + (1 - u) * k * 0.02).toFixed(4)})`);
        });
        s.Q.forEach((q, k) => {
          const u = k ? st(a, k - 1, s.Q.length - 1, 0.42, 0.4, 0.14) : E(a, 0.24, 0.76),
            // الأفكار تمشي على قوس من المركز
            bend = Math.sin(u * Math.PI) * (k % 2 ? -1 : 1) * 60;
          put(q, mix(m.x * 0.4, q.x, u) - c.cx * (k ? 16 : 6), mix(m.y, q.y, u) + (k ? bend : 0) - c.cy * (k ? 12 : 5), { s: mix(k ? 0.12 : 0.55, 1, u), on: u > 0.001, zi: k ? 1 : 2 });
          const v = k ? 1 : E(a, 0.24, 0.6);
          if (q.o != v) q.e.style.opacity = q.o = v;
        });
      },
    },

    // ===== السوشيال: خلاصة ما توقف. الأعمدة تمشي عكس بعض، والمشروع الجاي يجي وراها مباشرة =====
    feed: {
      T: 1,
      under: true,
      cov: 1,
      max: (m) => (m ? 6 : 9),
      order: true,
      lay(F, c) {
        const n = F.length,
          C = c.m ? 2 : n > 5 ? 3 : 2,
          g = c.m ? 10 : 20,
          A = c.m ? { x: 14, w: c.VW - 28 } : c.A,
          w = Math.min((A.w - g * (C - 1)) / C, c.cap(F[0]), c.m ? 1e4 : (c.H * 0.66) * F[0].ar),
          hs = Array(C).fill(0),
          R = F.map((q) => {
            const k = hs.indexOf(Math.min(...hs)),
              h = w / q.ar,
              r = { col: k, y: hs[k] + h / 2, w };
            hs[k] += h + g;
            return r;
          });
        const cy = c.m ? c.H * 0.36 - c.H / 2 : 0;
        return R.map((r) => ({ w: r.w, col: r.col, x: A.x + A.w / 2 - c.VW / 2 + (r.col - (C - 1) / 2) * (w + g), y: r.y - (hs[r.col] - g) / 2 + cy, run: Math.max(...hs) / 2 + c.H * 0.62 }));
      },
      draw(s, c, a, b) {
        s.bg.style.opacity = E(a, 0.12, 0.72).toFixed(3);
        // الحركة خطية مع التمرير: ما فيها بداية ولا نهاية
        const d = a < 1 ? -(1 - E(a, 0, 1)) : E(b, 0, 1);
        for (const q of s.Q) {
          const w = q.col % 2 ? -1 : 1;
          put(q, q.x - c.cx * 4 * w, q.y - w * d * q.run - w * c.drift * c.H * 0.35, { free: d != 0 || c.drift });
        }
      },
    },

    // ===== بوسترات الأفلام: صالة سينما. الستارة تنزل، والبوسترات تمر قدامك واحد واحد =====
    cinema: {
      T: 0,
      center: true,
      all: true,
      len: 0.55,
      max: () => 12,
      steps: (n) => n - 1,
      lay(F, c) {
        const h = Math.min(c.A.h * (c.m ? 0.98 : 1), (c.VW * 0.74) / F[0].ar);
        return F.map((q) => ({ x: 0, y: c.A.y + c.A.h / 2 - c.H / 2, w: Math.min(h * q.ar, c.cap(q)) }));
      },
      dress(s) {
        s.B = [0, 1].map((k) => el('wd-cur', s.bg, k ? 'right:0;transform-origin:100% 0' : 'left:0;transform-origin:0 0'));
        s.sp = el('wd-spot', s.el);
      },
      draw(s, c, a) {
        const cu = E(a, 0, 0.5);
        s.B.forEach((e) => tf(e, `scaleX(${cu.toFixed(4)})`));
        const li = E(a, 0.5, 0.9).toFixed(3);
        if (s.sp._o != li) s.sp.style.opacity = s.sp._o = li;
        s.Q.forEach((q, k) => {
          // القائمة تلف على نفسها، فالجهتان دائماً مليانة
          const N = s.Q.length,
            d = N > 6 ? ((((k - s.t + N / 2) % N) + N) % N) - N / 2 : k - s.t,
            m = Math.abs(d),
            g = Math.sign(d) * -c.sd,
            u = E(a, 0.36 + Math.min(4, m) * 0.05, 0.78 + Math.min(4, m) * 0.05),
            near = Math.min(1, m),
            ne = near * near * (3 - 2 * near),
            x = g * (ne * c.VW * (c.m ? 0.52 : 0.27) + Math.max(0, m - 1) * c.VW * (c.m ? 0.3 : 0.155));
          put(q, x - c.cx * 10 * (1 + m), q.y + (1 - u) * c.H, { free: m > 0.001 || u < 1, z: -ne * 260 - Math.max(0, m - 1) * 150, ry: -g * ne * 34 + (m < 0.5 ? c.cx * 3 : 0), zi: 40 - Math.round(m * 4), on: m < 4.2 && u > 0 });
          const sh = Math.min(0.72, ne * 0.34 + Math.max(0, m - 1) * 0.16).toFixed(2);
          if (q.sh != sh) q.e.style.setProperty('--sh', (q.sh = sh));
        });
      },
    },

    // ===== دعوات الزفاف: الظرف يتقفل، ثم تطلع منه البطاقات بهدوء =====
    fold: {
      T: 0,
      center: true,
      max: (m) => (m ? 3 : 5),
      lay(F, c) {
        if (c.m && F.length > 1) {
          const L = line(F.slice(1), { w: c.A.w, h: c.A.h * 0.34 }, 14, c.cap),
            top = Math.min(c.A.h * 0.62, (c.A.w / F[0].ar) * 0.86, c.cap(F[0]) / F[0].ar),
            low = Math.max(...L.map((r) => r.h)),
            y0 = c.A.y + (c.A.h - top - low - 16) / 2 - c.H / 2;
          return [{ x: 0, y: y0 + top / 2, w: top * F[0].ar }, ...L.map((r) => ({ ...r, y: y0 + top + 16 + low / 2 }))];
        }
        // بطاقات عريضة: صفان، حتى تبقى كبيرة وواضحة
        if (F.length > 3 && F.reduce((x, q) => x + q.ar, 0) > (c.A.w / c.A.h) * 1.5) return two(F, F.length >> 1, { w: c.A.w * 0.9, h: c.A.h }, 24, c.cap).map((r) => ({ ...r, y: r.y + c.A.y + c.A.h / 2 - c.H / 2 }));
        // الأهم في الوسط والباقي ينزل حوله مثل القوس
        const n = F.length,
          mid = [];
        F.forEach((q, k) => (k % 2 ? mid.push(q) : mid.unshift(q)));
        if (n == 2) mid.reverse();
        const hs = mid.map((q) => 1 - Math.abs(mid.indexOf(q) - mid.indexOf(F[0])) * 0.16),
          L = line(mid, c.A, 26, c.cap, hs);
        return F.map((q) => {
          const j = mid.indexOf(q);
          return { ...L[j], y: c.A.y + c.A.h - L[j].h / 2 - c.H / 2 - (c.A.h - Math.max(...L.map((r) => r.h))) / 2, rz: (j - mid.indexOf(F[0])) * 1.6 };
        });
      },
      dress(s) {
        s.D = [0, 1].map((k) => el('wd-door', s.bg, k ? 'right:0;transform-origin:100% 50%' : 'left:0;transform-origin:0 50%'));
        s.F = [el('wd-flap', s.el), el('wd-pock', s.el)];
      },
      draw(s, c, a) {
        const d = E(a, 0, 0.42);
        s.D.forEach((e, k) => tf(e, `perspective(1600px) rotateY(${((k ? -1 : 1) * (1 - d) * -92).toFixed(2)}deg)`));
        // جيب الظرف: يطلع من تحت، تخرج منه البطاقات، ثم ينزل
        const y = (1 - E(a, 0.3, 0.5) + E(a, 0.7, 0.98)) * 100;
        tf(s.F[0], `translateY(${(-y * 1.2).toFixed(2)}%)`);
        tf(s.F[1], `translateY(${y.toFixed(2)}%)`);
        const n = s.Q.length;
        s.Q.forEach((q, k) => {
          const u = st(a, k, n, 0.42, 0.4, 0.14);
          put(q, mix(q.x * 0.35, q.x, u) - c.cx * 9, mix(c.H * 0.9, q.y, u) - c.cy * 7, { rz: q.rz ? mix(q.rz * 4, q.rz, u) : 0, on: u > 0, zi: 5 - k });
        });
      },
    },

    // ===== واجهات المستخدم: نطير بين النوافذ في العمق =====
    depth: {
      T: 0,
      all: true,
      len: 0.8,
      max: () => 8,
      steps: (n) => n - 1,
      lay: (F, c) => F.map((q) => ({ x: 0, y: c.A.y + c.A.h / 2 - c.H / 2 + (c.m ? 0 : c.H * 0.03), w: Math.min(c.A.h * 0.94 * q.ar, c.A.w, c.cap(q)) })),
      draw(s, c, a) {
        const e = E(a, 0, 0.55);
        cl(s.bg, e < 1 ? `inset(${((1 - e) * 50).toFixed(3)}% ${((1 - e) * 50).toFixed(3)}% round ${((1 - e) * 30).toFixed(1)}px)` : '');
        s.Q.forEach((q, k) => {
          const u = E(a, 0.26 + k * 0.04, 0.84 + k * 0.03),
            d = k - s.t + (1 - u) * 2.6;
          const f = Math.max(0, -d),
            o = Math.max(0, d);
          put(q, q.x - c.cx * (10 - 5 * o), q.y - o * c.H * (c.m ? 0.05 : 0.062) + E(f * 0.5) * 2 * c.H * 1.15 - c.cy * (8 - 4 * o), { free: d != 0, s: f ? 1 + f * 0.32 : 1 / (1 + o * 0.17), zi: 20 - k, on: f < 1 && o < 4.4 && a > 0.2 });
        });
      },
    },

    // ===== التغليف: الشاشة علبة، وكل مشروع وجه من وجوهها =====
    box: {
      T: 0,
      cov: 1,
      grid: true,
      draw(s, c, a, b) {
        const face = (e) => {
          const H = c.H / 2;
          return Math.abs(e) < 0.0005 ? 'none' : `perspective(1700px) translateZ(${(-H - Math.sin(Math.abs(e) * Math.PI) * c.H * 0.32).toFixed(1)}px) rotateX(${(e * -90).toFixed(3)}deg) translateZ(${H}px)`;
        };
        const x = a < 1 ? 1 - E(a) : -E(b);
        tf(s.el, face(x));
        if (s.i == 0 && a < 1) tf(c.hr, face(-E(a)));
        const sh = (Math.abs(x) * 0.55).toFixed(3);
        if (s.shade != sh) s.el.style.setProperty('--sh', (s.shade = sh));
        s.Q.forEach((q, k) => {
          const u = st(a, k, s.Q.length, 0.62, 0.26, 0.1);
          put(q, q.x - c.cx * 8, q.y - c.cy * 6, { z: (1 - u) * -160 + 0.01, s: mix(0.86, 1, u) });
        });
      },
    },

    // ===== إنفوجرافيك: الأعمال نفسها أعمدة رسم بياني تطلع =====
    chart: {
      T: 2,
      stack: true,
      all: true,
      max: (m) => (m ? 6 : 12),
      lay(F, c) {
        const cols = c.m ? [1, 2, 3] : [1, 1, 2, 2, 3, 3].slice(0, F.length < 12 ? 4 : 6),
          C = cols.length,
          g = c.m ? 8 : 14,
          ar = F.reduce((a, q) => a + q.ar, 0) / F.length,
          top = c.m ? 96 : 84,
          w = Math.min((c.VW - 2 * c.pad - g * (C - 1)) / C, ((c.H - top - 34 - 2 * g) / 3) * ar, c.cap(F[0])),
          tot = w * C + g * (C - 1);
        let k = 0;
        const R = [];
        // الأعمدة تكبر مع اتجاه القراءة
        cols.forEach((n, j) => {
          let y = c.H / 2 - (c.m ? 26 : 34);
          for (let r = 0; r < n && k < F.length; r++, k++) {
            const h = w / F[k].ar;
            R.push({ x: c.sd * (tot / 2 - w / 2 - j * (w + g)) , y: y - h / 2, w, col: j });
            y -= h + g;
          }
        });
        return R;
      },
      dress(s, c) {
        s.B = bars(s, c.m ? 3 : 6);
      },
      draw(s, c, a) {
        const n = s.B.length;
        s.B.forEach((e, k) => tf(e, `scaleY(${st(a, c.rtl ? n - 1 - k : k, n, 0, 0.36, 0.2).toFixed(4)})`));
        for (const q of s.Q) {
          const u = E(a, 0.32 + q.col * 0.05, 0.7 + q.col * 0.05);
          put(q, q.x - c.cx * 5, q.y + (1 - u) * c.H, { on: u > 0 });
        }
      },
    },

    // ===== تايبوجرافي: الحروف تتمدد، والأعمال سطر مضبوط من الطرف للطرف =====
    type: {
      T: 2,
      big: true,
      lay(F, c) {
        if (c.m) return null;
        const y0 = c.A.y + c.A.h / 2 - c.H / 2;
        if (F.length < 4) return line(F, c.A, 18, c.cap).map((r) => ({ ...r, y: y0 }));
        return two(F, F.length > 4 ? 2 : 1, c.A, 18, c.cap).map((r) => ({ ...r, y: r.y + y0 }));
      },
      draw(s, c, a, b) {
        const e = E(a, 0, 0.5),
          at = ((s.T.t + s.T.h * 0.8) / c.H) * 100;
        // الصفحة تنفتح من سطر الكتابة
        cl(s.bg, e < 1 ? `inset(${(at * (1 - e)).toFixed(2)}% 0 ${((100 - at) * (1 - e)).toFixed(2)}% 0)` : '');
        s.Q.forEach((q, k) => {
          const u = st(a, k, s.Q.length, 0.36, 0.4, 0.16),
            d = (q.ln ? -1 : 1) * c.sd;
          put(q, q.x + d * (1 - u) * 90 - c.cx * 5 * d - c.drift * d * 40, q.y, { on: u > 0 });
          const v = ((1 - u) * 100).toFixed(2);
          cl(q.e.firstChild, u < 1 ? (d > 0 ? `inset(0 0 0 ${v}%)` : `inset(0 ${v}% 0 0)`) : '');
        });
        // الحرف يتمدد من السطر، ثم ينكمش عليه
        const y = mix(0, 1, E(a, 0.3, 0.8)) + Math.sin(E(a, 0.3, 0.86) * Math.PI) * 0.7;
        tf(s.h, `scaleY(${(y * (1 - E(b, 0, 0.5))).toFixed(4)})`);
        if (s.h.style.transformOrigin != '50% 80%') s.h.style.transformOrigin = '50% 80%';
      },
    },

    // ===== رسم الشخصيات: لوحة شرائح تدور، ووجه يتحول إلى وجه =====
    slats: {
      T: 1,
      all: true,
      len: 0.8,
      max: () => 6,
      steps: (n) => n - 1,
      lay: (F, c) => F.map((q) => ({ x: c.A.x + c.A.w / 2 - c.VW / 2, y: c.A.y + c.A.h / 2 - c.H / 2, w: Math.min(c.A.w, c.A.h * q.ar, c.cap(q)) })),
      dress(s, c) {
        const M = c.m ? 7 : 11,
          FW = Math.max(...s.Q.map((q) => q.w)),
          FH = Math.max(...s.Q.map((q) => q.h)),
          sw = FW / M;
        s.B = bars(s, M);
        s.S = document.createElement('div');
        s.S.className = 'wd-slats';
        s.S.style.cssText = `width:${FW}px;height:${FH}px;margin:${-FH / 2}px 0 0 ${-FW / 2}px;transform:translate3d(${s.Q[0].x}px,${s.Q[0].y}px,0)`;
        s.sw = sw;
        s.P = Array.from({ length: M }, (_, j) => {
          const p = document.createElement('div');
          p.style.cssText = `left:${j * sw}px;width:${sw}px;height:${FH}px`;
          p.F = [-1, ...s.Q.keys()].map((k) => {
            const f = document.createElement('span'),
              q = s.Q[k];
            if (q) {
              const m = q.e.querySelector('img').cloneNode();
              m.decoding = 'sync';
              m.style.cssText = `width:${q.w}px;height:${q.h}px;left:${(FW - q.w) / 2 - j * sw}px;top:${(FH - q.h) / 2}px`;
              f.append(m);
            }
            f.style.transform = `rotateY(${(k & 1) * 90}deg) translateZ(${sw / 2}px)`;
            p.append(f);
            return f;
          });
          s.S.append(p);
          return p;
        });
        s.el.append(s.S);
      },
      draw(s, c, a) {
        const M = s.B.length;
        s.B.forEach((e, k) => tf(e, `scaleX(${st(a, c.rtl ? M - 1 - k : k, M, 0, 0.3, 0.2).toFixed(4)})`));
        const t = a < 1 ? -1 + E(a, 0.36, 0.92) : s.t,
          k = Math.floor(t + 1e-4),
          f = t - k,
          rest = f < 0.0006;
        s.Q.forEach((q, j) => put(q, q.x, q.y, { on: rest && j == k }));
        if (s.S._r !== rest) s.S.style.visibility = (s.S._r = rest) ? 'hidden' : '';
        if (rest) return;
        s.P.forEach((p, j) => {
          if (p.k !== k) {
            p.F.forEach((e, n) => (e.style.display = n - 1 == k || n - 1 == k + 1 ? '' : 'none'));
            p.k = k;
          }
          const u = E(f, ((c.rtl ? M - 1 - j : j) / M) * 0.42, ((c.rtl ? M - 1 - j : j) / M) * 0.42 + 0.58);
          // الوجه الفردي على جنب المنشور، والزوجي قدام
          const r = (k & 1 ? -90 : 0) + (k & 1 ? 90 * u : -90 * u);
          tf(p, `translateZ(${(-s.sw / 2).toFixed(1)}px) rotateY(${r.toFixed(2)}deg)`);
        });
      },
    },

    // ===== التصوير: فتحة العدسة، والصور مطبوعة ومرصوصة على الطاولة =====
    photo: {
      T: 0,
      max: (m) => (m ? 4 : 6),
      grid: true,
      print: true,
      tilt: [-2.4, 3.1, -4, 2.2, 4.4, -3],
      draw(s, c, a) {
        const e = E(a, 0, 0.58);
        if (e < 1) {
          const r = Math.hypot(c.VW, c.H) * 0.62 * e,
            g = (1 - e) * 1.9;
          cl(s.bg, `polygon(${Array.from({ length: 7 }, (_, k) => `${(c.VW / 2 + Math.cos(g + (k * Math.PI * 2) / 7) * r).toFixed(1)}px ${(c.H / 2 + Math.sin(g + (k * Math.PI * 2) / 7) * r).toFixed(1)}px`).join(',')})`);
        } else cl(s.bg, '');
        s.Q.forEach((q, k) => {
          const u = st(a, k, s.Q.length, 0.38, 0.32, 0.26);
          // الصورة تنزل من فوق على الطاولة وتستقر
          put(q, q.x + (1 - u) * (q.x > 0 ? 120 : -120) - c.cx * (6 + k * 2), q.y - (1 - u) * 90 - c.cy * (5 + k * 1.5), { s: mix(1.55, 1, u), rz: q.rz * mix(-2.4, 1, u), on: u > 0, o: +E(u, 0, 0.35).toFixed(3) });
        });
      },
    },

    // ===== ثلاثي الأبعاد: الأعمال في مدار، وكل واحد ياخذ دوره في المقدمة =====
    orbit: {
      T: 0,
      center: true,
      all: true,
      len: 0.6,
      max: () => 9,
      steps: (n) => (n > 1 ? n - 1 : 0),
      lay: (F, c) => F.map((q) => ({ x: 0, y: c.A.y + c.A.h * 0.54 - c.H / 2, w: Math.min(c.A.h * 0.86 * q.ar, c.A.w * (c.m ? 1 : F.length > 1 ? 0.5 : 0.7), c.cap(q)) })),
      dress(s) {
        s.R = [0, 1].map(() => el('wd-orb', s.el));
      },
      draw(s, c, a) {
        const e = E(a, 0, 0.58),
          D = Math.hypot(c.VW, c.H);
        // كوكب يطلع من تحت الأفق
        cl(s.bg, e < 1 ? `circle(${(e * D * 1.25).toFixed(1)}px at 50% ${(140 - e * 40).toFixed(2)}%)` : '');
        const n = s.Q.length,
          rx = c.VW * (c.m ? 0.7 : 0.47),
          rz = c.m ? 520 : 1050,
          u = E(a, 0.3, 0.92);
        s.R.forEach((r, k) => tf(r, `translate3d(0,${(s.Q[0].y + (1 - u) * c.H * 0.6).toFixed(1)}px,${-rz}px) rotateX(${(80 - k * 4 - c.cy * 3).toFixed(2)}deg) scale(${(u * (1 + k * 0.34)).toFixed(3)})`));
        s.Q.forEach((q, k) => {
          const g = ((k - s.t) / n) * Math.PI * 2 * c.sd + (1 - u) * 2.2 + (n > 1 ? c.cx * 0.05 : 0),
            co = Math.cos(g),
            z = (co - 1) * rz;
          put(q, Math.sin(g) * rx * mix(1.6, 1, u), q.y + (1 - co) * -c.H * 0.09 + (1 - u) * c.H * 0.7, { free: co < 0.9999, z, ry: Math.sin(g) * 26, zi: Math.round(co * 40) + 50, on: u > 0 });
          const sh = ((1 - co) * 0.3).toFixed(2);
          if (q.sh != sh) q.e.style.setProperty('--sh', (q.sh = sh));
        });
      },
    },

    // ===== الفيديو: مؤشر الخط الزمني يمسح الشاشة ويكشف المشهد =====
    time: {
      T: 0,
      lay: (F, c) => (c.m ? null : line(F, { w: c.A.w * 0.8, h: c.A.h }, 60, c.cap).map((r) => ({ ...r, y: c.A.y + c.A.h / 2 - c.H / 2 }))),
      dress(s) {
        s.ph = el('wd-play', s.el);
      },
      draw(s, c, a) {
        const e = E(a, 0, 0.72),
          v = ((1 - e) * 100).toFixed(3);
        cl(s.bg, e < 1 ? (c.rtl ? `inset(0 0 0 ${v}%)` : `inset(0 ${v}% 0 0)`) : '');
        const x = (c.rtl ? 0.5 - e : e - 0.5) * c.VW;
        tf(s.ph, `translate3d(${x.toFixed(1)}px,0,0) scaleY(${(E(a, 0, 0.12) * (1 - E(a, 0.72, 0.9))).toFixed(3)})`);
        s.Q.forEach((q) => {
          // كل قطعة تنكشف بنفس المؤشر وهو يمر عليها
          const p = clamp(((c.rtl ? q.x + q.w / 2 - x : x - q.x + q.w / 2) / q.w) * 100, 0, 100),
            h = (100 - p).toFixed(2);
          put(q, q.x, q.y, { on: p > 0 });
          cl(q.e.firstChild, p < 100 ? (c.rtl ? `inset(-9% -9% -9% ${h}%)` : `inset(-9% ${h}% -9% -9%)`) : '');
        });
      },
    },
  };

  // القسم وعالمه. الأقسام الجديدة من اللوحة تاخذ «الكتاب»
  const MAP = {
    logos: 'drum',
    'logo-concept': 'draft',
    identity: 'swatch',
    ideas: 'light',
    social: 'feed',
    'movie-posters': 'cinema',
    weddings: 'fold',
    ui: 'depth',
    packaging: 'box',
    infographics: 'chart',
    typography: 'type',
    characters: 'slats',
    'product-photo': 'photo',
    '3d': 'orbit',
    'video-motion': 'time',
  };
  // خلفية افتتاحية كل قسم: رسمة خفيفة من أدوات الحرفة نفسها
  const P = (d, o = 0.16, w = 1.5) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" opacity="${o}"/>`,
    B = (x, y, w, h, o) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="currentColor" opacity="${o}"/>`,
    rng = (n, f) => Array.from({ length: n }, (_, k) => f(k)).join('');
  const MOTIF = {
    drum: () => rng(5, (k) => `<ellipse cx="800" cy="${170 + k * 140}" rx="620" ry="74" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".15"/>`) + P('M180 170V730M1420 170V730', 0.15),
    draft: () => P(rng(21, (k) => `M${k * 80} 0V900`) + rng(12, (k) => `M0 ${k * 80 + 10}H1600`), 0.07) + P('M0 250H1600M0 650H1600M400 0V900M1200 0V900', 0.28) + rng(4, (k) => `<rect x="${(k % 2 ? 1200 : 400) - 8}" y="${(k > 1 ? 650 : 250) - 8}" width="16" height="16" fill="var(--b)" stroke="currentColor" stroke-width="2" opacity=".7"/>`),
    swatch: () => rng(8, (k) => B(k * 200, 0, 201, 900, [0, 0.045, 0.02, 0.1, 0.03, 0.15, 0.06, 0.2][k])),
    light: () => rng(6, (k) => `<circle cx="800" cy="330" r="${140 + k * 130}" fill="#fff" opacity="${0.34 - k * 0.045}"/>`),
    feed: () => rng(5, (k) => rng(5, (j) => `<rect x="${40 + k * 312}" y="${-180 + j * 260 + (k % 2 ? 120 : 0)}" width="280" height="230" rx="26" fill="currentColor" opacity="${0.035 + ((k * 3 + j) % 4) * 0.012}"/>`)),
    cinema: () => B(0, 0, 1600, 108, 0.9) + B(0, 792, 1600, 108, 0.9) + `<path d="M800 -60 330 792H1270Z" fill="#fff" opacity=".22"/>`,
    fold: () => `<path d="M0 0 800 520 1600 0Z" fill="#fff" opacity=".55"/>` + P('M0 0 800 520 1600 0M0 900 610 396M1600 900 990 396', 0.2),
    depth: () => rng(6, (k) => `<rect x="${90 + k * 118}" y="${50 + k * 66}" width="${1420 - k * 236}" height="${800 - k * 132}" rx="${26 - k * 3}" fill="currentColor" fill-opacity=".025" stroke="currentColor" stroke-opacity=".2" stroke-width="1.5"/>`),
    box: () => `<path d="M800 0V430L0 860V0Z" fill="#fff" opacity=".5"/><path d="M800 430 1600 860V900H0V860Z" fill="currentColor" opacity=".09"/>` + P('M800 0V430L0 860M800 430 1600 860', 0.22),
    chart: () => rng(8, (k) => B(k * 200 + 12, 900 - [90, 150, 130, 240, 310, 290, 470, 640][k], 176, 700, 0.05 + k * 0.012)) + P('M0 898H1600', 0.5, 3),
    type: () => P('M0 180H1600M0 430H1600M0 640H1600M0 760H1600', 0.2),
    slats: () => rng(16, (k) => B(k * 100, 0, 50, 900, 0.045) + B(k * 100 + 50, 0, 6, 900, 0.09)),
    photo: () => P('M120 220V120H220M1480 220V120H1380M120 680V780H220M1480 680V780H1380M770 450H830M800 420V480', 0.7, 3) + P('M533 0V900M1066 0V900M0 300H1600M0 600H1600', 0.12),
    orbit: () => rng(5, (k) => `<ellipse cx="800" cy="450" rx="${300 + k * 170}" ry="${90 + k * 62}" fill="none" stroke="currentColor" stroke-width="1.5" opacity="${0.3 - k * 0.045}" transform="rotate(-12 800 450)"/>`),
    time: () => P(rng(81, (k) => `M${k * 20} 0V${k % 5 ? 14 : 30}`), 0.4) + rng(4, (r) => B([100, 420, 0, 700][r], 560 + r * 84, [900, 620, 760, 900][r], 62, 0.05 + r * 0.02)) + `<path d="M1040 0V900" stroke="currentColor" stroke-width="3" opacity=".6"/>`,
    book: () => P('M800 80V820M800 80C600 20 300 30 120 90V830C300 770 600 760 800 820C1000 760 1300 770 1480 830V90C1300 30 1000 20 800 80', 0.18),
  };
  return {
    E,
    name: (key) => MAP[key] || 'book',
    get: (n) => W[n],
    motif: (n) => `<svg class="mo" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${(MOTIF[n] || MOTIF.book)()}</svg>`,
  };
})();
