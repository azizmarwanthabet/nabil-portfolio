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
      works = D.works.filter((w) => w.on && w.im && w.im.length).map((w) => ({ id: w.id, n: two(w.n), t: two(w.t), c: w.c, im: w.im, f: [+w.f?.[0] || 50, +w.f?.[1] || 50].map((v) => (v >= 0 && v <= 100 ? v : 50)), nw: !!w.nu && w.until >= day(), each: !!w.each }));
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
    // أزرار التنقل أسماؤها ثابتة في SECTIONS (core.js)
    $('tr').textContent = out.say[0];
    pair(q('#cover .go'), two(t.btn));
    pair(q('#new h3'), out.neu);
    pair(q('#new > p'), two(t.neuS));
    // عنوان المهارات رقم يعد من عدد الأقسام نفسها: js/count.js
    pair(q('#end h2'), two(t.con));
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
      e.dataset.v = p.id || ''; // رسمة الفقرة في about.js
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
        fb: ['فيسبوك', 'Facebook', sv('<path class="fl" d="M13.600 21.500v-8.200h2.900l.5-3.400h-3.400V7.800c0-1 .5-1.900 2-1.900h1.500V3.100s-1.400-.3-2.700-.3c-2.800 0-4.600 1.700-4.600 4.700v2.400H6.700v3.400h3.100v8.200z"/>')],
        x: ['إكس', 'X', sv('<path class="fl" transform="translate(2.400 2.400) scale(.8)" d="M18.901 1.153h3.680l-8.040 9.190L24 22.846h-7.406l-5.800-7.584-6.638 7.584H.474l8.600-9.830L0 1.154h7.594l5.243 6.932ZM17.610 20.644h2.039L6.486 3.240H4.298Z"/>')],
        tt: ['تيك توك', 'TikTok', sv('<path d="M13 3.500v11.700a3.700 3.700 0 1 1-3.700-3.700M13 3.500c.3 3 2.300 5 5.500 5.200"/>')],
        be: ['بيهانس', 'Behance', sv('<path d="M3 6h5.200a3 3 0 0 1 0 6H3zM3 12h5.800a3.100 3.100 0 0 1 0 6.200H3zM14 14.600h7c0-2.200-1.400-3.700-3.500-3.700S14 12.500 14 14.800s1.500 3.700 3.600 3.700c1.400 0 2.500-.6 3-1.700M15 7.500h5"/>')],
        tg: ['تيليجرام', 'Telegram', sv('<path class="fl" transform="translate(11.400 12) scale(1.550) translate(-11 -12.600)" d="M16.906 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>')],
      },
      ds = (v) => String(v || '').replace(/\D/g, ''),
      us = (v) => String(v || '').replace(/[^\w.\-]/g, ''),
      fs = (v) => String(v || '').replace(/[^\w.\-/]/g, ''); // فيسبوك: اسم الحساب أو رابط المشاركة share/...
    for (const a of U.querySelectorAll('a')) old[a.dataset.k] = a.parentNode;
    // الوسيلة اللي ما لها رابط بعد (مثل الإيميل الفاضي) تنتظر لين تتعبى
    const C = D.con.ch.filter((c) => c.on && c.v && (old[c.k] || NEWCH[c.k]));
    for (const k in ME) if (k != 'wa' && k != 'x') ME[k] = '';
    if (ME.x) C.splice(C.findIndex((c) => c.k == 'fb') + 1 || C.length, 0, { k: 'x', s: { ar: 'تابع جديده', en: 'Follow his latest' } });
    U.style.setProperty('--n', C.length);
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
      else if (c.k != 'wa') ME[c.k] = (c.k == 'fb' ? fs : us)(c.v);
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
