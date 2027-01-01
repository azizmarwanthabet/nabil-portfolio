// صفحات المهارات الـ15 ومشاهد فتح البطاقات (SC)
// Every skill opens a page of its own; the card itself grows into it
{
  const PG = $('pg'),
    SK = $('sk'),
    SVG = Math,
    ss = (a, b, x) => ((x = Math.min(1, Math.max(0, (x - a) / (b - a)))), x * x * (3 - 2 * x)),
    spg = (t, k = 6, w = 11) => (t <= 0 ? 0 : 1 - Math.exp(-k * t) * Math.cos(w * t));
  const F9 = FONT,
    rr = (x, a, b, c, d, r) => {
      x.beginPath();
      x.roundRect ? x.roundRect(a, b, c, d, r) : x.rect(a, b, c, d);
    },
    bx = (x, c, ...a) => {
      x.fillStyle = c;
      rr(x, ...a);
      x.fill();
    },
    gr = (x, a, b, c, d, ...q) => {
      const g = x.createLinearGradient(a, b, c, d);
      q.forEach((v, i) => g.addColorStop(i / (q.length - 1), v));
      return g;
    },
    ci = (x, a, b, r, c) => {
      x.fillStyle = c;
      x.beginPath();
      x.arc(a, b, r, 0, 7);
      x.fill();
    },
    tx = (x, s, a, b, f, c, w = 800) => {
      x.fillStyle = c;
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.font = `${w} ${f}px ${F9}`;
      x.fillText(s, a, b);
    },
    mk = (x, a, b, h, c) => {
      x.save();
      x.translate(a, b);
      x.scale(h / 47.6, h / 47.6);
      x.translate(-63.2, -86.2);
      x.fillStyle = c;
      x.fill(LAB.MARK, 'evenodd');
      x.restore();
    },
    bgd = (x, ...q) => {
      x.fillStyle = gr(x, -80, -50, 80, 50, ...q);
      x.fillRect(-80, -50, 160, 100);
    },
    shd = (x, c, b, y = 0) => {
      x.shadowColor = c;
      x.shadowBlur = b;
      x.shadowOffsetY = y;
    },
    nos = (x) => {
      x.shadowColor = 'transparent';
      x.shadowBlur = x.shadowOffsetY = 0;
    };
  const DEMO = {
    1: (x, t) => {
      bgd(x, '#15161b', '#22242c');
      const a = ss(0, 1.8, t),
        f = ss(2.3, 3, t);
      x.lineWidth = 0.45;
      for (const [r, s] of [
        [41, 0],
        [32, 0.3],
        [23, 0.6],
        [13, 0.9],
      ]) {
        x.strokeStyle = `rgba(255,190,90,${0.55 * (1 - f * 0.6)})`;
        x.beginPath();
        x.arc(0, 0, r, -1.57, -1.57 + 6.283 * ss(s * 0.8, s * 0.8 + 1.1, t));
        x.stroke();
      }
      x.strokeStyle = `rgba(255,255,255,${0.22 * (1 - f * 0.5)})`;
      for (const q of [-24.6, 24.6]) {
        x.beginPath();
        x.moveTo(q, -50 * a);
        x.lineTo(q, 50 * a);
        x.stroke();
      }
      for (const q of [-34, 34]) {
        x.beginPath();
        x.moveTo(-80 * a, q);
        x.lineTo(80 * a, q);
        x.stroke();
      }
      x.beginPath();
      x.moveTo(-80 * a, -50 * a);
      x.lineTo(80 * a, 50 * a);
      x.moveTo(80 * a, -50 * a);
      x.lineTo(-80 * a, 50 * a);
      x.stroke();
      x.save();
      const k = 68 / 47.6;
      x.scale(k, k);
      x.translate(-63.2, -86.2);
      x.strokeStyle = '#fff';
      x.lineWidth = 0.8;
      x.setLineDash([240 * ss(1, 2.5, t), 900]);
      x.stroke(LAB.MARK);
      x.restore();
      if (f) {
        x.globalAlpha *= f;
        mk(x, 0, 0, 68 * (1 + 0.06 * Math.sin(f * 3.14)), '#ffb43c');
      }
    },
    2: (x, t) => {
      bgd(x, '#d8d9de', '#f4f4f6');
      const e = (s) => spg(t - s, 5, 8);
      const card = (s, a, b, w, h, r, c, fn) => {
        const k = e(s);
        if (k <= 0) return;
        x.save();
        x.translate(a, b + (1 - k) * 70);
        x.rotate(r * k);
        shd(x, 'rgba(20,22,30,.35)', 7, 3);
        bx(x, c, -w / 2, -h / 2, w, h, 1.5);
        nos(x);
        fn();
        x.restore();
      };
      card(0.1, -34, 2, 46, 64, -0.12, '#fff', () => {
        mk(x, -14, -22, 10, '#15161b');
        for (let i = 0; i < 7; i++) bx(x, '#cfd1d8', -17, -10 + i * 5, i == 6 ? 20 : 34, 1.6, 0.8);
      });
      card(0.4, 22, -15, 54, 32, 0.08, '#15161b', () => mk(x, 0, 0, 18, '#ffb43c'));
      card(0.7, 34, 18, 54, 32, -0.06, '#ffb43c', () => {
        mk(x, -15, 0, 17, '#15161b');
        bx(x, '#15161b', 0, -6, 20, 3, 1);
        bx(x, '#15161b99', 0, 0, 15, 2, 1);
        bx(x, '#15161b99', 0, 5, 17, 2, 1);
      });
      ['#15161b', '#ffb43c', '#8f93a0', '#ffffff'].forEach((c, i) => {
        const k = e(1 + i * 0.1);
        if (k > 0) {
          shd(x, 'rgba(20,22,30,.3)', 4, 1);
          ci(x, -6 + i * 13, 42, 5 * Math.max(0, k), c);
          nos(x);
        }
      });
    },
    3: (x, t) => {
      bgd(x, '#0b0c11', '#1b1f2b');
      const on = ss(2.1, 2.4, t) * (t < 2.75 && Math.sin(t * 70) < -0.2 ? 0.3 : 1);
      x.save();
      x.lineCap = x.lineJoin = 'round';
      const a = ss(0, 2, t);
      x.save();
      x.scale(0.62, 0.62);
      x.strokeStyle = '#fff';
      x.lineWidth = 2.4;
      x.globalAlpha *= 1 - on;
      x.setLineDash([330 * a, 900]);
      x.stroke(LAB.GLASS);
      x.restore();
      if (on > 0) LAB.bulb(x, 0, 0, 62, on, 1, 0, 0);
      if (on > 0.5) {
        x.strokeStyle = '#ffd77a';
        x.lineWidth = 2;
        for (let i = 0; i < 11; i++) {
          const q = (i / 11) * 6.283 + t * 0.2,
            r = 43 + 2 * Math.sin(t * 5 + i);
          x.beginPath();
          x.moveTo(Math.cos(q) * r, Math.sin(q) * r - 5);
          x.lineTo(Math.cos(q) * (r + 6), Math.sin(q) * (r + 6) - 5);
          x.stroke();
        }
      }
      if (t < 2.2) {
        const q = a * 6.283 - 1.57,
          X = Math.cos(q) * 27,
          Y = Math.sin(q) * 29 - 3;
        x.translate(X, Y);
        x.rotate(-0.8);
        x.fillStyle = '#ffb43c';
        x.fillRect(5, -3, 26, 6);
        x.fillStyle = '#f3dcb4';
        x.beginPath();
        x.moveTo(5, -3);
        x.lineTo(0, 0);
        x.lineTo(5, 3);
        x.fill();
        x.fillStyle = '#ff6f8b';
        x.fillRect(31, -3, 5, 6);
      }
      x.restore();
    },
    4: (x, t, P) => {
      bgd(x, '#ff7a59', '#c13bd6', '#5b3df0');
      x.save();
      x.translate(0, 2);
      shd(x, 'rgba(0,0,0,.45)', 10, 4);
      bx(x, '#0d0e12', -24, -50, 48, 96, 7);
      nos(x);
      rr(x, -21.5, -47, 43, 90, 5);
      x.clip();
      x.fillStyle = '#fff';
      x.fillRect(-22, -48, 44, 92);
      const im = [P.sun, P.gold, P.sea, P.teal],
        s = t * 0.45,
        b = Math.floor(s),
        y = (b + ss(0.25, 0.8, s - b)) * 58;
      for (let i = 0; i < 4; i++) {
        const q = b + i - 1,
          Y = -46 + q * 58 - y;
        if (Y > 60 || Y < -106) continue;
        ci(x, -17, Y + 4, 2.4, '#ffb43c');
        bx(x, '#c9ccd5', -13, Y + 2.6, 16, 2.6, 1.3);
        x.drawImage(im[((q % 4) + 4) % 4], 110, 0, 400, 400, -21.5, Y + 8.5, 43, 40);
        ci(x, -17.5, Y + 52, 1.8, '#ff3b6b');
        bx(x, '#dfe1e8', -13, Y + 51, 20, 2, 1);
      }
      x.restore();
      for (let i = 0; i < 7; i++) {
        const u = (t * 0.33 + i * 0.143) % 1,
          X = 36 + Math.sin(i * 2.4 + t * 2) * 9 + (i % 3) * 8,
          Y = 42 - u * 88,
          z = (2 + (i % 3)) * (1 - u * 0.3);
        x.globalAlpha = Math.sin(u * 3.14);
        x.fillStyle = '#fff';
        x.beginPath();
        x.moveTo(X, Y + z * 1.3);
        x.bezierCurveTo(X - z * 2.2, Y - z * 0.4, X - z * 0.9, Y - z * 1.8, X, Y - z * 0.5);
        x.bezierCurveTo(X + z * 0.9, Y - z * 1.8, X + z * 2.2, Y - z * 0.4, X, Y + z * 1.3);
        x.fill();
      }
      x.globalAlpha = 1;
    },
    5: (x, t, P) => {
      x.fillStyle = '#08090d';
      x.fillRect(-80, -50, 160, 100);
      x.globalAlpha = 0.55;
      x.drawImage(P.teal, -80, -50, 160, 100);
      x.globalAlpha = 1;
      x.fillStyle = 'rgba(6,7,12,.66)';
      x.fillRect(-80, -50, 160, 100);
      for (const s of [-1, 1]) {
        const a = s * 0.35 + Math.sin(t * 0.8 + s) * 0.18;
        x.save();
        x.translate(s * 62, 52);
        x.rotate(-s * 0.5 + a);
        x.fillStyle = gr(x, 0, 0, 0, -120, 'rgba(255,226,160,.45)', 'rgba(255,226,160,0)');
        x.beginPath();
        x.moveTo(-2, 0);
        x.lineTo(-17, -120);
        x.lineTo(17, -120);
        x.lineTo(2, 0);
        x.fill();
        x.restore();
      }
      const k = spg(t - 0.1, 5, 7);
      x.save();
      x.translate(0, (1 - k) * 60);
      shd(x, 'rgba(0,0,0,.7)', 10, 4);
      bx(x, '#111', -31, -45, 62, 90, 1);
      nos(x);
      rr(x, -31, -45, 62, 90, 1);
      x.clip();
      x.drawImage(P.teal, 150 + 10 * Math.sin(t * 0.4), 0, 270, 392, -31, -45, 62, 90);
      x.fillStyle = gr(x, 0, -45, 0, 45, 'rgba(10,8,40,.10)', 'rgba(10,8,40,.05)', 'rgba(12,6,40,.95)');
      x.fillRect(-31, -45, 62, 90);
      const q = ss(1, 1.8, t);
      x.globalAlpha = q;
      tx(x, tr('العمق', 'THE DEEP'), 0, 24 + (1 - q) * 5, ar() ? 14 : 10, '#fff');
      x.globalAlpha = ss(1.7, 2.3, t);
      tx(x, tr('كل فكرة تبدأ من القاع', 'Every idea starts at the bottom'), 0, 40, ar() ? 4.4 : 3.4, '#ffd99a', 600);
      x.restore();
    },
    6: (x, t) => {
      bgd(x, '#e9dfd0', '#cdbda6');
      const o = ss(0.5, 1.2, t),
        u = ss(1.1, 2.2, t);
      x.save();
      x.translate(0, 16);
      shd(x, 'rgba(70,50,20,.35)', 9, 3);
      bx(x, '#f7f1e6', -44, -26, 88, 52, 2);
      nos(x);
      if (o > 0.5) {
        x.fillStyle = '#efe5d3';
        x.beginPath();
        x.moveTo(-44, -26);
        x.lineTo(0, -26 - 30 * (o * 2 - 1));
        x.lineTo(44, -26);
        x.fill();
      }
      x.save();
      x.beginPath();
      x.rect(-60, -100, 120, 126);
      x.clip();
      const Y = 22 - u * 55;
      shd(x, 'rgba(70,50,20,.25)', 5, 1);
      bx(x, '#fffdf8', -37, Y - 32, 74, 62, 1.5);
      nos(x);
      x.strokeStyle = '#b88a3a';
      x.lineWidth = 0.6;
      x.strokeRect(-34, Y - 29, 68, 56);
      x.beginPath();
      for (let i = 0; i <= 60; i++) {
        const a = (i / 60) * 6.283,
          r = 9.5 + 1.6 * Math.cos(a * 8);
        x[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Y - 15 + Math.sin(a) * r);
      }
      x.stroke();
      for (const s of [-2.3, 2.3]) {
        x.beginPath();
        x.arc(s, Y - 15, 3.9, 0, 7);
        x.stroke();
      }
      tx(x, tr('ليلة العمر', 'The big night'), 0, Y + 3, ar() ? 10 : 8, '#8a6421');
      tx(x, tr('بحضوركم تكتمل فرحتنا', 'Our joy is complete with you'), 0, Y + 13, ar() ? 4.6 : 3.8, '#6b5a3a', 500);
      x.restore();
      x.fillStyle = '#fbf6ec';
      x.beginPath();
      x.moveTo(-44, -26);
      x.lineTo(0, 6);
      x.lineTo(44, -26);
      x.lineTo(44, 26);
      x.lineTo(-44, 26);
      x.fill();
      x.strokeStyle = '#e2d5bd';
      x.lineWidth = 0.6;
      x.beginPath();
      x.moveTo(-44, 26);
      x.lineTo(-6, 2);
      x.moveTo(44, 26);
      x.lineTo(6, 2);
      x.stroke();
      if (o < 0.5) {
        x.fillStyle = '#f0e6d4';
        x.beginPath();
        x.moveTo(-44, -26);
        x.lineTo(0, -26 + 34 * (1 - o * 2));
        x.lineTo(44, -26);
        x.fill();
      }
      ci(x, 0, 8, 5.5, '#b3253f');
      mk(x, 0, 8, 6, '#f6c9d0');
      x.restore();
      for (let i = 0; i < 14; i++) {
        const q = (t * 0.12 + i * 0.073) % 1;
        x.globalAlpha = 0.7 * Math.sin(q * 3.14);
        x.save();
        x.translate(-78 + i * 12 + Math.sin(t + i) * 5, -54 + q * 112);
        x.rotate(t + i);
        x.fillStyle = i % 2 ? '#d9a441' : '#e7a3b0';
        x.fillRect(-1.2, -0.7, 2.4, 1.4);
        x.restore();
      }
      x.globalAlpha = 1;
    },
    7: (x, t, P) => {
      bgd(x, '#dfe3ee', '#b9c1d6');
      const c = ss(1.6, 2.6, t),
        wf = '#c4c8d3';
      shd(x, 'rgba(30,40,70,.35)', 9, 4);
      bx(x, '#fff', -64, -39, 128, 80, 4);
      nos(x);
      bx(x, '#eef0f5', -64, -39, 128, 9, 4);
      ['#ff6b6b', '#ffc04d', '#4fd17c'].forEach((q, i) => ci(x, -59 + i * 4.5, -34.5, 1.4, q));
      const it = (s, f) => {
          const k = ss(s, s + 0.35, t);
          if (k > 0) {
            x.save();
            x.globalAlpha = k;
            x.translate(0, (1 - k) * 5);
            f();
            x.restore();
          }
        },
        col = (a, X, Y, W, H, r) => {
          bx(x, wf, X, Y, W, H, r);
          if (c > 0) {
            const g = x.globalAlpha;
            x.globalAlpha = g * c;
            bx(x, a, X, Y, W, H, r);
            x.globalAlpha = g;
          }
        };
      it(0.1, () => col('#20243a', -60, -26, 24, 62, 2));
      it(0.3, () => {
        col('#6a5cff', -32, -26, 60, 32, 3);
        if (c > 0) {
          x.save();
          x.globalAlpha = c;
          rr(x, -32, -26, 60, 32, 3);
          x.clip();
          x.drawImage(P.sun, 0, 40, 640, 340, -32, -26, 60, 32);
          x.restore();
        }
      });
      it(0.5, () => col('#ffb43c', 32, -26, 28, 32, 3));
      it(0.7, () => {
        for (let i = 0; i < 3; i++) col(['#e9ecf6', '#e9ecf6', '#e9ecf6'][i], -32 + i * 31, 10, 29, 17, 2.5);
      });
      it(0.9, () => {
        for (let i = 0; i < 5; i++)
          bx(x, c > 0.5 ? (i == 1 ? '#6a5cff' : '#454b6b') : '#b1b5c2', -56, -20 + i * 8, i == 1 ? 16 : 13, 2.4, 1.2);
      });
      const pr = t > 3.2 && t < 3.45 ? 0.94 : 1,
        on = t > 3.3;
      it(1.1, () => {
        x.save();
        x.translate(44, 34);
        x.scale(pr, pr);
        col(on ? '#1fb574' : '#6a5cff', -16, -3.5, 32, 7.5, 3.7);
        tx(x, on ? tr('تم', 'Done') : tr('ابدأ', 'Start'), 0, 0.6, 4.2, '#fff', 700);
        x.restore();
      });
      const m = ss(2.5, 3.15, t),
        X = -10 + 64 * m,
        Y = 46 - 9 * m;
      x.save();
      x.translate(X, Y);
      x.fillStyle = '#111';
      x.strokeStyle = '#fff';
      x.lineWidth = 0.8;
      x.beginPath();
      x.moveTo(0, 0);
      x.lineTo(0, 10);
      x.lineTo(2.6, 7.6);
      x.lineTo(4.5, 11.5);
      x.lineTo(6.2, 10.6);
      x.lineTo(4.4, 7);
      x.lineTo(7.6, 6.7);
      x.closePath();
      x.fill();
      x.stroke();
      x.restore();
    },
    8: (x, t) => {
      bgd(x, '#f0b23a', '#e0712c');
      x.fillStyle = 'rgba(90,35,0,.28)';
      x.beginPath();
      x.ellipse(0, 37, 36, 6, 0, 0, 7);
      x.fill();
      const a = t * 0.75,
        op = ss(2.6, 3.4, t % 6.5) * (1 - ss(5.4, 6.1, t % 6.5)),
        W = 19,
        H = 24,
        D3 = 19,
        pj = (X, Y, Z) => {
          const c = Math.cos(a),
            s = Math.sin(a),
            x1 = X * c - Z * s,
            z1 = X * s + Z * c,
            q = 1 / (1 + z1 * 0.0042);
          return [x1 * q, (Y - z1 * 0.22) * q + 5, z1];
        };
      for (let i = 0; i < 4; i++) {
        const b = (i * Math.PI) / 2,
          nz = Math.cos(a - b);
        if (nz > -0.001) continue;
        const R = (u, v) => {
          const X = u * W * Math.cos(b) + D3 * Math.sin(b),
            Z = -u * W * Math.sin(b) * -1 * 0 + -u * W * Math.sin(b) + D3 * Math.cos(b);
          return pj(X, v * H, Z);
        };
        const p = [R(-1, -1), R(1, -1), R(1, 1), R(-1, 1)],
          sh = 0.55 + 0.45 * -nz;
        x.fillStyle = `rgb(${(28 * sh + 8) | 0},${(30 * sh + 8) | 0},${(40 * sh + 10) | 0})`;
        x.beginPath();
        p.forEach((q, j) => x[j ? 'lineTo' : 'moveTo'](q[0], q[1]));
        x.fill();
        x.save();
        x.beginPath();
        p.forEach((q, j) => x[j ? 'lineTo' : 'moveTo'](q[0], q[1]));
        x.clip();
        const ux = (p[1][0] - p[0][0]) / 38,
          uy = (p[1][1] - p[0][1]) / 38,
          vx = (p[3][0] - p[0][0]) / 48,
          vy = (p[3][1] - p[0][1]) / 48;
        x.transform(ux, uy, vx, vy, (p[0][0] + p[2][0]) / 2, (p[0][1] + p[2][1]) / 2);
        x.globalAlpha *= sh;
        if (ux < 0) x.scale(-1, 1);
        if (i % 2) {
          tx(x, tr('نبيل', 'NABIL'), 0, -4, ar() ? 13 : 9, '#ffb43c');
          bx(x, '#ffb43c', -12, 6, 24, 1.2, 0.6);
          bx(x, '#ffffff88', -9, 10, 18, 1.4, 0.7);
        } else mk(x, 0, -2, 25, '#ffb43c');
        x.fillStyle = '#ffb43c';
        x.fillRect(-19, 17, 38, 2.4);
        x.restore();
      }
      const T = [
        [-W, -H, -D3],
        [W, -H, -D3],
        [W, -H, D3],
        [-W, -H, D3],
      ].map((q) => pj(q[0], q[1] - op * 15, q[2]));
      x.fillStyle = '#3a3d4a';
      x.beginPath();
      T.forEach((q, j) => x[j ? 'lineTo' : 'moveTo'](q[0], q[1]));
      x.fill();
      if (op > 0.05) {
        x.globalAlpha = op;
        for (let i = 0; i < 7; i++) {
          const u = (t * 0.7 + i / 7) % 1;
          ci(x, Math.sin(i * 2.1) * 14 * (0.4 + u), -19 - u * 24, 1.3, i % 2 ? '#fff' : '#ffe9b0');
        }
        x.globalAlpha = 1;
      }
    },
    9: (x, t) => {
      bgd(x, '#0f2a3d', '#17506a');
      const C = ['#ffb43c', '#ff6f59', '#59d0c8', '#f4f7fb'];
      x.strokeStyle = 'rgba(255,255,255,.10)';
      x.lineWidth = 0.5;
      for (let i = 0; i < 5; i++) {
        x.beginPath();
        x.moveTo(-70, 30 - i * 14);
        x.lineTo(6, 30 - i * 14);
        x.stroke();
      }
      [0.45, 0.72, 0.56, 0.95, 0.8].forEach((v, i) => {
        const k = Math.max(0, spg(t - 0.2 - i * 0.13, 5, 8)),
          H = 58 * v * k;
        bx(x, C[i % 3], -66 + i * 14.5, 30 - H, 9.5, H, 1.8);
      });
      x.strokeStyle = '#fff';
      x.lineWidth = 1.5;
      x.lineJoin = 'round';
      const q = ss(1.2, 2.3, t),
        pt = [0.45, 0.72, 0.56, 0.95, 0.8].map((v, i) => [-61.2 + i * 14.5, 24 - 58 * v]);
      x.save();
      x.beginPath();
      x.rect(-72, -50, 80 * q, 100);
      x.clip();
      x.beginPath();
      pt.forEach((p, i) => x[i ? 'lineTo' : 'moveTo'](p[0], p[1]));
      x.stroke();
      pt.forEach((p) => ci(x, p[0], p[1], 2, '#fff'));
      x.restore();
      let a = -1.57;
      [0.42, 0.3, 0.18, 0.1].forEach((v, i) => {
        const e = 6.283 * v * ss(0.5, 2, t);
        x.strokeStyle = C[i];
        x.lineWidth = 11;
        x.beginPath();
        x.arc(42, -12, 18, a, a + Math.max(0, e - 0.06));
        x.stroke();
        a += e;
      });
      mk(x, 42, -12, 13, '#fff');
      [0, 1, 2].forEach((i) => {
        const k = ss(1.4 + i * 0.2, 1.9 + i * 0.2, t);
        x.globalAlpha = k;
        ci(x, 68, 20 + i * 8, 2.2, C[i]);
        bx(x, '#ffffffcc', 24 + (1 - k) * 8, 18.8 + i * 8, [36, 28, 32][i], 2.4, 1.2);
        x.globalAlpha = 1;
      });
    },
    10: (x, t) => {
      bgd(x, '#f2f2f4', '#dcdde2');
      x.strokeStyle = 'rgba(20,22,30,.16)';
      x.lineWidth = 0.4;
      for (const y of [-24, -6, 14, 27]) {
        x.setLineDash([2, 2]);
        x.beginPath();
        x.moveTo(-80, y);
        x.lineTo(80, y);
        x.stroke();
      }
      x.setLineDash([]);
      const k = 0.5 - 0.5 * Math.cos(t * 1.1);
      if (ar()) {
        const f = 38;
        x.font = `800 ${f}px ${F9}`;
        const T = '\u0640',
          u = (x.measureText('عم' + T.repeat(11) + 'ق').width - x.measureText('عم' + T + 'ق').width) / 10,
          n = Math.round(2 + (k * 34) / u);
        tx(x, 'عم' + T.repeat(n) + 'ق', 0, -2, f, '#15161b');
      } else {
        x.font = `800 34px ${F9}`;
        const L = 'DEEP',
          g = 17 + k * 17;
        [...L].forEach((c, i) => tx(x, c, (i - 1.5) * g * 1.25, 4, 34, '#15161b'));
      }
      x.fillStyle = '#ff8a1f';
      const e = 46 + k * 20;
      for (const s of [-1, 1]) {
        x.beginPath();
        x.moveTo(s * (e + 6), 40);
        x.lineTo(s * e, 37);
        x.lineTo(s * e, 43);
        x.fill();
      }
      x.fillRect(-e, 39.5, e * 2, 1);
    },
    11: (x, t) => {
      bgd(x, '#59c7ea', '#3a86d8');
      for (let i = 0; i < 9; i++) {
        const u = (t * 0.13 + i * 0.111) % 1;
        x.strokeStyle = '#ffffff77';
        x.lineWidth = 0.7;
        x.beginPath();
        x.arc(-74 + i * 18.5 + Math.sin(t + i) * 3, 54 - u * 110, 1.5 + (i % 3), 0, 7);
        x.stroke();
      }
      const y = Math.sin(t * 2.1) * 2.4,
        b = t % 3.1 > 2.95 ? 0.1 : 1,
        wv = Math.sin(t * 7) * 0.5 * ss(0.8, 1.2, t % 5) * (1 - ss(3, 3.4, t % 5));
      x.save();
      x.translate(0, 3 + y);
      x.scale(0.94, 0.94);
      x.lineCap = 'round';
      x.strokeStyle = '#f08a2c';
      x.lineWidth = 7;
      x.beginPath();
      x.moveTo(-22, 8);
      x.quadraticCurveTo(-36, 14, -35, 24);
      x.stroke();
      x.beginPath();
      x.moveTo(22, 6);
      x.quadraticCurveTo(38, 0, 40 + wv * 8, -16);
      x.stroke();
      for (const s of [-1, 1]) {
        x.beginPath();
        x.moveTo(s * 9, 28);
        x.lineTo(s * 10, 40);
        x.stroke();
      }
      x.fillStyle = gr(x, 0, -34, 0, 36, '#ffc04d', '#f58a2a');
      x.beginPath();
      x.moveTo(0, -36);
      x.bezierCurveTo(30, -36, 31, -6, 28, 12);
      x.bezierCurveTo(26, 32, -26, 32, -28, 12);
      x.bezierCurveTo(-31, -6, -30, -36, 0, -36);
      x.fill();
      x.fillStyle = '#ffe3a3';
      x.beginPath();
      x.ellipse(0, 15, 16, 12, 0, 0, 7);
      x.fill();
      const lx = Math.sin(t * 1.3) * 2.2;
      for (const s of [-1, 1]) {
        x.fillStyle = '#fff';
        x.beginPath();
        x.ellipse(s * 10, -9, 7.5, 8.5 * b, 0, 0, 7);
        x.fill();
        if (b > 0.5) {
          ci(x, s * 10 + lx, -8, 3.8, '#1b1d27');
          ci(x, s * 10 + lx + 1.3, -9.8, 1.2, '#fff');
        }
        ci(x, s * 18, 3, 3, '#ff7a5988');
      }
      x.strokeStyle = '#5a2a08';
      x.lineWidth = 1.7;
      x.beginPath();
      x.arc(0, -1, 6, 0.35, 2.8);
      x.stroke();
      x.strokeStyle = '#f58a2a';
      x.lineWidth = 2.4;
      x.beginPath();
      x.moveTo(0, -36);
      x.quadraticCurveTo(2, -44, 8 + Math.sin(t * 3) * 2, -45);
      x.stroke();
      ci(x, 8 + Math.sin(t * 3) * 2, -45, 3, '#fff3c4');
      x.restore();
    },
    12: (x, t) => {
      const l = -1 + 2 * ss(0.3, 3.2, t % 6.5) - 2 * ss(4, 6.3, t % 6.5),
        X = l * 46;
      x.fillStyle = '#14151a';
      x.fillRect(-80, -50, 160, 100);
      let g = x.createRadialGradient(X, -28, 2, X * 0.5, 0, 84);
      g.addColorStop(0, 'rgba(255,236,204,.85)');
      g.addColorStop(0.4, 'rgba(205,160,120,.32)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g;
      x.fillRect(-80, -50, 160, 100);
      bx(x, '#2a2521', -46, 28, 92, 30, 3);
      x.fillStyle = 'rgba(255,230,190,.16)';
      x.fillRect(-46, 28, 92, 1);
      x.save();
      x.translate(0, 28);
      x.fillStyle = 'rgba(0,0,0,.5)';
      x.beginPath();
      x.ellipse(-l * 14, 2, 24, 3.5, 0, 0, 7);
      x.fill();
      x.restore();
      x.save();
      const q = 0.5 + 0.5 * l;
      x.fillStyle = gr(
        x,
        -17,
        0,
        17,
        0,
        `rgba(255,${(210 - 40 * q) | 0},${(150 - 40 * q) | 0},.92)`,
        'rgba(214,128,60,.92)',
        `rgba(${(150 + 90 * q) | 0},${(80 + 110 * q) | 0},${(40 + 90 * q) | 0},.95)`,
      );
      rr(x, -17, -12, 34, 40, 6);
      x.fill();
      x.strokeStyle = 'rgba(255,255,255,.55)';
      x.lineWidth = 0.8;
      x.stroke();
      x.fillStyle = 'rgba(120,55,15,.35)';
      rr(x, -14, 2, 28, 23, 4);
      x.fill();
      bx(x, '#e9e4da', -6, -19, 12, 7, 1);
      x.fillStyle = gr(x, -9, 0, 9, 0, '#4a4c55', '#d9dce5', '#3a3c44');
      rr(x, -9, -34, 18, 16, 2);
      x.fill();
      bx(x, '#fffaf0', -10, 4, 20, 15, 1);
      mk(x, 0, 11.5, 10, '#15161b');
      x.fillStyle = `rgba(255,255,255,.75)`;
      rr(x, l * 12 - 1.2, -9, 2.4, 33, 1.2);
      x.fill();
      x.restore();
      x.strokeStyle = '#ffffffaa';
      x.lineWidth = 0.9;
      for (const [a, b] of [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ]) {
        x.beginPath();
        x.moveTo(a * 40, b * 41 - b * 9);
        x.lineTo(a * 40, b * 41);
        x.lineTo(a * 31, b * 41);
        x.stroke();
      }
      const f = Math.max(0, 1 - Math.abs((t % 6.5) - 3.4) * 7);
      if (f > 0) {
        x.fillStyle = `rgba(255,255,255,${f * 0.9})`;
        x.fillRect(-80, -50, 160, 100);
      }
    },
    13: (x, t) => {
      bgd(x, '#12131a', '#2a2350');
      const a = t * 0.8,
        b = 0.5,
        f = ss(1.6, 2.8, t),
        N = 14,
        M = 9,
        R = 30,
        pt = (i, j) => {
          const u = (i / N) * 6.283 + a,
            v = (j / M) * 3.1416,
            X = Math.sin(v) * Math.cos(u),
            Y = -Math.cos(v),
            Z = Math.sin(v) * Math.sin(u),
            k = 1 + 0.13 * Math.sin(3 * u - a * 3 + v * 4);
          const y = Y * Math.cos(b) - Z * Math.sin(b),
            z = Y * Math.sin(b) + Z * Math.cos(b);
          return [X * R * k, y * R * k, z * k];
        };
      const q = [];
      for (let i = 0; i < N; i++)
        for (let j = 0; j < M; j++) {
          const p = [pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1)];
          q.push([p, (p[0][2] + p[2][2]) / 2]);
        }
      q.sort((m, n) => m[1] - n[1]);
      x.lineJoin = 'round';
      for (const [p, z] of q) {
        const cx = (p[0][0] + p[2][0]) / 2 / R,
          cy = (p[0][1] + p[2][1]) / 2 / R,
          l = Math.max(0, -0.45 * cx - 0.62 * cy + 0.62 * z);
        x.beginPath();
        p.forEach((m, j) => x[j ? 'lineTo' : 'moveTo'](m[0], m[1]));
        x.closePath();
        if (f > 0 && z > -0.35) {
          x.globalAlpha = f;
          x.fillStyle = `hsl(${258 + l * 130} 82% ${17 + l * 48}%)`;
          x.fill();
          x.strokeStyle = x.fillStyle;
          x.lineWidth = 0.5;
          x.stroke();
          x.globalAlpha = 1;
        }
        if (f < 1) {
          x.strokeStyle = `rgba(190,200,255,${(1 - f) * (z > 0 ? 0.75 : 0.22)})`;
          x.lineWidth = 0.45;
          x.stroke();
        }
      }
      x.fillStyle = 'rgba(0,0,0,.35)';
      x.beginPath();
      x.ellipse(0, 43, 26, 3.5, 0, 0, 7);
      x.fill();
    },
  };
  const LOOP = {
    0: 6,
    1: 6.5,
    2: 6.5,
    3: 6,
    4: 99999,
    5: 9,
    6: 8,
    7: 7,
    8: 99999,
    9: 6.5,
    10: 99999,
    11: 99999,
    12: 99999,
    13: 99999,
    14: 12,
  };
  const draw = (x, n, t) => {
    const i = ID[n]; // المهارة الجديدة ما لها نموذج متحرك
    if (!(i >= 0)) return;
    const P = LAB.pix(),
      L = LOOP[i],
      u = t % L;
    x.save();
    if ([4, 5, 7, 0, 14].includes(i) && !P && i) {
      x.fillStyle = '#15161b';
      x.fillRect(-80, -50, 160, 100);
      x.restore();
      return;
    }
    if (i == 0) LAB.scene(x, 1, u, P);
    else if (i == 14) LAB.scene(x, u < 6 ? 2 : 3, u % 6, P);
    else DEMO[i](x, u, P);
    x.restore();
    const f = Math.max(1 - u * 5, 1 - (L - u) * 5, 0);
    if (f > 0 && L < 999) {
      x.fillStyle = `rgba(8,9,13,${Math.min(1, f)})`;
      x.fillRect(-80, -50, 160, 100);
    }
  };
  LAB.demo = draw;
  LAB.works = (i) => WORKS[PGS[i][0]] || [];
  let cur = -1,
    t0 = 0,
    id = 0,
    cv = null,
    vis = true,
    pushed = false,
    back = null,
    eye = null;
  const tick = (n) => {
    id = 0;
    if (cur < 0 || !cv) return;
    if (vis) {
      const w = cv.clientWidth,
        h = cv.clientHeight,
        d = Math.min(devicePixelRatio || 1, 2, 1500 / Math.max(1, w)),
        W = Math.round(w * d),
        H = Math.round(h * d);
      if (W && (cv.width != W || cv.height != H)) {
        cv.width = W;
        cv.height = H;
      }
      if (W) {
        const x = cv.getContext('2d'),
          k = Math.max(W / 160, H / 100);
        x.setTransform(k, 0, 0, k, W / 2, H / 2);
        x.globalAlpha = 1;
        x.direction = ar() ? 'rtl' : 'ltr';
        draw(x, cur, calm ? 3.6 : (n - t0) / 1000);
      }
    }
    if (!calm || n - t0 < 600) id = requestAnimationFrame(tick);
  };
  const art = (i) => `<svg class="art" viewBox="0 0 200 134" aria-hidden="true">${S[i][3]}</svg>`,
    nm = (i) => tr(S[i][0], S[i][1]);
  let rest = null,
    wait = []; // حركات الافتتاحية: جاهزة وموقفة لين تنكشف الصفحة
  const hold = (a, fl) => {
    if (fl) a.pause(), wait.push(a);
    return a;
  };
  const fill = (i, fl) => {
    cur = i;
    REEL.stop();
    INFO.stop();
    const [k, a, e, A, E] = PGS[i],
      n = (i + 1) % S.length,
      p = (i + S.length - 1) % S.length,
      w = WORKS[k] || [];
    const sw = w.length && SHOW.on(),
      wd = WORLDS.name(ID[i] < 0 ? '' : k),
      vd = REEL.list(i).length, // قسم فيه فيديوهات: js/reel.js
      full = sw || (vd && !calm);
    PG.className = S[i][2][0] + (full ? ' shw i-' + wd : '');
    PG.dir = ar() ? 'rtl' : 'ltr';
    // مع الفتحة: الافتتاحية بس تنبني عند الضغط، والأعمال تنبني والشاشة مغطاة وساكنة (rest)
    rest = null;
    wait = [];
    // صفحة فاضية = التمرير صفر أصلاً، فما نجبر المتصفح يحسبها
    const old = !fl || PG.childElementCount;
    if (fl) PG.style.setProperty('--H', PG.clientHeight + 'px');
    PG.innerHTML = `<div class="pb"><button type="button" id="px"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9h12M10 3.500 15.500 9 10 14.500"/></svg>${tr('كل المهارات', 'All skills')}</button><span dir="ltr">${i + 1} / ${S.length}</span></div>
 <div class="hr${fl ? ' wait' : ''}">${full ? WORLDS.motif(wd) : `<span class="bn" aria-hidden="true">${i + 1}</span>`}<div class="hx"><h2 id="pt">${nm(i)}</h2><p>${tr(a, e)}</p></div>${art(i)}${full ? `<button type="button" class="cue">${tr('شوف الأعمال', 'See the work')}<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M9 2v13M3.500 10 9 15.500 14.500 10"/></svg></button>` : ''}</div><i class="hold"></i>`;
    const below = () => `${w.length ? `<div class="wk">${INFO.on(i) ? INFO.html(w) : CASES.html(w)}</div>` : ''}
 ${w.length || vd || ID[i] < 0 ? '' : `<figure><canvas id="pv" role="img" aria-label="${tr('نموذج متحرك', 'Animated sample')}: ${nm(i)}"></canvas><figcaption><span>${tr('نموذج توضيحي', 'Illustrative sample')}</span><button type="button" id="rp">${tr('أعد الحركة', 'Play again')}</button></figcaption></figure>`}
 <div class="af">${REEL.html(i)}${A.length ? `<div class="ic"><h3>${tr('ماذا يشمل', 'What it covers')}</h3><ul>${(ar() ? A : E).map((q) => `<li>${q}</li>`).join('')}</ul></div>` : ''}
 ${!w.length && !vd && ID[i] < 0 ? `<div class="wk nwk"><p>${tr('أعمال هذا القسم تنزل قريب.', 'Work for this section is coming soon.')}</p></div>` : ''}
 <div class="nx"><button type="button" class="${S[n][2][0]}" data-i="${n}"><small>${tr('القسم التالي', 'Next')}</small><b>${nm(n)}</b>${art(n)}</button><button type="button" class="pv2" data-i="${p}">${tr('السابق', 'Previous')}: ${nm(p)}</button>${NEXT.html(i, n)}</div></div>`;
    if (old) PG.scrollTop = 0;
    cv = null;
    $('px').onclick = () => shut();
    const more = (gone) => {
      rest = null;
      PG.querySelector('.hold').remove();
      PG.insertAdjacentHTML('beforeend', below());
      cv = $('pv');
      t0 = performance.now() + (calm ? 0 : fl ? 1900 - gone : 300);
      if (cv && !id) id = requestAnimationFrame(tick);
      if (cv)
        cv.onclick = $('rp').onclick = () => {
          t0 = performance.now();
        };
      const act = () => {
        CASES.mount(PG, w, i);
        INFO.mount(PG, w, i);
        REEL.mount(PG, i, w.length);
        NEXT.mount();
        // في عوالم الأعمال هذي كلها تحت المشاهد وما تنشاف وقت الفتح
        if (!calm && !sw) rise('figure,.ic h3,.ic li,.wk h3,.wk .cz-row:nth-of-type(-n + 2)', 2);
      };
      for (const b of PG.querySelectorAll('[data-i]'))
        b.onclick = () => {
          const q = +b.dataset.i;
          try {
            history.replaceState({ pg: q }, '', '#/' + PGS[q][0]);
          } catch (e) {}
          flip(q, b);
        };
      vis = true;
      eye?.disconnect();
      eye = new IntersectionObserver(
        (x) => {
          const e = x[x.length - 1];
          if (e.target === cv) vis = e.isIntersecting;
        },
        { root: PG },
      );
      if (cv) eye.observe(cv);
      return act;
    };
    const rise = (sel, from) =>
      PG.querySelectorAll(sel).forEach((q, j) =>
        hold(
          q.animate(
            [
              { opacity: 0, translate: '0 34px' },
              { opacity: 1, translate: '0 0' },
            ],
            { duration: 1000, delay: (fl ? 130 : 120) + (j + from) * 70, easing: 'cubic-bezier(.3,.6,.2,1)', fill: 'backwards' },
          ),
          fl,
        ),
      );
    if (!calm) {
      PG.querySelectorAll('.hr .art path,.hr .art rect,.hr .art circle,.hr .art ellipse').forEach((q, j) => {
        if (q.closest('.f')) return;
        // طول الخط = 1 دائماً، بدون قياس كل خط
        if (q.hasAttribute('stroke-dasharray')) return;
        q.setAttribute('pathLength', 1);
        hold(
          q.animate([{ strokeDasharray: '0 1.02' }, { strokeDasharray: '1.02 0' }], {
            duration: 900,
            delay: (fl ? 330 : 220) + j * 45,
            easing: 'cubic-bezier(.65,0,.15,1)',
            fill: 'backwards',
          }),
          fl,
        ).onfinish = () => q.removeAttribute('pathLength');
      });
      rise('.hr h2,.hr p', 0);
    }
    if (fl) rest = more;
    else more(0)();
  };
  const clip = (i, b) => {
    const r = b || SK.children[i].getBoundingClientRect(),
      W = innerWidth,
      H = innerHeight;
    return `inset(${Math.max(0, r.top)}px ${Math.max(0, W - r.right)}px ${Math.max(0, H - r.bottom)}px ${Math.max(0, r.left)}px round 26px)`;
  };
  const lock = () => {
      const sb = innerWidth - R.clientWidth;
      R.style.overflow = 'hidden';
      if (sb > 0) document.body.style.paddingRight = sb + 'px';
    },
    free = () => {
      R.style.overflow = '';
      document.body.style.paddingRight = '';
    };
  // الرئيسية تنام وهي مغطاة بالكامل: بدون هذا المتصفح يحسب كل طبقاتها وحركاتها مع كل إطار داخل القسم.
  // الارتفاع يتثبت حتى يبقى مكان التمرير، وترجع كما كانت أول ما يبدأ الإغلاق
  let naps = null,
    napY = 0,
    napT = 0;
  const wake = () => {
      clearTimeout(napT);
      if (!naps) return;
      COV.wake();
      for (const [e, o] of naps) for (const k in o) e.style[k] = o[k];
      naps = null;
      if (scrollY != napY) scrollTo({ top: napY, behavior: 'instant' });
    },
    nap = () => {
      if (naps || cur < 0) return;
      napY = scrollY;
      const L = [...document.body.children]
        .filter((e) => e != PG && e != PR && e.id != 'cs' && e.id != 'hint' && !e.hidden && !/^(SCRIPT|STYLE)$/.test(e.tagName))
        .map((e) => [e, e.offsetHeight, getComputedStyle(e).position]);
      naps = [];
      COV.nap();
      for (const [e, h, p] of L) {
        const t = p == 'fixed' ? { visibility: 'hidden' } : h ? { height: h + 'px', boxSizing: 'border-box', contentVisibility: 'hidden' } : null;
        if (!t) continue;
        naps.push([e, Object.fromEntries(Object.keys(t).map((k) => [k, e.style[k]]))]);
        Object.assign(e.style, t);
      }
    },
    napSoon = (ms) => {
      clearTimeout(napT);
      napT = setTimeout(nap, ms);
    };
  addEventListener('resize', () => {
    if (!naps) return;
    wake();
    napSoon(500);
  });
  // Every card opens in its own way: a carton, an envelope, a curtain, an iris… A piece is [outline, hinge, how it leaves, when]
  const PR = document.createElement('div');
  PR.id = 'pr';
  PR.hidden = true;
  PR.setAttribute('aria-hidden', 'true');
  PG.after(PR);
  let run = 0;
  // Every section opens as its own drawing: the drawing comes alive, opens, and the page is inside it
  const PC = {},
    pd = (d) => PC[d] || (PC[d] = new Path2D(d)),
    SC = (() => {
      const T = (x, a, b, r, sx, sy, f, ox = 0, oy = 0) => {
          x.save();
          x.translate(ox + a, oy + b);
          x.rotate(r);
          x.scale(sx, sy);
          x.translate(-ox, -oy);
          f();
          x.restore();
        },
        L = (x, d, w) => {
          if (w) {
            x.save();
            x.lineWidth *= w;
            x.stroke(pd(d));
            x.restore();
          } else x.stroke(pd(d));
        },
        F = (x, d) => x.fill(pd(d)),
        RR = (x, ...a) => {
          rr(x, ...a);
        },
        al = (x, a, f) => {
          if (a <= 0.003) return;
          x.save();
          x.globalAlpha *= a;
          f();
          x.restore();
        },
        C = (x, a, b, r) => {
          x.beginPath();
          x.arc(a, b, Math.max(0, r), 0, 7);
        },
        dash = (x, k, n, f) => {
          if (k <= 0) return;
          x.save();
          x.setLineDash([n * k, n * 2]);
          f();
          x.restore();
        },
        { sin, cos, PI, max, min, abs } = Math;
      const heart = (x, X, Y, s) => {
        x.beginPath();
        x.moveTo(X, Y + s * 0.95);
        x.bezierCurveTo(X - s * 1.9, Y - s * 0.4, X - s * 0.95, Y - s * 1.55, X, Y - s * 0.5);
        x.bezierCurveTo(X + s * 0.95, Y - s * 1.55, X + s * 1.9, Y - s * 0.4, X, Y + s * 0.95);
      };
      return [
        // logos: the grid is laid, the mark is traced in light, and we go in through it
        (e, t) => ({
          p: (x) => {
            x.save();
            x.translate(70, 30.33);
            x.scale(1.111, 1.111);
            x.translate(-37, -53);
            x.fill(LAB.MARK, 'evenodd');
            x.restore();
          },
          o: e(0.26, 0.46),
          d: (x, I, G) => {
            al(x, 0.45, () => {
              x.lineWidth *= 0.6;
              const s = e(0.02, 0.44);
              C(x, 100, 67, 58 + s * 14);
              x.stroke();
              C(x, 100, 67, 36 + 10 * sin(s * PI * 2));
              x.stroke();
              T(
                x,
                0,
                0,
                (s * PI) / 2,
                1,
                1,
                () => L(x, 'M-20 12h240M-20 122h240M70-40v214M130-40v214M0 134 200 0M0 0 200 134'),
                100,
                67,
              );
            });
            x.save();
            x.translate(70, 30.33);
            x.scale(1.111, 1.111);
            x.translate(-37, -53);
            al(x, 1 - e(0.24, 0.36), () => x.fill(LAB.MARK, 'evenodd'));
            dash(x, e(0.04, 0.36), 240, () => {
              x.strokeStyle = G;
              x.lineWidth *= 1.3;
              x.stroke(LAB.MARK);
            });
            x.restore();
          },
        }),
        // logo concept: the bulb is a shape being edited by its handles
        (e, t) => {
          const k = sin(e(0, 0.24) * PI),
            q = e(0.22, 0.48),
            w = 44 + k * 16 + q * 8,
            h = 42 + q * 6 - k * 6,
            g = (() => {
              const p = new Path2D();
              p.moveTo(100, 58 - h);
              p.bezierCurveTo(100 + w * 0.64, 58 - h, 100 + w, 58 - h * 0.52, 100 + w, 58);
              p.bezierCurveTo(100 + w, 76, 100 + w * 0.73, 84, 126, 96);
              p.lineTo(74, 96);
              p.bezierCurveTo(100 - w * 0.73, 84, 100 - w, 76, 100 - w, 58);
              p.bezierCurveTo(100 - w, 58 - h * 0.52, 100 - w * 0.64, 58 - h, 100, 58 - h);
              return p;
            })();
          return {
            p: (x) => x.fill(g),
            o: e(0.26, 0.46),
            d: (x, I, G) => {
              x.stroke(g);
              L(x, 'M78 108h44M84 120h32');
              al(x, 1 - e(0.4, 0.55), () => {
                dash(x, 1 - 0 * t, 400, () => {
                  x.strokeStyle = t > 0.2 ? G : I;
                  L(x, 'M86 92 78 62l22 12 22-12-8 30');
                });
                for (const [a, b] of [
                  [100, 58 - h],
                  [100 - w, 58],
                  [100 + w, 58],
                ]) {
                  x.fillRect(a - 4, b - 4, 8, 8);
                }
                al(x, 0.55 * k, () => {
                  x.lineWidth *= 0.6;
                  x.beginPath();
                  x.moveTo(100 - w, 58 - 26);
                  x.lineTo(100 - w, 58 + 26);
                  x.moveTo(100 + w, 58 - 26);
                  x.lineTo(100 + w, 58 + 26);
                  x.moveTo(74, 58 - h);
                  x.lineTo(126, 58 - h);
                  x.stroke();
                });
              });
            },
          };
        },
        // identity: the card slides out of the stationery and turns over
        (e, t) => {
          const s = e(0.02, 0.24),
            a = e(0.14, 0.44) * PI,
            c = cos(a),
            X = 125 - s * 18,
            Y = 83 - s * 14,
            w = 82 + s * 14,
            h = 50 + s * 9;
          return {
            p: (x) => {
              RR(x, X - (w / 2) * abs(c), Y - h / 2, w * abs(c), h, 6);
              x.fill();
            },
            o: c < 0 ? e(0.29, 0.4) : 0,
            d: (x, I, G) => {
              const z = e(0.02, 0.34);
              T(
                x,
                -z * 26,
                0,
                -z * 0.12,
                1,
                1,
                () => {
                  RR(x, 38, 10, 68, 96, 4);
                  x.stroke();
                  L(x, 'M50 28h20M50 74h44M50 84h44M50 94h28');
                },
                72,
                58,
              );
              C(x, 146 + z * 22, 30 - z * 6, 18);
              x.stroke();
              C(x, 146 + z * 22, 30 - z * 6, 18 * z * 0.7);
              al(x, 0.5, () => x.fill());
              if (c > 0) {
                RR(x, X - (w / 2) * c, Y - h / 2, w * c, h, 6);
                x.fill();
              } else {
                RR(x, X + (w / 2) * c, Y - h / 2, -w * c, h, 6);
                x.stroke();
              }
            },
          };
        },
        // ideas: the bolt strikes, the head lights up and shines
        (e, t) => {
          const y = -70 * (1 - e(0, 0.16)),
            k = 1 + 0.22 * sin(e(0.14, 0.32) * PI) + 0.18 * e(0.36, 0.5);
          return {
            p: (x) => T(x, 0, y, 0, k, k, () => F(x, 'M94 28 68 66h20l-8 30 32-42H92z'), 90, 62),
            o: e(0.13, 0.18),
            d: (x, I, G) => {
              const j = t > 0.14 && t < 0.3 ? sin(t * 160) * 1.6 : 0;
              T(x, j, 0, 0, 1, 1, () => {
                al(x, 0.22 * e(0.16, 0.3), () => {
                  x.fillStyle = G;
                  F(
                    x,
                    'M62 122V98C40 88 34 70 38 50 43 24 66 10 92 12c30 2 46 24 46 44l12 22h-12v20c0 8-6 10-24 9v15z',
                  );
                });
                L(x, 'M62 122V98C40 88 34 70 38 50 43 24 66 10 92 12c30 2 46 24 46 44l12 22h-12v20c0 8-6 10-24 9v15');
              });
              const r = e(0.16, 0.46);
              if (r > 0) {
                x.strokeStyle = G;
                x.lineCap = 'round';
                for (let i = 0; i < 18; i++) {
                  const a = (i / 18) * 2 * PI + 0.1,
                    p = 64 + r * 46,
                    q = p + (i % 2 ? 14 : 26) * sin(r * PI);
                  x.beginPath();
                  x.moveTo(90 + cos(a) * p, 60 + sin(a) * p);
                  x.lineTo(90 + cos(a) * q, 60 + sin(a) * q);
                  x.stroke();
                }
              }
            },
          };
        },
        // social: a double tap, the heart beats, likes and comments fly out
        (e, t) => {
          const k = 1 + 0.35 * sin(e(0.03, 0.16) * PI) + 0.5 * sin(e(0.16, 0.32) * PI) + 0.7 * e(0.32, 0.5);
          return {
            p: (x) => {
              heart(x, 100, 48, 13 * k);
              x.fill();
            },
            o: e(0.18, 0.34),
            d: (x, I, G) => {
              const s = e(0, 0.2);
              RR(x, 66, 4, 68, 126, 12);
              x.stroke();
              L(x, 'M92 14h16M78 84h44M78 96h28');
              al(x, 0.35 * (1 - e(0.16, 0.4)), () => {
                RR(x, 76, 26, 48, 44, 5);
                x.fill();
              });
              al(x, e(0.16, 0.4), () => {
                RR(x, 76, 26, 48, 44, 5);
                x.stroke();
              });
              for (const q of [0.05, 0.18]) {
                const r = e(q, q + 0.2);
                al(x, sin(r * PI), () => {
                  C(x, 100, 48, 10 + r * 34);
                  x.stroke();
                });
              }
              const b = 1 + 0.25 * sin(e(0.06, 0.24) * PI),
                u = e(0.1, 0.5);
              T(x, u * 14, -u * 8, 0.08 * u, b, b, () => L(x, 'M144 30h38v24h-22l-8 9v-9h-8z'), 163, 46);
              T(x, -u * 14, u * 6, -0.08 * u, b, b, () => L(x, 'M18 76h36v24h-8v9l-9-9H18z'), 36, 92);
              al(x, 1 - e(0.18, 0.3), () => {
                heart(x, 100, 48, 13 * k);
                x.fill();
              });
              x.fillStyle = G;
              for (let i = 0; i < 14; i++) {
                const r = max(0, min(1, (t - 0.16 - i * 0.012) / 0.4));
                if (r <= 0 || r >= 1) continue;
                al(x, sin(r * PI), () => {
                  heart(
                    x,
                    100 + sin(i * 2.4) * (20 + r * 74),
                    46 - r * (70 + (i % 4) * 14) + (i % 3) * 18,
                    3 + (i % 3) * 1.6,
                  );
                  x.fill();
                });
              }
            },
          };
        },
        // film: the poster is a curtain that is drawn aside
        (e, t) => {
          const f = e(0.12, 0.5),
            g = 42 * f * 0.86;
          return {
            p: (x) => {
              x.beginPath();
              x.moveTo(100 - g, 4);
              x.quadraticCurveTo(100 - g * 0.96, 80, 100 - g * 0.72, 130);
              x.lineTo(100 + g * 0.72, 130);
              x.quadraticCurveTo(100 + g * 0.96, 80, 100 + g, 4);
              x.fill();
            },
            o: f > 0 ? 1 : 0,
            d: (x, I, G, Q) => {
              for (const s of [-1, 1]) {
                x.beginPath();
                x.moveTo(100 + s * 42, 4);
                x.lineTo(100 + s * g, 4);
                x.quadraticCurveTo(100 + s * g * 0.96, 80, 100 + s * g * 0.72, 130);
                x.lineTo(100 + s * 42, 130);
                x.closePath();
                x.fill();
                al(x, 0.3 * e(0, 0.14), () => {
                  x.strokeStyle = Q;
                  for (let i = 1; i < 6; i++) {
                    const u = i / 6,
                      X = g + (42 - g) * u,
                      B = g * 0.72 + (42 - g * 0.72) * u;
                    x.beginPath();
                    x.moveTo(100 + s * X, 4);
                    x.quadraticCurveTo(100 + s * X, 80, 100 + s * B, 130);
                    x.stroke();
                  }
                });
              }
              al(x, 1 - e(0.04, 0.16), () => {
                x.fillStyle = x.strokeStyle = Q;
                C(x, 108, 40, 20);
                x.fill();
                F(x, 'M78 82h42l-7 9H86z');
                L(x, 'M58 84h84M76 104h48M86 114h28');
              });
              const r = e(0.0, 0.12);
              x.beginPath();
              x.moveTo(100 - 42 - r * 12, 4 - r * 3);
              x.lineTo(100 + 42 + r * 12, 4 - r * 3);
              x.lineWidth *= 1 + r * 1.5;
              x.stroke();
              for (const s of [-1, 1]) {
                C(x, 100 + s * (42 + r * 12), 4 - r * 3, 3.5 * r);
                x.fill();
              }
            },
          };
        },
        // weddings: the flap lifts and the invitation rises out of the envelope
        (e, t) => {
          const f = 1 - 2 * e(0.04, 0.24),
            u = e(0.18, 0.48),
            Y = 50 - u * 58,
            H = 62;
          return {
            p: (x) => {
              RR(x, 46, Y, 108, H, 3);
              x.fill();
            },
            o: e(0.2, 0.34),
            d: (x, I, G, Q) => {
              const r = e(0, 0.4);
              T(x, -r * 10, -r * 30, 0, 1, 1, () => {
                C(x, 88, 26, 19);
                x.stroke();
              });
              T(x, r * 10, -r * 30, 0, 1, 1, () => {
                C(x, 114, 26, 19);
                x.stroke();
                T(
                  x,
                  0,
                  0,
                  r * PI,
                  1 + 0.5 * sin(r * PI),
                  1 + 0.5 * sin(r * PI),
                  () => F(x, 'm108 1 6-6 6 6-6 6z'),
                  114,
                  1,
                );
              });
              al(x, u, () => {
                RR(x, 46, Y, 108, H, 3);
                x.stroke();
                al(x, 0.8 * (1 - e(0.44, 0.6)), () => {
                  x.lineWidth *= 0.6;
                  RR(x, 51, Y + 5, 98, H - 10, 2);
                  x.stroke();
                  heart(x, 100, Y + 22, 5);
                  x.fill();
                  x.beginPath();
                  for (const [w, y] of [
                    [30, 36],
                    [20, 43],
                  ]) {
                    x.moveTo(100 - w, Y + y);
                    x.lineTo(100 + w, Y + y);
                  }
                  x.stroke();
                });
              });
              x.beginPath();
              x.moveTo(34, 46);
              x.lineTo(100, 46 + 46 * f);
              x.lineTo(166, 46);
              if (f < 0) {
                x.save();
                x.fillStyle = Q;
                x.globalAlpha *= 0;
                x.fill();
                x.restore();
              }
              x.stroke();
              x.save();
              x.fillStyle = Q;
              x.beginPath();
              x.moveTo(34, 46);
              x.lineTo(100, 92);
              x.lineTo(166, 46);
              x.lineTo(166, 121);
              x.quadraticCurveTo(166, 126, 161, 126);
              x.lineTo(39, 126);
              x.quadraticCurveTo(34, 126, 34, 121);
              x.closePath();
              if (u > 0) x.fill();
              x.restore();
              RR(x, 34, 42, 132, 84, 5);
              u > 0 ? 0 : x.stroke();
              if (u > 0) {
                x.beginPath();
                x.moveTo(34, 46);
                x.lineTo(34, 121);
                x.quadraticCurveTo(34, 126, 39, 126);
                x.lineTo(161, 126);
                x.quadraticCurveTo(166, 126, 166, 121);
                x.lineTo(166, 46);
                x.stroke();
                al(x, u, () => L(x, 'M34 46 100 92 166 46M36 124 84 82M164 124 116 82'));
              }
            },
          };
        },
        // interface: the pointer comes, presses, and the button becomes the page
        (e, t) => {
          const m = e(0.02, 0.24),
            pr = 1 - 0.1 * sin(e(0.24, 0.33) * PI) + 0.14 * e(0.33, 0.48),
            w = 60 * pr,
            h = 42 * pr;
          return {
            p: (x) => {
              RR(x, 100 - w / 2, 63 - h / 2, w, h, 6);
              x.fill();
            },
            o: e(0.27, 0.33),
            d: (x, I, G) => {
              RR(x, 14, 8, 172, 118, 10);
              x.stroke();
              L(x, 'M14 30h172M58 30v96');
              for (const a of [26, 36, 46]) {
                C(x, a, 19, 3);
                x.fill();
              }
              const s = e(0, 0.2);
              dash(x, 0.4 + 0.6 * s, 64, () => L(x, 'M70 98h104M70 110h64M26 46h20M26 58h20M26 70h14'));
              RR(x, 140, 42, 34, 42, 6);
              x.stroke();
              al(x, 1 - e(0.27, 0.33), () => {
                RR(x, 100 - w / 2, 63 - h / 2, w, h, 6);
                x.fill();
              });
              for (const q of [0.27, 0.33]) {
                const r = e(q, q + 0.2);
                al(x, sin(r * PI), () => {
                  x.strokeStyle = G;
                  RR(x, 70 - r * 16, 42 - r * 16, 60 + r * 32, 42 + r * 32, 6 + r * 12);
                  x.stroke();
                });
              }
              const X = 30 * (1 - m) + sin(m * PI) * 8,
                Y = 34 * (1 - m),
                z = 1 - 0.18 * sin(e(0.22, 0.33) * PI);
              al(x, 1 - e(0.42, 0.52), () =>
                T(
                  x,
                  X - 14,
                  Y - 6,
                  0,
                  z,
                  z,
                  () => {
                    F(x, 'm120 74 24 10-10 4-4 10z');
                    x.save();
                    x.strokeStyle = I == '#111' ? '#fff' : '#141518';
                    L(x, 'm120 74 24 10-10 4-4 10z');
                    x.restore();
                  },
                  120,
                  74,
                ),
              );
            },
          };
        },
        // packaging: the lid lifts off and light comes out of the box
        (e, t) => {
          const u = e(0.04, 0.4),
            sh = t < 0.1 ? sin(t * 110) * 1.4 * (1 - t * 10) : 0;
          return {
            p: (x) => T(x, sh, 0, 0, 1, 1, () => F(x, 'M100 26 152 48 100 70 48 48z')),
            o: e(0.05, 0.2),
            d: (x, I, G) => {
              al(x, 0.5 * sin(e(0.08, 0.56) * PI), () => {
                const g = x.createLinearGradient(0, 60, 0, -70);
                g.addColorStop(0, G);
                g.addColorStop(1, 'rgba(255,190,80,0)');
                x.fillStyle = g;
                x.beginPath();
                x.moveTo(48, 48);
                x.lineTo(20 - u * 20, -70);
                x.lineTo(180 + u * 20, -70);
                x.lineTo(152, 48);
                x.lineTo(100, 70);
                x.fill();
              });
              T(x, sh, 0, 0, 1, 1, () => {
                L(x, 'M100 26 152 48v56l-52 24-52-24V48z');
                L(x, 'M48 48l52 22 52-22M100 70v58');
                L(x, 'M60 88l22 10M60 98l14 6');
              });
              al(x, 1 - e(0.42, 0.6), () =>
                T(
                  x,
                  u * 34 + sh,
                  -u * 52 - 6 * sin(u * PI),
                  u * 0.7,
                  1,
                  1,
                  () => F(x, 'M100 2 152 24 126 36 74 13z'),
                  112,
                  20,
                ),
              );
              x.fillStyle = G;
              for (let i = 0; i < 12; i++) {
                const r = max(0, min(1, (t - 0.12 - i * 0.014) / 0.4));
                if (r > 0 && r < 1)
                  al(x, sin(r * PI), () => {
                    const X = 100 + sin(i * 2.1) * (14 + r * 46),
                      Y = 46 - r * (60 + (i % 4) * 16);
                    T(x, 0, 0, r * 5 + i, 1, 1, () => x.fillRect(X - 2, Y - 2, 4, 4), X, Y);
                  });
              }
            },
          };
        },
        // infographics: the bars climb, the line follows, the ring runs to the end and opens
        (e, t) => {
          const k = e(0.02, 0.4);
          return {
            p: (x) => {
              C(x, 154, 42, 31 * e(0.32, 0.5));
              x.fill();
            },
            o: 1,
            d: (x, I, G) => {
              L(x, 'M22 122h156');
              [
                [34, 36, 70],
                [58, 56, 40],
                [82, 44, 86],
                [106, 80, 104],
              ].forEach(([X, a, b], i) => {
                const q = e(i * 0.05, 0.22 + i * 0.05),
                  H = a + (b - a) * q + 5 * sin(q * PI);
                x.fillRect(X, 122 - H, 16, H);
              });
              al(x, 0.4, () => {
                x.save();
                x.lineWidth *= 6.5;
                C(x, 154, 42, 26);
                x.stroke();
                x.restore();
              });
              x.save();
              x.lineWidth *= 6.5;
              x.strokeStyle = t > 0.05 ? G : I;
              x.beginPath();
              x.arc(154, 42, 26, -PI / 2, -PI / 2 + PI / 2 + 1.5 * PI * k);
              x.stroke();
              x.restore();
              const p = [
                [34, 60, 46],
                [62, 40, 72],
                [86, 52, 26],
                [110, 18, 8],
              ].map(([X, a, b], i) => [X + (i == 3 ? 4 * k : 0), a + (b - a) * k]);
              x.beginPath();
              p.forEach((q, i) => x[i ? 'lineTo' : 'moveTo'](q[0], q[1]));
              x.stroke();
              p.forEach((q) => {
                C(x, q[0], q[1], 3 * k);
                x.fill();
              });
            },
          };
        },
        // typography: the letter is stretched on its lines, then opens
        (e, t) => {
          const s = e(0.02, 0.3),
            sx = 1 + 0.75 * sin(s * PI) + 0.25 * e(0.3, 0.5),
            sy = 1 - 0.22 * sin(s * PI) + 0.12 * e(0.3, 0.5),
            dr = (x) =>
              T(
                x,
                0,
                0,
                0,
                sx,
                sy,
                () => {
                  x.font = `800 104px ${FONT}`;
                  x.textAlign = 'center';
                  x.textBaseline = 'alphabetic';
                  x.direction = 'rtl';
                  x.fillText('ن', 100, 100);
                },
                100,
                80,
              );
          return {
            p: dr,
            o: e(0.2, 0.4),
            d: (x, I, G) => {
              const w = 76 + 60 * sin(s * PI) + 24 * e(0.3, 0.5);
              al(x, 0.6, () => {
                x.lineWidth *= 0.6;
                for (const y of [34, 74, 106, 126]) {
                  x.beginPath();
                  x.moveTo(100 - w, y);
                  x.lineTo(100 + w, y);
                  x.stroke();
                }
              });
              al(x, 1 - e(0.2, 0.38), () => dr(x));
              al(x, sin(e(0, 0.42) * PI), () => {
                x.strokeStyle = x.fillStyle = G;
                for (const q of [-1, 1]) {
                  const X = 100 + q * (48 * sx + 10);
                  x.beginPath();
                  x.moveTo(X, 70);
                  x.lineTo(X, 112);
                  x.stroke();
                  x.beginPath();
                  x.moveTo(X + q * 12, 91);
                  x.lineTo(X + q * 4, 86);
                  x.lineTo(X + q * 4, 96);
                  x.fill();
                }
              });
            },
          };
        },
        // characters: wakes up, looks around and laughs
        (e, t) => {
          const o = e(0.3, 0.5),
            w = 12 + o * 10,
            H = o * 26,
            by = -3 * sin(e(0.3, 0.5) * PI);
          return {
            p: (x) => {
              x.beginPath();
              x.moveTo(100 - w, 94 - o * 3 + by);
              x.quadraticCurveTo(100, 94 + 6 - o * 4 + by, 100 + w, 94 - o * 3 + by);
              x.bezierCurveTo(100 + w, 94 + H * 1.1 + by, 100 - w, 94 + H * 1.1 + by, 100 - w, 94 - o * 3 + by);
              x.fill();
            },
            o: o > 0 ? 1 : 0,
            d: (x, I, G, Q) => {
              const op = e(0.05, 0.13) * (1 - sin(e(0.24, 0.31) * PI)),
                lk = sin(e(0.12, 0.3) * PI * 2) * 2.4;
              T(
                x,
                0,
                by,
                0.05 * sin(t * 14) * (1 - o),
                1,
                1,
                () => {
                  const j = o * 8;
                  x.beginPath();
                  x.moveTo(64, 60);
                  x.bezierCurveTo(64, 30, 80, 16, 100, 16);
                  x.bezierCurveTo(120, 16, 136, 30, 136, 60);
                  x.bezierCurveTo(136, 92, 122, 112 + j, 100, 112 + j);
                  x.bezierCurveTo(78, 112 + j, 64, 92, 64, 60);
                  x.stroke();
                  T(x, 0, -4 * sin(e(0, 0.12) * PI) - o * 3, 0, 1, 1, () =>
                    F(x, 'M60 54C56 20 78 2 104 6c26-2 42 20 36 48-12-6-16-20-24-26-14 10-40 8-56 26z'),
                  );
                  for (const X of [84, 116]) {
                    if (op < 0.1 || o > 0.6) {
                      x.beginPath();
                      x.moveTo(X - 5, 66);
                      x.quadraticCurveTo(X, 66 - o * 8, X + 5, 66);
                      x.stroke();
                    } else {
                      x.beginPath();
                      x.ellipse(X, 65, 6.5, 6.5 * op, 0, 0, 7);
                      x.stroke();
                      C(x, X + lk, 65, 2.8 * op);
                      x.fill();
                    }
                    al(x, e(0.06, 0.2), () => {
                      x.beginPath();
                      x.moveTo(X - 6, 54 - o * 4);
                      x.quadraticCurveTo(X, 50 - o * 4, X + 6, 54 - o * 4);
                      x.stroke();
                    });
                  }
                  L(x, 'M100 68l-4 14h8');
                },
                100,
                112,
              );
              if (o <= 0) L(x, 'M88 94c8 6 16 6 24 0');
              else {
                const q = new Path2D();
                q.moveTo(100 - w, 94 - o * 3 + by);
                q.quadraticCurveTo(100, 94 + 6 - o * 4 + by, 100 + w, 94 - o * 3 + by);
                q.bezierCurveTo(100 + w, 94 + H * 1.1 + by, 100 - w, 94 + H * 1.1 + by, 100 - w, 94 - o * 3 + by);
                x.stroke(q);
              }
              L(x, 'M82 108l-14 22M118 108l14 22');
            },
          };
        },
        // product photo: the iris closes, the flash fires, the iris opens wide
        (e, t) => {
          const a = t < 0.24 ? 15 * (1 - e(0.04, 0.22)) + 0.4 : 0.4 + 30 * e(0.27, 0.48),
            R = t * 2.6,
            hx = (r) => {
              x0.length = 0;
              for (let i = 0; i < 6; i++) x0.push([100 + r * cos((i * PI) / 3 + R), 76 + r * sin((i * PI) / 3 + R)]);
              return x0;
            },
            x0 = [];
          return {
            p: (x) => {
              x.save();
              C(x, 100, 76, 32.5);
              x.clip();
              x.beginPath();
              hx(a * 1.12).forEach((q, i) => x[i ? 'lineTo' : 'moveTo'](q[0], q[1]));
              x.closePath();
              x.fill();
              x.restore();
            },
            o: t > 0.24 ? 1 : e(0, 0.05) * 0.7,
            fl: sin(e(0.22, 0.34) * PI) * (t < 0.28 ? 1 : 0.8),
            d: (x, I, G) => {
              const k = t > 0.2 && t < 0.3 ? -1.5 : 0;
              T(x, 0, k, 0, 1, 1, () => {
                L(x, 'M30 34h32l10-16h56l10 16h32v88H30z');
                C(x, 100, 76, 33);
                x.stroke();
                const o = 1 + e(0.3, 0.5) * 0.0;
                x.save();
                C(x, 100, 76, 32 * o);
                x.clip();
                const p = hx(a * 1.12).map((q) => [...q]);
                p.forEach((q, i) => {
                  const n = p[(i + 1) % 6],
                    dx = q[0] - n[0],
                    dy = q[1] - n[1],
                    l = Math.hypot(dx, dy) || 1,
                    ux = l < 1 ? cos((i * PI) / 3 + R + 2.1) : (dx / l) * -1,
                    uy = l < 1 ? sin((i * PI) / 3 + R + 2.1) : (dy / l) * -1;
                  x.beginPath();
                  x.moveTo(q[0], q[1]);
                  x.lineTo(n[0] + ux * 60, n[1] + uy * 60);
                  x.stroke();
                });
                x.restore();
                x.save();
                if (t > 0.2 && t < 0.36) x.fillStyle = G;
                F(x, 'M146 44h12v8h-12z');
                x.restore();
              });
              const c = e(0, 0.12) * (1 - e(0.36, 0.5));
              al(x, c, () => {
                x.strokeStyle = G;
                const w = 92 - c * 8,
                  h = 62 - c * 6;
                for (const [a, b] of [
                  [-1, -1],
                  [1, -1],
                  [1, 1],
                  [-1, 1],
                ]) {
                  x.beginPath();
                  x.moveTo(100 + a * w, 70 + b * (h - 12));
                  x.lineTo(100 + a * w, 70 + b * h);
                  x.lineTo(100 + a * (w - 12), 70 + b * h);
                  x.stroke();
                }
              });
            },
          };
        },
        // 3D: the globe turns and opens between two meridians
        (e, t) => {
          const o = e(0.24, 0.5),
            rx = 56 * sin((o * PI) / 2),
            sp = e(0, 0.5) * 2.4;
          return {
            p: (x) => {
              x.beginPath();
              x.ellipse(100, 66, max(0.01, rx), 56, 0, 0, 7);
              x.fill();
            },
            o: o > 0 ? 1 : 0,
            d: (x, I, G) => {
              C(x, 100, 66, 56);
              x.stroke();
              const M = 8;
              for (let i = 0; i < M; i++) {
                const a = (i / M) * PI + sp,
                  w = 56 * cos(a);
                if (abs(w) < rx) continue;
                x.beginPath();
                x.ellipse(100, 66, abs(w), 56, 0, w > 0 ? -PI / 2 : PI / 2, w > 0 ? PI / 2 : PI * 1.5);
                x.stroke();
                al(x, 0.3, () => {
                  x.beginPath();
                  x.ellipse(100, 66, abs(w), 56, 0, w > 0 ? PI / 2 : -PI / 2, w > 0 ? PI * 1.5 : PI / 2);
                  x.stroke();
                });
              }
              const cl = () => {
                if (rx > 1) {
                  x.beginPath();
                  x.rect(-300, -300, 800, 800);
                  x.ellipse(100, 66, rx, 56, 0, 0, 7);
                  x.clip('evenodd');
                }
              };
              x.save();
              cl();
              for (const y of [-28, 0, 28]) {
                const r = Math.sqrt(56 * 56 - y * y);
                x.beginPath();
                x.ellipse(100, 66 + y, r, r * 0.32, 0, 0, 7);
                x.stroke();
              }
              x.restore();
              const z = e(0, 0.4);
              al(x, sin(z * PI), () => {
                x.strokeStyle = G;
                x.beginPath();
                x.ellipse(100, 66, 80, 20, -0.35, z * 6, z * 6 + 4);
                x.stroke();
                const q = z * 6 + 4,
                  X = 80 * cos(q),
                  Y = 20 * sin(q);
                C(x, 100 + X * cos(0.35) + Y * sin(0.35), 66 - X * sin(0.35) + Y * cos(0.35), 4);
                x.fillStyle = G;
                x.fill();
              });
            },
          };
        },
        // video: the playhead runs, cuts the timeline, and the cut opens
        (e, t) => {
          const p = e(0, 0.24),
            X = 102 + (t < 0.24 ? -78 * sin((p * PI) / 2) * (1 - p) * 2.2 : 0),
            g = e(0.27, 0.5) * 46;
          return {
            p: (x) => {
              x.beginPath();
              x.rect(102 - g, 10, 2 * g, 112);
              x.fill();
            },
            o: g > 0 ? 1 : 0,
            d: (x, I, G) => {
              const half = (s) => {
                x.save();
                x.beginPath();
                x.rect(s < 0 ? -300 : 102 + g, -300, s < 0 ? 402 - g : 400, 900);
                x.clip();
                x.translate(s * g, 0);
                RR(x, 8, 10, 184, 112, 8);
                x.stroke();
                L(x, 'M8 34h184');
                al(x, 1, () =>
                  L(
                    x,
                    'M24 34v-8M40 34v-5M56 34v-8M72 34v-5M88 34v-8M104 34v-5M120 34v-8M136 34v-5M152 34v-8M168 34v-5',
                  ),
                );
                RR(x, 18, 44, 58, 18, 4);
                x.fill();
                al(x, 0.45, () => {
                  RR(x, 82, 44, 92, 18, 4);
                  x.fill();
                });
                al(x, 0.6, () => {
                  RR(x, 40, 70, 80, 18, 4);
                  x.fill();
                });
                x.beginPath();
                for (let i = 0; i < 56; i++) {
                  const a = 18 + i * 2.9,
                    h =
                      (3 + 9 * abs(sin(i * 1.7) * cos(i * 0.6))) *
                      (1 + 0.7 * sin(t * 46 + i * 0.9) * (t < 0.5 ? 1 : 0));
                  x.moveTo(a, 104 - h);
                  x.lineTo(a, 104 + h);
                }
                x.save();
                x.lineWidth *= 0.75;
                x.stroke();
                x.restore();
                x.restore();
              };
              half(-1);
              half(1);
              if (g > 0) {
                x.save();
                x.strokeStyle = G;
                for (const s of [-1, 1]) {
                  x.beginPath();
                  x.moveTo(102 + s * g, 10);
                  x.lineTo(102 + s * g, 122);
                  x.stroke();
                }
                x.restore();
              }
              al(x, 1 - e(0.27, 0.4), () => {
                const k = 1 - 0.4 * sin(e(0.2, 0.3) * PI);
                T(x, X - 102, 0, 0, 1, 1, () => {
                  F(x, 'M96 16h12v10l-6 6-6-6z');
                  x.strokeStyle = G;
                  x.lineWidth *= 1.4;
                  L(x, 'M102 30v92');
                });
              });
            },
          };
        },
      ];
    })(),
    FC = {};
  // where the opening is roomiest: that is where the camera flies in
  const room = (i) => {
    i = AR[i];
    const K = i + (ar() ? 'a' : 'e');
    if (FC[K]) return FC[K];
    const w = 300,
      h = 240,
      c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const x = c.getContext('2d', { willReadFrequently: true }),
      t = 0.52;
    x.translate(50, 60);
    x.fillStyle = '#000';
    SC[i]((a, b) => ss(a, b, t), t).p(x);
    const d = x.getImageData(0, 0, w, h).data,
      q = (a, b) => a >= 0 && b >= 0 && a < w && b < h && d[((b | 0) * w + (a | 0)) * 4 + 3] > 120;
    let B = [100, 67, 1];
    for (let y = 0; y < h; y += 3)
      for (let X = 0; X < w; X += 3) {
        if (!q(X, y)) continue;
        let r = B[2];
        const ok = (r) => {
          for (let k = 0; k < 20; k++) if (!q(X + r * Math.cos(k * 0.314), y + r * Math.sin(k * 0.314))) return false;
          return true;
        };
        while (ok(r + 0.7)) B = [X - 50, y - 60, (r += 0.7)];
      }
    return (FC[K] = B);
  };
  // مكان دخول الكاميرا ينحسب مع بداية اللمسة، قبل الضغطة
  for (const [e, f] of [[SK, (t) => [...SK.children].indexOf(t.closest('li'))], [PG, (t) => t.closest('[data-i]')?.dataset.i ?? -1]])
    e.addEventListener('pointerdown', (x) => {
      const i = +f(x.target);
      if (!calm && i >= 0 && AR[i] >= 0) room(i);
    }, { passive: true });
  const play = (cv, i, t, W, H, d, s1) => {
    const x = cv.getContext('2d'),
      k = S[i][2][0],
      I = k == 'k' ? '#f1f1f1' : '#111',
      Q = k == 'k' ? '#1b1c21' : k == 's' ? '#b3b4ba' : '#f1f1f3',
      G = k == 'k' ? '#ffc45c' : '#e08a00',
      e = (a, b) => ss(a, b, t),
      sc = SC[AR[i]](e, t),
      [fx, fy, fr] = room(i),
      z = Math.pow(Math.max(0, (t - 0.46) / 0.54), 1.55),
      Km = (Math.hypot(W, H) * 0.56) / fr,
      K = s1 * Math.exp(z * Math.log(Km / s1)),
      v = ss(0.0, 0.75, z * 1.15) * 1,
      u = (1 - 1 / (K / s1)) / (1 - s1 / Km),
      cx = W / 2,
      cy = H / 2;
    // the focus slides to the middle exactly as the scale grows
    x.setTransform(d, 0, 0, d, 0, 0);
    x.globalCompositeOperation = 'source-over';
    x.globalAlpha = 1;
    let g;
    if (k == 'k') {
      g = x.createRadialGradient(W * 0.7, 0, 0, W * 0.7, 0, Math.hypot(W, H) * 0.8);
      g.addColorStop(0, '#3a3b41');
      g.addColorStop(1, '#17181c');
    } else {
      g = x.createLinearGradient(0, 0, W * 0.36, H);
      g.addColorStop(0, k == 's' ? '#c3c4c9' : '#ffffff');
      g.addColorStop(1, k == 's' ? '#94959b' : '#e4e4e8');
    }
    x.clearRect(0, 0, W, H);
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
    const fX = 100 + (fx - 100) * u,
      fY = 67 + (fy - 67) * u,
      T = () => x.setTransform(K * d, 0, 0, K * d, (cx - fX * K) * d, (cy - fY * K) * d);
    T();
    const o = sc.o;
    if (o > 0) {
      const R = fr * 2.2 + 60 * o,
        h = x.createRadialGradient(fx, fy, 0, fx, fy, R);
      h.addColorStop(0, `rgba(255,186,74,${0.62 * o})`);
      h.addColorStop(0.5, `rgba(255,186,74,${0.18 * o})`);
      h.addColorStop(1, 'rgba(255,186,74,0)');
      x.fillStyle = h;
      x.fillRect(fx - R, fy - R, 2 * R, 2 * R);
      const a = ss(0.02, 0.3, z);
      x.fillStyle = '#000';
      if (a > 0) {
        x.globalCompositeOperation = 'destination-out';
        x.globalAlpha = 1;
        sc.p(x);
        x.globalCompositeOperation = 'source-over';
      }
      const w = 1 - a;
      if (w > 0) {
        const m = x.createRadialGradient(fx, fy, 0, fx, fy, Math.max(30, fr * 2.4));
        m.addColorStop(0, '#fff6df');
        m.addColorStop(0.45, '#ffd382');
        m.addColorStop(1, '#ffab38');
        x.fillStyle = m;
        x.globalAlpha = o * w;
        sc.p(x);
        x.globalAlpha = 1;
      }
    }
    x.lineJoin = 'round';
    x.lineCap = 'round';
    x.strokeStyle = x.fillStyle = I;
    x.lineWidth = 1.7 * Math.min(1, Math.pow(s1 / K, 0.55));
    x.globalAlpha = 1 - ss(0.72, 0.98, z);
    sc.d(x, I, G, Q);
    x.setTransform(d, 0, 0, d, 0, 0);
    x.globalAlpha = 1;
    if (sc.fl > 0) {
      x.fillStyle = `rgba(255,255,255,${sc.fl * 0.92})`;
      x.fillRect(0, 0, W, H);
    }
    const f = ss(0.93, 1, t);
    if (f > 0) {
      x.globalCompositeOperation = 'destination-out';
      x.fillStyle = `rgba(0,0,0,${f})`;
      x.fillRect(0, 0, W, H);
      x.globalCompositeOperation = 'source-over';
    }
  };

  const drop = () => {
    run++;
    PR.hidden = true;
    PR.replaceChildren();
    PG.style.visibility = '';
    PG.querySelector('.hr .art')?.style.removeProperty('visibility');
  };
  const unfold = (i, rc, ac, mv) => {
    REEL.stop();
    INFO.stop();
    const me = ++run,
      gh0 = cur >= 0 && !PG.hidden,
      k = S[i][2][0],
      q = { fill: 'both' },
      A = 620,
      B = gh0 ? 1500 : 1700,
      W = innerWidth,
      // الكروت الظاهرة بس، ومقاساتها قبل أي تغيير في الصفحة
      side = (mv || []).filter((e) => e.style.visibility != 'hidden').map((e) => [e, e.getBoundingClientRect()]),
      moved = [];
    lock();
    // the page being left stays under the card while it grows
    let gh = null;
    if (cur >= 0 && !PG.hidden) {
      const y = PG.scrollTop,
        o = PG.querySelectorAll('canvas');
      // نسخة من الظاهر على الشاشة بس: المشاهد والقوائم البعيدة تبقى مساحة فاضية بنفس الطول
      const far = [...PG.querySelectorAll('.sh-s,.sh-bg,.sh-ix ul,.ic ul,.cz-row,.hr > *')].filter((e) => {
        if (!e.offsetParent && e.style.display == 'none') return true;
        const r = e.getBoundingClientRect();
        return r.bottom < -40 || r.top > innerHeight + 40;
      });
      const tall = far.map((e) => e.offsetHeight);
      far.forEach((e, j) => (e.dataset.far = tall[j]));
      gh = PG.cloneNode(true);
      far.forEach((e) => delete e.dataset.far);
      gh.querySelectorAll('[data-far]').forEach((e) => {
        if (e.matches('.sh-s,.sh-bg')) return e.remove();
        e.style.height = e.dataset.far + 'px';
        e.style.boxSizing = 'border-box';
        if (!e.closest('.hr')) e.replaceChildren();
      });
      gh.removeAttribute('id');
      gh.className = 'ugh ' + PG.className;
      gh.querySelectorAll('canvas').forEach((c, j) => {
        c.width = o[j].width;
        c.height = o[j].height;
        try {
          c.getContext('2d').drawImage(o[j], 0, 0);
        } catch (e) {}
      });
      gh.querySelectorAll('[id]').forEach((e) => e.removeAttribute('id'));
      gh.dataset.y = y;
    }
    PR.className = k;
    PR.innerHTML = `<div class="uwr"><i class="upl"></i></div><div class="ufl">${art(i)}</div>`;
    const cv = PR.children[0],
      pl = cv.children[0],
      fl = PR.children[1];
    PR.hidden = false;
    // حركات الصفحة الرئيسية توقف من أول لحظة، مو بعد ما يغطيها الكرت
    COV.on = true;
    if (gh) {
      PR.prepend(gh);
      gh.scrollTop = +gh.dataset.y;
    }
    PG.hidden = false;
    PG.style.visibility = 'hidden';
    fill(i, 1);
    const h = PG.querySelector('.hr .art'),
      hb = h.getBoundingClientRect(),
      H = PR.clientHeight,
      mw = Math.min(W * 0.84, H * 0.72, 600),
      mh = (mw * 134) / 200;
    h.style.visibility = 'hidden';
    fl.style.width = hb.width + 'px';
    const at = (x, y, s, r) => `translate(${x}px,${y}px) scale(${s}) rotate(${r}deg)`,
      s0 = ac.width / hb.width,
      s1 = mw / hb.width;
    fl.animate([{ transform: at(ac.left, ac.top, s0, 0) }, { transform: at((W - mw) / 2, (H - mh) / 2, s1, 0) }], {
      duration: A,
      easing: 'cubic-bezier(.65,0,.15,1)',
      ...q,
    });
    cv.animate(
      [
        {
          clipPath: `inset(${Math.max(0, rc.top)}px ${Math.max(0, W - rc.right)}px ${Math.max(0, H - rc.bottom)}px ${Math.max(0, rc.left)}px round 26px)`,
        },
        { clipPath: 'inset(0px 0px 0px 0px round 0px)' },
      ],
      { duration: A, easing: 'cubic-bezier(.65,0,.15,1)', ...q },
    );
    // the cards around it are pushed aside
    for (const [li, r] of side) {
      if (r.bottom < 0 || r.top > H) continue;
      const x = r.left + r.width / 2 - rc.left - rc.width / 2,
        y = r.top + r.height / 2 - rc.top - rc.height / 2,
        l = Math.hypot(x, y) || 1;
      moved.push(li.animate(
        [
          { transform: 'none' },
          { transform: `translate(${(x / l) * 70}px,${(y / l) * 70}px) scale(.93)` },
          { transform: 'none' },
        ],
        { duration: A * 2, easing: 'cubic-bezier(.65,0,.15,1)' },
      ));
    }
    const c = document.createElement('canvas');
    let d = Math.min(devicePixelRatio || 1, 2, 1700 / Math.max(W, H * 0.9));
    c.width = W * d;
    c.height = H * d;
    c.className = 'usc';
    room(i);
    let T0 = 0,
      hur = 1,
      last = 0,
      tt = 0,
      n0 = 0,
      slow = 0,
      op = false,
      want = false; // ضغط «شوف الأعمال» والفتحة لسا فوقه
    // أي حركة من الزائر تسرّع الفتح
    PR.onclick = PR.onwheel = PR.ontouchmove = (e) => {
      hur = 3.2;
      const b = op && e.type == 'click' && PG.querySelector('.cue')?.getBoundingClientRect();
      if (b && e.clientX >= b.left && e.clientX <= b.right && e.clientY >= b.top && e.clientY <= b.bottom) want = true;
    };
    const shown = () => {
        op = true;
        PG.style.visibility = '';
        h.style.visibility = '';
        // الظهور في إطار، وبداية حركات الافتتاحية في الإطار اللي بعده
        const L = wait;
        wait = [];
        requestAnimationFrame(() => {
          h.parentNode.classList.remove('wait');
          for (const a of L) a.play();
        });
      },
      fr = (n) => {
        if (me != run) return;
        T0 = T0 || n;
        tt += ((last ? Math.min(50, n - last) : 0) * hur) / B;
        // جهاز بطيء: الرسم المتحرك ينزل لدقة أخف وقت الحركة بس. نفس الرسم ونفس الوقت
        if (last && n0 < 9 && n - last > 26) slow++;
        if (last && ++n0 == 9 && slow > 4 && d > 1) {
          d = Math.max(0.8, d * 0.6);
          c.width = W * d;
          c.height = H * d;
        }
        last = n;
        if (tt >= 1) {
          drop();
          if (want) PG.querySelector('.cue')?.click();
          if (!PG.contains(document.activeElement)) $('px').focus({ preventScroll: true });
          return;
        }
        play(c, i, tt, W, H, d, (s1 * hb.width) / 200);
        if (!op && tt > 0.44) shown();
        requestAnimationFrame(fr);
      };
    setTimeout(() => {
      if (me != run) return;
      COV.on = true;
      play(c, i, 0, W, H, d, (s1 * hb.width) / 200);
      PR.replaceChildren(c);
      // الشاشة الآن مغطاة وساكنة: أنسب لحظة لبناء الأعمال، وبعدها تبدأ الرسمة تتحرك
      requestAnimationFrame(() =>
        setTimeout(() => {
          if (me != run) return;
          // الكروت صارت تحت الغطاء
          for (const a of moved) a.cancel();
          // كل خطوة لحالها، حتى ما تنحبس الشاشة ولا اللمس
          const J = [nap, () => (J.act = rest?.(A)), () => J.act?.()],
            step = () => {
              if (me != run) return;
              const f = J.shift();
              if (!f) return requestAnimationFrame(fr);
              f();
              setTimeout(step);
            };
          step();
        }),
      );
    }, A);
  };
  const flip = (q, e) => {
    try {
      history.replaceState({ pg: q }, '', '#/' + PGS[q][0]);
    } catch (x) {}
    if (calm || AR[q] < 0) {
      fill(q);
      $('px').focus({ preventScroll: true });
      return;
    }
    const r = e.getBoundingClientRect(),
      a = e.querySelector('.art')?.getBoundingClientRect();
    unfold(q, r, a || { left: r.left + r.width / 2 - 20, top: r.top, width: 40 });
  };
  const open = (i, push) => {
    const li = SK.children[i];
    if (cur < 0) wake();
    SK.dispatchEvent(new CustomEvent('front', { detail: i }));
    if (cur < 0) back = li.querySelector('.lk');
    if (push) {
      try {
        history.pushState({ pg: i }, '', '#/' + PGS[i][0]);
        pushed = true;
      } catch (e) {
        pushed = false;
      }
    }
    drop();
    if (!calm && cur >= 0 && AR[i] >= 0) {
      // من قسم لقسم بزر الرجوع: نفس الفتحة، من وسط الشاشة
      const w = Math.min(300, innerWidth * 0.5),
        x = (innerWidth - w) / 2,
        y = (innerHeight - w) / 2;
      unfold(i, { left: x, right: x + w, top: y, bottom: y + w, width: w, height: w }, { left: x, top: y + w * 0.16, width: w });
    } else if (calm || cur >= 0 || AR[i] < 0) {
      const r = li.getBoundingClientRect(),
        first = cur < 0;
      setTimeout(() => (COV.on = cur >= 0), 600);
      napSoon(1000);
      PG.hidden = false;
      lock();
      fill(i);
      // كرت بصورة مرفوعة: الصفحة تكبر من مكان الكرت
      if (!calm && first) PG.animate([{ clipPath: clip(i, r) }, { clipPath: 'inset(0px 0px 0px 0px round 0px)' }], { duration: 900, easing: 'cubic-bezier(.65,0,.15,1)' });
      $('px').focus({ preventScroll: true });
    } else {
      const v = li.querySelector('svg:not(.go3)').getBoundingClientRect(),
        w = Math.min(v.width, (v.height * 200) / 134);
      unfold(
        i,
        li.getBoundingClientRect(),
        { left: v.left + (v.width - w) / 2, top: v.top + (v.height - w * 0.67) / 2, width: w },
        [...SK.children].filter((x) => x != li),
      );
    }
  };
  // now: بدون حركة، لما تكون الشاشة مغطاة
  const close = (now) => {
    if (cur < 0) return;
    REEL.stop();
    INFO.stop();
    drop();
    wake();
    COV.on = false;
    const i = cur;
    cur = -1;
    SK.dispatchEvent(new CustomEvent('front', { detail: i }));
    const li = SK.children[i],
      r = li.getBoundingClientRect();
    free();
    if (r.top < 0 || r.bottom > innerHeight)
      scrollTo({ top: scrollY + r.top - (innerHeight - r.height) / 2, behavior: 'instant' });
    const end = () => {
      if (cur < 0) {
        PG.hidden = true;
        PG.innerHTML = '';
        cv = null;
      }
    };
    (li.querySelector('.lk') || back)?.focus({ preventScroll: true });
    if (calm || now) end();
    else {
      const a = PG.animate(
        [
          { clipPath: 'inset(0px 0px 0px 0px round 0px)', opacity: 1 },
          { clipPath: clip(i), opacity: 1, offset: 0.85 },
          { clipPath: clip(i), opacity: 0 },
        ],
        { duration: 860, easing: 'cubic-bezier(.65,0,.15,1)', fill: 'forwards' },
      );
      a.onfinish = () => {
        end();
        a.cancel();
      };
    }
  };
  LAB.leave = () => {
    pushed = false;
    close(true);
  };
  const shut = () => {
    if (pushed) {
      pushed = false;
      try {
        history.back();
        setTimeout(() => {
          if (cur >= 0) close();
        }, 250);
        return;
      } catch (e) {}
    } else
      try {
        history.replaceState(null, '', '#skills');
      } catch (e) {}
    close();
  };
  [...SK.children].forEach((li, i) =>
    li.insertAdjacentHTML(
      'beforeend',
      `<a class="lk" href="#/${PGS[i][0]}"><span data-ar>افتح صفحة ${S[i][0]}</span><span data-en>Open ${S[i][1]}</span></a><svg class="go3" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 13 13 5M6.500 5H13v6.500"/></svg>`,
    ),
  );
  SK.addEventListener('click', (e) => {
    const a = e.target.closest('.lk');
    if (!a || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    e.stopPropagation();
    open([...SK.children].indexOf(a.parentNode), true);
  });
  addEventListener('popstate', () => {
    const i = PGS.findIndex((p) => '#/' + p[0] == location.hash);
    if (i < 0) {
      pushed = false;
      close();
    } else if (i != cur) open(i, false);
  });
  PG.addEventListener('wheel', (e) => e.stopPropagation(), { passive: true });
  PG.addEventListener('keydown', (e) => {
    if (!$('sv').hidden) return;
    if (e.key == 'Escape') {
      e.stopPropagation();
      shut();
    }
    if (e.key == 'Tab') {
      const f = [...PG.querySelectorAll('button')],
        a = document.activeElement;
      if (e.shiftKey && a == f[0]) {
        e.preventDefault();
        f[f.length - 1].focus();
      } else if (!e.shiftKey && a == f[f.length - 1]) {
        e.preventDefault();
        f[0].focus();
      }
    }
  });
  {
    const i = PGS.findIndex((p) => '#/' + p[0] == location.hash);
    if (i >= 0)
      setTimeout(() => {
        SK.children[i].scrollIntoView({ block: 'center', behavior: 'instant' });
        open(i, false);
      }, 60);
  }
}
