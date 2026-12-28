// الطيور
// Three gulls built from bones and feathers. They wait on the boat, then fly into the letters
let map = null,
  sway = false,
  LAB = null,
  born = null,
  QL = { v: 1 },
  LAND = [0, 0],
  hq = () => {},
  shade = () => {},
  seen = () => {},
  box = () => {},
  splash = () => {},
  glow = () => {};
const still = () => {
  sway = false;
  map = (x, y) => {
    const w = cov.clientWidth,
      h = cov.clientHeight,
      iw = im.naturalWidth,
      ih = im.naturalHeight,
      k = Math.max(w / iw, h / ih),
      p = parseFloat(getComputedStyle(cov).getPropertyValue('--px')) / 100 || 0.5;
    return [(w - iw * k) * p + x * iw * k, (h - ih * k) * 0.4644 + y * ih * k, iw * k];
  };
};
{
  const F = $('fl'),
    g = F.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true });
  if (g) {
    const sh = (t, s) => {
        const o = g.createShader(t);
        g.shaderSource(o, s);
        g.compileShader(o);
        return o;
      },
      P = g.createProgram();
    g.attachShader(
      P,
      sh(g.VERTEX_SHADER, 'attribute vec3 p;attribute vec3 q;varying vec3 c;void main(){c=q;gl_Position=vec4(p,1.);}'),
    );
    g.attachShader(
      P,
      sh(
        g.FRAGMENT_SHADER,
        'precision mediump float;varying vec3 c;void main(){float l=c.x;if(c.y>-1.5){float e=abs(c.y);l*=1.-.34*smoothstep(.55,1.,e);l+=.05*(1.-smoothstep(.0,.12,e));l*=.95+.05*sin(c.z*70.+e*9.);}gl_FragColor=vec4(l*.97,l*.985,l*1.05,1.);}',
      ),
    );
    g.linkProgram(P);
    g.useProgram(P);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
    ['p', 'q'].forEach((n, i) => {
      const a = g.getAttribLocation(P, n);
      g.enableVertexAttribArray(a);
      g.vertexAttribPointer(a, 3, g.FLOAT, false, 24, i * 12);
    });
    g.enable(g.DEPTH_TEST);
    const { sin, cos, PI, min, max, hypot, atan2 } = Math,
      mix = (a, b, u) => a + (b - a) * u,
      cl = (x, a = 0, b = 1) => min(b, max(a, x)),
      ss = (a, b, x) => ((x = cl((x - a) / (b - a))), x * x * (3 - 2 * x)),
      ad = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k],
      cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
      nm = (a) => {
        const l = hypot(...a) || 1;
        return [a[0] / l, a[1] / l, a[2] / l];
      },
      dir = (y, p) => [cos(y) * cos(p), sin(p), sin(y) * cos(p)];
    const buf = new Float32Array(6 * 60000);
    let N = 0,
      CW = 1,
      CH = 1,
      X = 0,
      Y = 0,
      Z = 1,
      DZ = 0;
    const CE = cos(0.13),
      SE = sin(0.13);
    const vx = (p, l, u, v) => {
      buf[N++] = ((X + p[0] * Z) / CW) * 2 - 1;
      buf[N++] = 1 - ((Y - (p[1] * CE - p[2] * SE) * Z) / CH) * 2;
      buf[N++] = DZ - (p[2] * CE + p[1] * SE) * 0.08;
      buf[N++] = l;
      buf[N++] = u;
      buf[N++] = v;
    };
    // sky light from above, a soft key from the upper left, a thin rim at the edges
    const lit = (n, t) => {
      const f = Math.abs(n[2]),
        h = 0.5 + 0.5 * n[1],
        k = max(0, -0.45 * n[0] + 0.75 * n[1] + 0.48 * n[2]);
      return t * (0.28 + 0.75 * h * h + 0.95 * k) + 0.1 * max(0, n[1] + 0.15) * (1 - f);
    };
    const tube = (cs, up0, tone, M = 12) => {
      let A = null;
      const n = cs.length;
      cs.forEach((c, i) => {
        const a = cs[max(0, i - 1)][0],
          b = cs[min(n - 1, i + 1)][0],
          t = nm(ad(b, a, -1)),
          s = nm(cr(t, up0)),
          u = cr(s, t),
          B = [];
        for (let j = 0; j <= M; j++) {
          const q = (j / M) * 2 * PI,
            co = cos(q),
            si = sin(q),
            p = ad(ad(c[0], u, c[1] * co), s, c[2] * si),
            m = nm(ad(ad([0, 0, 0], u, co / c[1]), s, si / c[2]));
          B.push([p, lit(m, c[3] || tone)]);
        }
        if (A)
          for (let j = 0; j < M; j++) {
            for (const [p, l] of [A[j], B[j], A[j + 1], A[j + 1], B[j], B[j + 1]]) vx(p, l, -2, 0);
          }
        A = B;
      });
    };
    const PR = [
      [0, 0.62],
      [0.3, 1],
      [0.62, 1],
      [0.85, 0.74],
      [0.96, 0.4],
      [1, 0.05],
    ];
    // one feather: a blade from o along d, lying in the plane with normal n, bending by k toward the tip
    const quill = (o, d, n, L, W, tone, k) => {
      const s = cr(n, d);
      let A = null;
      const m = n[2] * CE + n[1] * SE < 0 ? [-n[0], -n[1], -n[2]] : n,
        l = lit(m, tone) * (m === n ? 1 : 0.8);
      for (const [t, w] of PR) {
        const c = ad(ad(o, d, L * t), n, k * t * t * L),
          B = [ad(c, s, -W * w), ad(c, s, W * w), t];
        if (A) {
          vx(A[0], l, -1, A[2]);
          vx(B[0], l, -1, t);
          vx(A[1], l, 1, A[2]);
          vx(A[1], l, 1, A[2]);
          vx(B[0], l, -1, t);
          vx(B[1], l, 1, t);
        }
        A = B;
      }
    };
    const draw = (s) => {
      const f0 = dir(s.yaw, s.pitch),
        r0 = nm(cr(f0, [0, 1, 0])),
        u0 = cr(r0, f0),
        R = ad(ad([0, 0, 0], r0, cos(s.roll)), u0, -sin(s.roll)),
        U = ad(ad([0, 0, 0], u0, cos(s.roll)), r0, sin(s.roll)),
        C = [s.lean * f0[0], s.hgt, s.lean * f0[2]],
        at = (x, y, z) => ad(ad(ad(C, f0, x), U, y), R, z),
        b = 1 + s.puff;
      // head stays level while the body moves under it
      const hc = ad(at(mix(0.45, 0.33, s.sit) + s.hx, mix(0.05, 0.235, s.sit) + s.hy, 0), [0, 1, 0], 0),
        hf = dir(s.yaw + s.look, s.nod),
        H = (x) => ad(hc, hf, x),
        nb = at(0.24, 0.045, 0),
        nk = ad(ad(nb, ad(hc, nb, -1), 0.55), f0, 0.035 * s.sit);
      tube(
        [
          [at(-0.66, 0.035, 0), 0.006, 0.02],
          [at(-0.57, 0.034, 0), 0.014, 0.034],
          [at(-0.48, 0.03, 0), 0.036 * b, 0.05 * b],
          [at(-0.36, 0.015, 0), 0.07 * b, 0.085 * b],
          [at(-0.2, -0.005, 0), 0.108 * b, 0.118 * b],
          [at(-0.03, -0.018, 0), 0.13 * b, 0.135 * b],
          [at(0.11, -0.008, 0), 0.124 * b, 0.13 * b],
          [nb, 0.1 * b, 0.104 * b],
          [nk, 0.074, 0.074],
          [ad(hc, hf, -0.012), 0.062, 0.058],
          [H(0.015), 0.03, 0.03],
        ],
        U,
        0.2,
        14,
      );
      tube(
        [
          [H(-0.078), 0.006, 0.006],
          [H(-0.066), 0.034, 0.031],
          [H(-0.035), 0.059, 0.053],
          [H(0.004), 0.066, 0.058],
          [H(0.042), 0.054, 0.046],
          [H(0.068), 0.034, 0.028],
          [H(0.08), 0.022, 0.016],
        ],
        [0, 1, 0],
        0.2,
        12,
      );
      const bl = ad(hf, [0, 1, 0], -0.1);
      tube(
        [
          [H(0.07), 0.022, 0.016],
          [ad(H(0.07), bl, 0.05), 0.018, 0.012],
          [ad(H(0.07), bl, 0.095), 0.0175, 0.009],
          [ad(ad(H(0.07), bl, 0.118), [0, 1, 0], -0.012), 0.004, 0.003],
        ],
        [0, 1, 0],
        0.34,
        8,
      );
      const hr = nm(cr(hf, [0, 1, 0])),
        hu = cr(hr, hf);
      for (const e of [-1, 1]) {
        const c = ad(ad(H(0.03), hr, 0.049 * e), hu, 0.016);
        tube(
          [
            [ad(c, hf, -0.0095), 0.001, 0.001],
            [c, 0.0095, 0.006],
            [ad(c, hf, 0.0095), 0.001, 0.001],
          ],
          [0, 1, 0],
          0.9,
          7,
        );
      }
      // tail
      for (let i = 0; i < 9; i++) {
        const q = (i - 4) / 4,
          a = q * (0.13 + 0.5 * s.tail),
          dn = s.tailp,
          d = nm(ad(ad(ad([0, 0, 0], f0, -cos(a)), R, sin(a)), U, -dn));
        quill(
          ad(at(-0.42, 0.03, q * 0.02), U, 0.004 * (4 - Math.abs(i - 4))),
          d,
          nm(ad(U, f0, -dn)),
          0.3 - 0.015 * Math.abs(q),
          0.034,
          0.17,
          0,
        );
      }
      // wings
      for (const e of [1, -1]) {
        const w = s.fold,
          rel = (sp, fo) => mix(sp, fo, w),
          ph = mix(s.flap, -1.36, ss(0.25, 1, w)),
          tw = mix(s.twist, 0, w),
          bt = 0.17 * w,
          S = at(mix(0.13, 0.05, w), mix(0.075, 0.098, w), e * mix(0.06, 0.112, w));
        const mk = (q) => {
            const a = ad(ad([0, 0, 0], R, e * cos(q)), U, sin(q)),
              n = ad(ad([0, 0, 0], U, cos(q)), R, -e * sin(q));
            let bb = ad(ad(ad([0, 0, 0], f0, cos(tw) * cos(bt)), n, sin(tw)), R, e * sin(bt));
            bb = nm(bb);
            return [a, bb, nm(ad(n, f0, -sin(tw)))];
          },
          A = mk(ph),
          Hn = mk(ph + mix(s.hand, 0, w)),
          pt = (o, q, L, M) => ad(ad(o, M[0], L * cos(q)), M[1], L * sin(q)),
          D = (q, M) => nm(ad(ad([0, 0, 0], M[0], cos(q)), M[1], sin(q)));
        const E = pt(S, rel(-0.22 - 0.2 * s.bend, -1.42), 0.19, A),
          W = pt(E, rel(0.42 + 0.35 * s.bend, 1.36), 0.31, A),
          K = pt(W, rel(-0.3 - 0.75 * s.bend, -1.5), 0.15, Hn),
          lft = (p, M, k) => ad(p, M[2], k);
        const rows = (M, o, q, L, Wd, i, tn) => {
          quill(lft(o, M, 0.001 * i), D(q, M), M[2], L, Wd, tn, s.flex * (1 - w) * (L > 0.35 ? 1 : 0.4));
        };
        for (let i = 0; i < 4; i++) {
          const t = i / 4;
          rows(A, ad(S, ad(E, S, -1), t), rel(-1.62, -1.52), rel(0.25 + 0.02 * i, 0.34), 0.05, i, 0.18);
        }
        for (let i = 0; i < 11; i++) {
          const t = i / 10;
          rows(
            A,
            ad(E, ad(W, E, -1), t),
            rel(mix(-1.62, -1.38, t), mix(-1.5, -1.56, t)),
            rel(0.3, mix(0.3, 0.36, t)),
            0.036,
            4 + i,
            0.185,
          );
        }
        for (let i = 0; i < 10; i++) {
          const t = i / 9;
          rows(
            Hn,
            ad(W, ad(K, W, -1), t),
            rel(mix(-1.36, -0.36 - 0.62 * s.bend, Math.pow(t, 0.85)), mix(-1.555, -1.535, t)),
            mix(0.32, 0.6, Math.pow(t, 0.7)) * (i == 9 ? 0.97 : 1),
            0.032 - 0.006 * t,
            15 - i * 0.6,
            0.13,
          );
        }
        // coverts, two overlapping rows
        for (const [k, Lc, wd, n] of [
          [0.012, 0.17, 0.04, 0],
          [0.02, 0.095, 0.036, 1],
        ]) {
          for (let i = 0; i < 4; i++) {
            const t = i / 4;
            rows(
              [A[0], A[1], A[2]],
              lft(ad(S, ad(E, S, -1), t), A, k),
              rel(-1.6, -1.5),
              Lc * 1.05,
              0.05,
              i,
              0.215 + n * 0.02,
            );
          }
          for (let i = 0; i < 10; i++) {
            const t = i / 9;
            rows(A, lft(ad(E, ad(W, E, -1), t), A, k), rel(mix(-1.6, -1.3, t), -1.5), Lc, wd, i + 4, 0.215 + n * 0.02);
          }
          for (let i = 0; i < 7; i++) {
            const t = i / 6;
            rows(
              Hn,
              lft(ad(W, ad(K, W, -1), t), Hn, k),
              rel(mix(-1.3, -0.5 - 0.6 * s.bend, t), -1.5),
              Lc * 0.95,
              wd * 0.8,
              14 - i * 0.5,
              0.19 + n * 0.02,
            );
          }
        }
        tube(
          [
            [S, 0.03, 0.045],
            [E, 0.026, 0.032],
            [ad(E, ad(W, E, -1), 0.5), 0.021, 0.022],
            [W, 0.02, 0.02],
            [K, 0.012, 0.012],
            [ad(K, D(rel(-0.36 - 0.6 * s.bend, -1.53), Hn), 0.1), 0.003, 0.003],
          ].map((c) => [lft(c[0], A, 0.006), c[1] * mix(1, 0.7, w), c[2] * mix(1, 0.7, w)]),
          A[2],
          0.225,
          8,
        );
      }
      // legs: feet stay planted on the ledge, or trail behind in the air
      const yf = dir(s.yaw, 0),
        yr = nm(cr(yf, [0, 1, 0]));
      for (const e of [-1, 1]) {
        const hip = at(-0.03, -0.1, e * 0.055),
          tr = at(mix(-0.3, 0.1, s.reach), mix(-0.09, -0.33, s.reach), e * 0.05),
          gd = ad(ad([0, 0, 0], yr, e * 0.055), yf, e * 0.018),
          ft = ad(tr, ad(gd, tr, -1), s.gnd),
          kn = ad(ad(hip, ad(ft, hip, -1), 0.42), yf, -0.045 * max(s.gnd, s.reach) - 0.02);
        tube(
          [
            [hip, 0.03, 0.03],
            [ad(hip, ad(kn, hip, -1), 0.6), 0.016, 0.016],
            [kn, 0.009, 0.009],
            [ft, 0.0075, 0.0075],
          ],
          yf,
          0.24,
          7,
        );
        const tf = nm(ad(ad([0, 0, 0], yf, max(s.gnd, s.reach * 0.6) + 0.02), f0, -(1 - max(s.gnd, s.reach))));
        for (const a of [-0.42, 0, 0.42])
          tube(
            [
              [ad(ft, [0, 1, 0], 0.006), 0.008, 0.008],
              [ad(ad(ft, tf, 0.085 * cos(a)), yr, 0.085 * sin(a)), 0.004, 0.006],
            ],
            [0, 1, 0],
            0.24,
            5,
          );
      }
    };
    // perch on the boat (image x,y), glyph and ledge inside it, size there, delay, resting directions
    const B = [
      {
        px: 0.7204,
        py: 0.557,
        top: 0.55,
        ld: 0,
        n: 1,
        lx: 321.5,
        ly: 195.2,
        ls: 32,
        wait: 0.5,
        y0: PI - 0.5,
        y1: 0.42,
      },
      {
        px: 0.785,
        py: 0.5545,
        top: 0.5362,
        ld: 1,
        n: 2,
        lx: 401,
        ly: 167.8,
        ls: 23.5,
        wait: 1.7,
        y0: PI - 0.25,
        y1: PI - 0.38,
      },
      { px: 0.5585, py: 0.5585, n: 0, lx: 246, ly: 168.2, ls: 23.5, wait: 3, y0: PI - 0.75, y1: PI - 0.3 },
    ];
    // tops of the letters: where a tapped bird can go (glyph, x, y, size)
    const TOP = [
      [0, 240, 131.8, 18.5],
      [1, 321.5, 130.6, 18],
      [2, 398, 131.9, 18.5],
      [3, 467, 131.9, 19],
      [4, 533, 131.9, 25],
      [5, 602, 130.6, 25],
      [6, 660, 131.5, 25],
      [7, 718.5, 131.5, 25],
      [8, 777.5, 130.6, 25],
    ];
    B.forEach((b, i) =>
      Object.assign(b, {
        to: { n: b.n, x: b.lx, y: b.ly, s: b.ls },
        yaw: calm ? b.y1 : b.y0,
        roll: 0,
        ph: 0,
        look: 0,
        nod: 0,
        lt: -0.2,
        nt: 0,
        next: 0.6 + i * 0.7,
        s0: i * 7.3,
        pit: 0.16,
      }),
    );
    const rnd = (b) => {
      b.s0 = (b.s0 * 16807 + 0.137) % 1000;
      return (b.s0 * 7.77) % 1;
    };
    const spot = (o, lift) => {
      const [k, gx, gy] = GT[o.n];
      return [[o.x * k + gx + TL.l, o.y * k + gy + lift, 0], k * o.s];
    };
    const way = (i, a, b, w, h, hop) => {
      const q = (x, y, z) => [cl(x, w * 0.05, w * 0.95), max(h * 0.13, y), z],
        W = min(w, h * 1.5);
      if (hop) {
        const v = b[0] < a[0] ? -1 : 1,
          g = max(Math.abs(b[0] - a[0]), W * 0.12),
          f = [
            a,
            q(a[0] + v * g * 0.16, a[1] - h * 0.07, 0.12),
            q(mix(a[0], b[0], 0.55), min(a[1], b[1]) - h * (0.05 + 0.1 * min(1, g / W)), 0.45),
            q(b[0] - v * g * 0.17, b[1] - h * 0.012, 0.15),
            b,
          ];
        return f;
      }
      return i == 0
        ? [
            a,
            q(a[0] - W * 0.05, a[1] - h * 0.17, 0.12),
            q(mix(a[0], b[0], 0.32), min(b[1], a[1]) - h * 0.13, 0.5),
            q(b[0] + W * 0.02, b[1] - h * 0.2, 0.75),
            q(b[0] - W * 0.13, b[1] - h * 0.03, 0.38),
            b,
          ]
        : i == 1
          ? [
              a,
              q(a[0] - W * 0.05, a[1] - h * 0.12, 0.05),
              q(mix(a[0], b[0], 0.45), mix(a[1], b[1], 0.72), 0.42),
              q(b[0] + W * 0.1, b[1] + h * 0.035, 0.2),
              b,
            ]
          : [
              a,
              q(a[0] - W * 0.07, a[1] - h * 0.065, 0.1),
              q(mix(a[0], b[0], 0.5), mix(a[1], b[1], 0.3), 0.6),
              q(b[0] + W * 0.09, b[1] + h * 0.07, 0.3),
              b,
            ];
    };
    const cat = (p, u) => {
      const n = p.length - 1,
        k = min(n - 1, (u * n) | 0),
        t = u * n - k,
        a = p[max(0, k - 1)],
        b = p[k],
        c = p[k + 1],
        d = p[min(n, k + 2)];
      return [0, 1, 2].map(
        (j) =>
          0.5 *
          (2 * b[j] +
            (c[j] - a[j]) * t +
            (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t +
            (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t),
      );
    };
    const run = (p, e) => {
      const L = [0],
        n = 40;
      let q = p[0];
      for (let i = 1; i <= n; i++) {
        const r = cat(p, i / n);
        L.push(L[i - 1] + hypot(r[0] - q[0], r[1] - q[1], (r[2] - q[2]) * 160));
        q = r;
      }
      const s = cl(e) * L[n];
      let i = 1;
      while (i < n && L[i] < s) i++;
      return [cat(p, (i - 1 + (s - L[i - 1]) / (L[i] - L[i - 1] || 1)) / n), L[n]];
    };
    const go = (u) => {
      const a = 0.3,
        b = 0.42,
        v = 1 / (1 - a / 2 - b / 2);
      return u < a ? (v * u * u) / 2 / a : u < 1 - b ? v * (u - a / 2) : 1 - (v * (1 - u) * (1 - u)) / 2 / b;
    };
    let done = calm ? -99 : null,
      on = true,
      id = 0,
      last = 0;
    let odd = 0;
    const tick = (now) => {
      if (COV.on) {
        id = on ? requestAnimationFrame(tick) : 0;
        return;
      }
      {
        const y = scrollY / Math.max(1, cov.clientHeight);
        if (!calm && (y > 0.92 || (y > 0.04 && (odd ^= 1)))) {
          id = on ? requestAnimationFrame(tick) : 0;
          return;
        }
      }
      const t = now / 1000,
        dt = cl(t - last, 0, 0.05),
        w = cov.clientWidth,
        h = cov.clientHeight,
        d = min(devicePixelRatio || 1, 2);
      last = t;
      if (done === null && !R.classList.contains('intro')) done = t;
      if (F.width != ((w * d) | 0) || F.height != ((h * d) | 0)) {
        F.width = (w * d) | 0;
        F.height = (h * d) | 0;
        g.viewport(0, 0, F.width, F.height);
      }
      CW = w;
      CH = h;
      N = 0;
      if (map && GT.length) {
        const lift = calm ? 0 : -min(scrollY, h) * 0.06,
          a = sway ? 0.024 * sin(t * 1.02 + 1.2) : 0,
          dy = sway ? 0.006 * sin(t * 1.35) : 0;
        B.forEach((b, i) => {
          const lk = b.ld === undefined ? 0 : cl((LAND[b.ld] - 0.55) / 0.45),
            px = b.px,
            py = b.py + ((b.top || b.py) - b.py) * lk * lk * (3 - 2 * lk) - (b.top ? 0.03 * sin(lk * PI) : 0),
            q = map(px - (a * (py - 0.612)) / 1.42, py + a * (px - 0.683) * 1.42 + dy),
            zc = q[2] * 0.035,
            [end, ze] = spot(b.to, lift),
            [st, zb] = b.from ? spot(b.from, lift) : [[q[0], q[1], 0], zc],
            boat = !b.from;
          if (done !== null && b.t0 === undefined) b.t0 = done + b.wait;
          const T = done === null ? -1 : t - b.t0,
            pre = 0.42,
            p = way(i, st, end, w, h, !boat),
            D = b.D || (b.D = cl(1.7 + (run(p, 1)[1] / w) * 1.15 * min(1, w / 900 + 0.45), boat ? 2.9 : 2.1, 4.6)),
            u = cl((T - pre) / D),
            air = u > 0 && u < 1,
            aft = T - pre - D;
          // small quick head turns, then stillness, as birds do
          if (t > b.next) {
            const r = rnd(b);
            b.next = t + 0.45 + rnd(b) * 2.1;
            b.lt = r < 0.12 ? 0 : (rnd(b) - 0.5) * 2.3;
            b.nt = (rnd(b) - 0.6) * 0.4;
            b.dip = rnd(b) < 0.16 ? t : b.dip;
          }
          const free = air || (T > 0 && aft < 0.5) ? 0 : 1;
          b.look += (b.lt * free - b.look) * (1 - Math.exp(-dt * 17));
          b.nod += (b.nt * free - b.nod) * (1 - Math.exp(-dt * 15));
          const breath = 0.012 * sin(t * 2.6 + i),
            s = {
              yaw: b.yaw,
              pitch: 0.16,
              roll: boat && T < pre ? a * 0.5 : 0,
              sit: 1,
              fold: 1,
              flap: 0,
              hand: 0,
              twist: 0,
              bend: 0,
              flex: 0,
              tail: 0,
              tailp: 0.05,
              gnd: 1,
              reach: 0,
              hgt: 0.3,
              lean: 0,
              look: b.look,
              nod: b.nod,
              hx: 0,
              hy: 0,
              puff: breath,
            };
          const pk = b.dip ? t - b.dip : 9;
          if (free && pk < 0.9) {
            const m = sin(PI * cl(pk / 0.9));
            s.pitch -= 0.42 * m;
            s.nod -= 0.8 * m;
            s.hx += 0.08 * m;
            s.hy -= 0.1 * m;
          }
          s.pitch += 0.025 * sin(t * 0.8 + i * 2) - (T < 0 ? a * 0.8 : 0);
          let x = end[0],
            y = end[1],
            z = ze;
          if (T <= 0) {
            [x, y] = st;
            z = zb;
            b.yaw = calm ? b.y1 : b.y0;
          } else if (T < pre) {
            // look up, crouch, open the wings
            [x, y] = st;
            z = zb;
            const c = T / pre,
              m = sin(PI * cl(c * 1.05) * 0.8);
            if (!boat) {
              b.yaw += atan2(sin(b.y1 - b.yaw), cos(b.y1 - b.yaw)) * (1 - Math.exp(-dt * 9));
              s.yaw = b.yaw;
            }
            s.hgt -= 0.085 * ss(0, 0.55, c) * (1 - ss(0.72, 1, c));
            s.pitch += mix(-0.12 * ss(0, 0.5, c), 0.42, ss(0.55, 1, c));
            s.fold = 1 - ss(0.3, 0.95, c);
            s.flap = 1.05 * ss(0.35, 1, c);
            s.bend = 0.7 * (1 - ss(0.6, 1, c));
            s.nod = 0.18 * m;
            s.sit = 1 - 0.45 * ss(0.4, 1, c);
            b.ph = 0;
            s.tail = 0.4 * c;
            s.roll = 0;
          } else if (air) {
            const e = go(u),
              [c] = run(p, e),
              [c2] = run(p, min(1, e + 0.02)),
              [c1] = run(p, max(0, e - 0.02)),
              vx = c2[0] - c1[0],
              vy = c1[1] - c2[1],
              vz = (c2[2] - c1[2]) * w * 0.1,
              up = 1 - ss(0.06, 0.24, u),
              fl = ss(0.76, 0.97, u),
              gl = [
                ss(0.42, 0.5, u) * (1 - ss(0.68, 0.77, u)),
                ss(0.5, 0.56, u) * (1 - ss(0.7, 0.78, u)),
                ss(0.3, 0.38, u) * (1 - ss(0.6, 0.68, u)),
                ss(0.46, 0.54, u) * (1 - ss(0.62, 0.7, u)),
              ][boat ? i : 3];
            const y0 = atan2(vz, vx),
              ty = y0 + atan2(sin(b.y1 - y0), cos(b.y1 - y0)) * ss(0.68, 0.9, u),
              df = atan2(sin(ty - b.yaw), cos(ty - b.yaw)),
              v = df * (1 - Math.exp(-dt * 7));
            b.yaw += v;
            b.roll += (cl((v / max(dt, 0.001)) * 0.3, -0.85, 0.85) * (1 - fl) - b.roll) * (1 - Math.exp(-dt * 6));
            b.ph += dt * 2 * PI * (3.1 + 1.7 * up + 1.5 * fl);
            const am = (0.62 + 0.42 * up + 0.1 * fl) * (1 - gl * 0.97),
              sn = sin(b.ph),
              cs = cos(b.ph);
            s.yaw = b.yaw;
            s.roll = b.roll;
            s.pitch =
              cl(atan2(vy, hypot(vx, vz)) * 0.55, -0.5, 0.6) * (1 - fl) + 0.32 * up + 0.82 * fl + 0.05 * sn * am;
            s.sit = 0.15 + 0.35 * up + 0.3 * fl;
            s.sit = max(s.sit, 0.55 * (1 - ss(0, 0.1, u)));
            s.fold = 0;
            s.flap = 0.13 + 0.12 * gl + 0.22 * fl + am * cs;
            s.hand = 0.55 * am * sn - 0.12 * gl;
            s.twist = -0.3 * am * sn + 0.12 * fl;
            s.bend = 0.95 * max(0, -sn) * am + 0.12 * gl;
            s.flex = 0.22 * am * sn + 0.05 * gl;
            s.tail = 0.2 + 0.35 * up + 0.75 * fl;
            s.tailp = 0.03 + 0.5 * fl;
            s.reach = max(ss(0.74, 0.92, u), (1 - ss(0.02, 0.12, u)) * 0.7);
            s.gnd = max(1 - ss(0, 0.035, u), ss(0.975, 1, u));
            s.nod = -0.15 * (1 - up) - 0.2 * fl;
            s.look = 0.25 * sin(t * 1.7 + i) * (1 - fl);
            z = mix(zb, ze, ss(0.1, 0.95, e)) * (1 + c[2] * 0.55);
            s.hgt = 0.3 + 0.05 * sn * am;
            x = c[0];
            y = c[1];
            b.pit = s.pitch;
          } else {
            // touch down, balance, shake the wings closed
            const c = cl(aft, 0, 9);
            b.yaw = calm ? b.y1 : b.yaw + atan2(sin(b.y1 - b.yaw), cos(b.y1 - b.yaw)) * (1 - Math.exp(-dt * 6));
            s.yaw = b.yaw;
            const m = Math.exp(-c * 5.5);
            s.pitch += (b.pit - 0.16) * m * cos(c * 7);
            s.hgt -= 0.09 * sin(PI * cl(c / 0.42)) * (1 - ss(0.3, 0.42, c));
            s.fold = ss(0.16, 0.78, c);
            s.flap = 0.75 * (1 - ss(0, 0.7, c)) + 0.12 * sin(c * 24) * (1 - ss(0.1, 0.5, c));
            s.bend = 0.9 * ss(0, 0.4, c);
            s.tail = 0.95 * (1 - ss(0.1, 0.8, c));
            s.tailp = mix(0.53, 0.05, ss(0, 0.5, c));
            s.sit = mix(0.45, 1, ss(0, 0.4, c));
            const j = c - 1.25;
            if (j > 0 && j < 0.6) {
              s.fold = 1 - 0.13 * sin((PI * j) / 0.6) * Math.abs(sin(j * 17));
              s.tail = 0.25 * Math.abs(sin(j * 22));
              s.puff += 0.05 * sin((PI * j) / 0.6);
            }
            s.roll = 0;
          }
          b.free = done !== null && (T < 0 || aft > 0.35);
          const bs = max(48, z * 1.35);
          // المقاس ينكتب لما يتغير بس، حتى ما تنحسب الصفحة كلها كل إطار
          if (b.bs != bs) b.el.style.width = b.el.style.height = (b.bs = bs) + 'px';
          b.el.style.transform = `translate(${(x - bs / 2).toFixed(1)}px,${(y - z * 0.3 - bs / 2).toFixed(1)}px)`;
          X = x;
          Y = y;
          Z = z;
          DZ = 0.3 * (i - 1);
          draw(s);
        });
      }
      g.clearColor(0, 0, 0, 0);
      g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
      g.bufferData(g.ARRAY_BUFFER, buf.subarray(0, N), g.DYNAMIC_DRAW);
      g.drawArrays(g.TRIANGLES, 0, N / 6);
      id = on && (!calm || !map || t < 4) ? requestAnimationFrame(tick) : 0;
    };
    // tap a bird: it takes off and lands on top of another free letter
    const hop = (b) => {
      if (!b.free || !GT.length) return;
      const t = performance.now() / 1000;
      b.free = false;
      if (!b.from && t < b.t0) {
        b.t0 = t;
        return;
      }
      const no = B.map((o) => o.to.n),
        c = TOP.filter((o) => !no.includes(o[0]) && o[0] !== b.old),
        o = c[(Math.random() * c.length) | 0],
        to = { n: o[0], x: o[1], y: o[2], s: o[3] };
      b.old = b.to.n;
      b.from = b.to;
      b.to = to;
      b.D = 0;
      b.dip = 0;
      const dx = spot(to, 0)[0][0] - spot(b.from, 0)[0][0];
      b.y1 = dx < 0 ? PI - 0.4 : 0.4;
      if (calm) {
        b.yaw = b.y1;
        b.t0 = -99;
      } else b.t0 = t;
      if (!id) id = requestAnimationFrame(tick);
    };
    B.forEach((b, i) => {
      const e = (b.el = document.createElement('button'));
      e.type = 'button';
      e.className = 'bb';
      e.innerHTML = `<span data-ar>${['الطائر الأول', 'الطائر الثاني', 'الطائر الثالث'][i]}: اضغط ليطير إلى حرف ثاني</span><span data-en>Bird ${i + 1}: tap to fly to another letter</span>`;
      e.onclick = () => hop(b);
      F.after(e);
    });
    COV.io(new IntersectionObserver((x) => {
      on = x[0].isIntersecting;
      if (on && !id) id = requestAnimationFrame(tick);
    }), cov);
    if (calm)
      addEventListener('resize', () => {
        if (!id) id = requestAnimationFrame(tick);
      });
    id = requestAnimationFrame(tick);
  }
}
