// يطبّق محتوى data/site-data.js على الموقع قبل ما تشتغل باقي الملفات.
// لوحة التحكم هي اللي تكتب الملف هذا. لو كان فاضي (null) يظهر المحتوى الأصلي من index.html و js/data.js
const ID = S.map((_, i) => i), // رقم مشهد النموذج المتحرك لكل مهارة، و -1 لمهارة جديدة
  AR = ID.slice(), // رقم الرسمة، و -1 إذا الكرت صورة مرفوعة
  BASE = S.map((s, i) => ({ s: s.slice(), p: PGS[i].slice() })),
  // الصور محفوظة في data/images، والبيانات فيها اسم الملف بس
  PIX = {
    ok: (k) => /^[\w-]+\.(webp|jpg|jpeg|png)$/.test(k),
    get: (k) => (PIX.ok(k) ? 'data/images/' + k : ''),
  };
const SITE = (() => {
  // أي نص من اللوحة يدخل كنص، بدون ما يقدر يصير كود
  const T = (v) => String(v ?? '').replace(/</g, '‹').replace(/>/g, '›').replace(/"/g, '”').replace(/'/g, '’').trim(),
    two = (o, d) => [T(o?.ar) || d?.[0] || '', T(o?.en) || d?.[1] || T(o?.ar)],
    day = () => {
      const d = new Date();
      return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((x) => String(x).padStart(2, '0')).join('-');
    };
  const D = window.ND_DATA || null;
  const out = { raw: D, on: false, msg: ['السلام عليكم نبيل، شفت موقعك وأشتي أتعامل معك.', 'Hi Nabil, I saw your site and would like to work with you.'], say: ['أنا في عمق الأفكار', 'Deep in thoughts'], cnt: ['خمس عشرة مهارة', 'Fifteen skills'], neu: ['جديدنا', 'What’s new'], works: [], demos: true };
  if (!D || !D.sk || !D.sk.length) return out;
  const pair = (e, p) => {
    if (!e) return;
    const a = e.querySelector('[data-ar]'),
      b = e.querySelector('[data-en]');
    if (a) a.textContent = p[0];
    if (b) b.textContent = p[1];
  };
  try {
    // ===== المهارات: الترتيب والأسماء والإخفاء والجديدة =====
    const key = (s) => (/^s\d+$/.test(s.id) && BASE[+s.id.slice(1)] ? +s.id.slice(1) : -1),
      L = D.sk.filter((s) => s.on),
      works = D.works.filter((w) => w.on && w.im && w.im.length).map((w) => ({ id: w.id, n: two(w.n), t: two(w.t), c: w.c, im: w.im, f: [+w.f?.[0] || 50, +w.f?.[1] || 50].map((v) => (v >= 0 && v <= 100 ? v : 50)), nw: !!w.nu && w.until >= day() }));
    S.length = PGS.length = ID.length = AR.length = 0;
    L.forEach((s, n) => {
      const b = key(s),
        o = BASE[b] || { s: ['', '', ['k', 'l', 's'][n % 3]], p: ['c-' + String(s.id).replace(/\W/g, ''), '', '', [], []] },
        art = BASE[s.i] ? s.i : 0,
        W = works.filter((w) => w.c == s.id);
      ID.push(b);
      AR.push(s.img ? -1 : art);
      const nm = two(s.n, b < 0 ? null : o.s),
        ds = two(s.d, [o.p[1], o.p[2]]);
      S.push([nm[0], nm[1], o.s[2], s.img ? `<image data-pic="${T(s.img)}" href="${PIX.get(s.img)}" width="200" height="134" preserveAspectRatio="xMidYMid slice"/>` : BASE[art].s[3]]);
      PGS.push([o.p[0], s.d ? ds[0] : o.p[1], s.d ? ds[1] : o.p[2], o.p[3], o.p[4]]);
      W.sort((a, b) => b.nw - a.nw);
      if (W.length) WORKS[o.p[0]] = W;
      for (const w of W) w.i = n;
      if (W.some((w) => w.nw)) S[n].nw = true;
    });
    out.works = works.filter((w) => w.i >= 0);
    out.demos = !D.works.length;
    // ===== العناوين =====
    const t = D.ti,
      d = document,
      q = (s) => d.querySelector(s);
    out.neu = two(t.neu, out.neu);
    out.cnt = two(t.sk, out.cnt);
    out.say = two(t.say, out.say);
    for (const [h, k] of [['#cover', 'mCover'], ['#deep', 'mAbout'], ['#summary', 'mSum'], ['#skills', 'mSk']]) pair(q(`.dk a[href="${h}"]`), two(t[k]));
    $('tr').textContent = out.say[0];
    pair(q('#cover .go'), two(t.btn));
    pair(q('#new h3'), out.neu);
    pair(q('#new > p'), two(t.neuS));
    pair(q('#skills h2'), out.cnt);
    pair(q('#end h2'), two(t.con));
    pair(q('.ft a'), two(t.back));
    // ===== الملخص =====
    const m = D.sum,
      N = document.querySelectorAll('.nls'),
      box = N[0].parentNode,
      nm = two(m.name),
      jb = two(m.job),
      nl = N[0].querySelectorAll('.nl'),
      Y = Math.max(1, Math.min(60, Math.round(+m.years) || 7));
    pair(N[0].querySelector('.nt strong'), two(m.exp));
    pair(N[0].querySelector('.nt small'), two(m.inn));
    pair(nl[0], nm);
    pair(nl[1], jb);
    N[0].querySelector('.nw').setAttribute('aria-label', Y);
    N[0].querySelector('.nw').classList.toggle('two', Y > 9);
    $('n7').innerHTML = Array.from({ length: Math.min(7, Y) }, (_, i) => `<s>${Y - Math.min(7, Y) + 1 + i}</s>`).join('');
    [...N].slice(1).forEach((e) => e.remove());
    const P = m.ps.filter((p) => T(p.t.ar)).slice(0, 5);
    P.forEach((p, i) => {
      const e = d.createElement('div');
      e.className = 'nls';
      // آخر فقرة تاخذ مكان الختام، والباقي يتبدلون
      e.dataset.l = i == P.length - 1 && P.length > 1 ? 4 : i % 2 ? 3 : 2;
      e.innerHTML = '<p><span data-ar></span><span data-en></span></p>';
      pair(e, two(p.t));
      box.append(e);
    });
    const ft = q('.ft p').children;
    [0, 1].forEach((i) => ft[i].replaceChildren(nm[i], d.createElement('br'), jb[i]));
    // ===== التواصل =====
    const old = {},
      U = $('ect'),
      sv = (x) => `<svg viewBox="0 0 24 24" aria-hidden="true">${x}</svg>`,
      NEWCH = {
        fb: ['فيسبوك', 'Facebook', sv('<path d="M14.500 21v-7.500h2.800l.5-3.300h-3.300V8.300c0-1 .5-1.800 1.900-1.800h1.500V3.600c-.7-.1-1.600-.2-2.400-.2-2.700 0-4.300 1.600-4.300 4.500v2.300H8.300v3.300h2.900V21"/>')],
        tt: ['تيك توك', 'TikTok', sv('<path d="M13 3.500v11.700a3.700 3.700 0 1 1-3.700-3.700M13 3.500c.3 3 2.300 5 5.500 5.200"/>')],
        be: ['بيهانس', 'Behance', sv('<path d="M3 6h5.200a3 3 0 0 1 0 6H3zM3 12h5.800a3.100 3.100 0 0 1 0 6.200H3zM14 14.600h7c0-2.200-1.400-3.700-3.500-3.700S14 12.500 14 14.800s1.500 3.700 3.600 3.700c1.400 0 2.500-.6 3-1.700M15 7.500h5"/>')],
        tg: ['تيليجرام', 'Telegram', sv('<path d="M3.500 11.500 21 4.500l-3 15-5.500-4.200L9.800 18l-.6-5.200L17 7.700"/>')],
      },
      ds = (v) => String(v || '').replace(/\D/g, ''),
      us = (v) => String(v || '').replace(/[^\w.\-]/g, '');
    for (const a of U.querySelectorAll('a')) old[a.dataset.k] = a.parentNode;
    const C = D.con.ch.filter((c) => c.on && (old[c.k] || NEWCH[c.k]));
    for (const k in ME) if (k != 'wa') ME[k] = '';
    U.replaceChildren(
      ...C.map((c) => {
        let li = old[c.k];
        if (!li) {
          const n = NEWCH[c.k];
          li = d.createElement('li');
          li.innerHTML = `<a data-k="${c.k}"><i class="nd">${n[2]}</i><span class="tt"><b><span data-ar>${n[0]}</span><span data-en>${n[1]}</span></b><small><span data-ar></span><span data-en></span></small></span></a>`;
        }
        pair(li.querySelector('small'), two(c.s));
        return li;
      }),
    );
    for (const c of D.con.ch) {
      if (c.k == 'wa' && ds(c.v)) ME.wa = '967' + ds(c.v);
      else if (c.k == 'tel') ME.tel = ds(c.v) && '967' + ds(c.v).replace(/^0/, '');
      else if (c.k == 'mail') ME.mail = /^[^\s@<>"']+@[^\s@<>"']+$/.test(c.v) ? c.v : '';
      else if (c.k != 'wa') ME[c.k] = us(c.v);
    }
    out.msg = two(D.con.msg, out.msg);
    out.on = true;
  } catch (e) {
    console.error('site-data.js', e);
  }
  return out;
})();
// علامة «جديد» على كرت المهارة اللي فيها عمل جديد
const NB = () => `<em class="nwb"><span data-ar>جديد</span><span data-en>New</span></em>`;
