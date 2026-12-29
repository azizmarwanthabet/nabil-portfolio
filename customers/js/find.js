// محرك البحث: قبل الكتابة أيقونات الأقسام كلها، ومع الكتابة أعمال نبيل نفسها، والضغطة تفتح العمل المطلوب بالضبط.
// يفهم الكتابة العامية والغلط البسيط، وبياناته كلها من WORKS و S و PGS
{
  const F = $('fd'),
    btn = $('sb'),
    IC = {
      sea: '<path d="M3 14h18l-3 5H6zM12 14V4l6 7"/>',
      man: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1-4 4-6 8-6s7 2 8 6"/>',
      txt: '<path d="M5 6h14M5 11h14M5 16h8"/>',
      grid: '<path d="M4 4h7v7H4zM13 4h7v4h-7zM13 11h7v9h-7zM4 14h7v6H4z"/>',
      chat: '<path d="M4 20l1.400-4.200A8 8 0 1 1 8.500 19z"/>',
      new: '<circle cx="12" cy="12" r="8.500" stroke-dasharray="11 2.300"/><path d="M10 8.500v7l5.500-3.500z"/>',
      lang: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    },
    // كلمات ثانية يكتبها الناس لنفس القسم
    SYN = {
      0: 'لوجو لوقو شعار علامة logo brand mark',
      1: 'فكرة الشعار معنى concept',
      2: 'هوية براند ألوان كرت ختم brand identity branding',
      3: 'فكرة ابداع ذكاء idea creative',
      4: 'سوشل ميديا انستقرام انستا فيسبوك بوست منشور ستوري اعلان instagram facebook post ads',
      5: 'فيلم سينما ملصق بوستر اعلان film poster cinema',
      6: 'زواج عرس كرت دعوة بطاقة عرسان wedding invite card',
      7: 'تطبيق موقع برنامج شاشة واجهة app website ui ux screen',
      8: 'علبة كرتون كيس منتج ملصق box pack package label',
      9: 'معلومات احصائيات ارقام رسم بياني data chart info',
      10: 'خط خطوط حروف كتابة font fonts letters type',
      11: 'كرتون شخصية رسم وجه cartoon character draw',
      12: 'تصوير كاميرا صور منتج عطر photo camera shoot',
      13: 'ثري دي مجسم بلندر blender three 3d',
      14: 'فيديو مونتاج حركة انيميشن افتر video motion edit animation after effects premiere',
    };
  const norm = (s) =>
      s
        .toLowerCase()
        .replace(/[\u0610-\u061a\u064b-\u065f\u0670\u0640\u200b-\u200f]/g, '')
        .replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 1632)
        .replace(/ک/g, 'ك')
        .replace(/ی/g, 'ي')
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/ة/g, 'ه')
        .replace(/ى/g, 'ي')
        .replace(/ؤ/g, 'و')
        .replace(/ئ/g, 'ي')
        .replace(/[^\p{L}\p{N}\s]/gu, ' ')
        .trim(),
    bare = (w) => w.replace(/^(وال|بال|لل|ال)(?=.{2,})/, ''),
    words = (s) => norm(s).split(/\s+/).filter(Boolean),
    // الكلمة كما هي، وبدون «ال»، وبدون حرف ملصوق قبلها (لمرسيدس = مرسيدس)
    both = (s) => [...new Set(words(s).flatMap((w) => [w, bare(w), w.replace(/^[ولب](?=.{4,})/, '')]))];
  // فرق حرف واحد (ناقص أو زايد أو مبدّل)
  const near = (a, b) => {
    if (Math.abs(a.length - b.length) > 1 || a.length < 3) return false;
    let i = 0,
      j = 0,
      e = 0;
    while (i < a.length && j < b.length) {
      if (a[i] == b[j]) {
        i++;
        j++;
        continue;
      }
      if (++e > 1) return false;
      if (a.length > b.length) i++;
      else if (a.length < b.length) j++;
      else {
        i++;
        j++;
      }
    }
    return e + (a.length - i) + (b.length - j) <= 1;
  };
  const to = (id) => () => {
      const a = document.createElement('a');
      a.href = id;
      a.hidden = true;
      document.body.append(a);
      a.click();
      a.remove();
      if (calm) document.querySelector(id).scrollIntoView();
    },
    // j: رقم العمل داخل قسمه. بدونه ينفتح القسم بس
    skill = (i, j) => () => {
      const li = $('sk').children[i];
      $('skills').scrollIntoView({ behavior: 'instant' });
      $('sk').dispatchEvent(new CustomEvent('front', { detail: i }));
      setTimeout(
        () => {
          li.querySelector('.lk').click();
          if (j >= 0) piece(i, j);
        },
        calm ? 0 : 120,
      );
    },
    // القسم ينفتح بحركته المعتادة (أسرع شوي)، وأول ما يجهز ينفتح العمل المطلوب فوقه بنفس العارض
    piece = (i, j) => {
      const PG = $('pg'),
        PR = $('pr'),
        h = '#/' + PGS[i][0],
        end = performance.now() + 9000;
      PR?.onclick?.();
      const wait = () => {
        // الزائر راح لمكان ثاني أو فتح عمل بنفسه
        if (location.hash != h || !$('cs').hidden || performance.now() > end) return;
        if (PG.hidden || (PR && !PR.hidden) || !PG.querySelector('.wk')) return requestAnimationFrame(wait);
        CASES.open(j, null, true);
      };
      requestAnimationFrame(wait);
    };
  const wa = () => `https://wa.me/${ME.wa}?text=${encodeURIComponent(tr(...SITE.msg))}`;
  const ico = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`,
    art = (i) => `<svg viewBox="0 0 200 134" aria-hidden="true">${S[i][3]}</svg>`;
  // ===== الفهرس =====
  // كل نتيجة: [العنوان، الوصف، الأيقونة، ايش يسوي، حقول البحث]. الحقول: [كلمات، تطابق كامل، بداية الكلمة، جزء منها]
  const field = (t, a, b, c) => [both(t), a, b, c, norm(t).replace(/\s+/g, '')];
  const cats = () => S.map((s, i) => [tr(s[0], s[1]), tr('افتح القسم', 'Open category'), art(i), skill(i), [field(`${s[0]} ${s[1]}`, 12, 10, 5), field(SYN[ID[i]] || '', 9, 7, 0)]]);
  const works = () => {
    const out = [],
      seen = new Set();
    PGS.forEach((g, i) =>
      (WORKS[g[0]] || []).forEach((w, j) => {
        const k = w.id || i + ':' + j;
        if (seen.has(k)) return;
        seen.add(k);
        const n = +(/^pf(\d{3})-/.exec(w.im[0]) || [])[1],
          G = GROUPS.find((x) => n >= x[0] && n <= x[1]);
        const it = [
          tr(...w.n),
          tr(S[i][0], S[i][1]),
          null,
          skill(i, j),
          [
            field(w.n.join(' '), 12, 10, 6),
            field(w.t.join(' '), 9, 7, 4),
            field(`${S[i][0]} ${S[i][1]}`, 8, 6, 4),
            field(`${SYN[ID[i]] || ''} ${G ? G[2] + ' ' + G[3] : ''}`, 5, 4, 0),
            field([g[1], g[2], ...g[3], ...g[4]].join(' '), 3, 2, 0),
          ],
        ];
        it.w = w;
        out.push(it);
      }),
    );
    return out;
  };
  const site = () =>
    [
      ...($('new').hidden ? [] : [[tr(...SITE.neu), tr('ملفات نبيل الحديثة', 'Nabil’s latest files'), ico('new'), to('#new'), 'جديد جديدنا ملفات ملف احدث حديث new files latest']]),
      [tr('مهارتي', 'My work'), tr(...SITE.cnt), ico('grid'), to('#skills'), 'اعمالي اعمال كل المهارات مهارات اقسام خدمات معرض all skills services work portfolio'],
      [tr('كلّم نبيل', 'Talk to Nabil'), tr('واتساب', 'WhatsApp'), ico('chat'), wa(), 'كلم واتساب واتس رقم تواصل اتصال تلفون جوال سعر طلب كم بكم whatsapp talk contact phone number price order'],
      [tr('نبيل', 'Nabil'), tr(...SITE.say), ico('man'), to('#deep'), 'نبيل من هو مصمم nabil who'],
      [tr('من أنا', 'About me'), tr('خبرته وسنواته', 'His experience'), ico('txt'), to('#summary'), 'من انا الملخص ملخص خبرة سنوات سيرة نبذة summary cv experience years about me'],
      [tr('الغلاف', 'Cover'), tr('أول الموقع', 'Back to the start'), ico('sea'), to('#cover'), 'غلاف بداية رئيسية home cover start'],
      [tr('English', 'العربية'), tr('غيّر اللغة', 'Change the language'), ico('lang'), () => $('lang').click(), 'لغة انجليزي عربي english arabic language'],
      ...(SITE.demos ? STORY.list() : []).map((o, n) => [o[0], tr(...SITE.neu), art(o[2]), () => ($('new').scrollIntoView({ behavior: 'instant', block: 'center' }), setTimeout(() => STORY.open(n), 60)), o[0] + ' ' + o[1]]),
    ].map((x) => [x[0], x[1], x[2], x[3], [field(x[4], 9, 7, 0)]]);
  // كل كلمة لازم تنلقى في حقل واحد على الأقل. loose: يقبل غلطة حرف، ونجربه بس لو ما فيه نتيجة
  const score = (it, q, one, loose) => {
    let n = 0;
    for (const w of q) {
      const v = [w, bare(w)];
      let s = 0;
      for (const [K, a, b, c] of it[4]) {
        if (a <= s) continue;
        if (v.some((x) => K.includes(x))) s = a;
        else if (b > s && v.some((x) => K.some((t) => t.startsWith(x)))) s = b;
        else if (c > s && w.length > 1 && v.some((x) => K.some((t) => t.includes(x)))) s = c;
        else if (loose && !s && K.some((t) => near(v[1], t))) s = 1;
      }
      if (!s) {
        n = 0;
        break;
      }
      n += s;
    }
    // «سباركبيري» و«سبارك بيري» نفس الشي
    if (!n && one.length > 3 && it[4].some((f) => f[3] && f[4].includes(one))) n = 4;
    return n && n + (it[4][0][4].startsWith(one) ? 3 : 0);
  };
  const find = (A, q, one, loose) =>
    A.map((it) => [score(it, q, one, loose), it])
      .filter((a) => a[0])
      .sort((a, b) => b[0] - a[0])
      .map((a) => a[1]);
  // صورة مصغرة من نفس ملفات العرض الجاهزة (320)، بلون مشروعها، وما تتحمل إلا لما تقرب من الشاشة
  const thumb = (w) => {
    const o = CASES.look(w),
      P = CASES.pieces(w),
      q = P[(o.s || [0])[0]] || P[0],
      x = Math.round(Math.min(92, 68 * q.ar));
    return `<span class="fd-t" style="${CASES.paint(o.bg)}">${CASES.pc(q, 'span', '', x, true).replace('style="', `style="width:${x}px;`)}</span>`;
  };
  let L = [], // المعروض الآن بالترتيب
    at = -1,
    C = [],
    A = [],
    N = [];
  const opts = () => F.querySelectorAll('[role=option]');
  const mark = (n, see = true) => {
    at = n;
    $('fq').removeAttribute('aria-activedescendant');
    opts().forEach((b, i) => {
      b.classList.toggle('on', i == n);
      b.setAttribute('aria-selected', i == n);
      if (i == n) {
        $('fq').setAttribute('aria-activedescendant', b.id);
        if (see) b.scrollIntoView({ block: 'nearest' });
      }
    });
  };
  const run = (it) => {
    close();
    // بعد ما تخلص ضغطة Enter، لأن أي زر من الكيبورد يوقف التمرير السلس
    if (typeof it[3] != 'string') setTimeout(it[3], 40);
  };
  // العنصر ينصنع مرة وحدة ويبقى، فالصور ما تتحمل من جديد مع كل حرف
  const node = (it, cls) => {
    if (it.e) return it.e;
    const u = typeof it[3] == 'string',
      b = document.createElement(u ? 'a' : 'button');
    if (u) {
      b.href = it[3];
      b.target = '_blank';
      b.rel = 'noopener';
    } else b.type = 'button';
    b.className = cls;
    b.tabIndex = -1;
    b.setAttribute('role', 'option');
    b.innerHTML = `${it.w ? thumb(it.w) : `<span class="ic2">${it[2]}</span>`}<span><b></b>${cls == 'fd-c' ? '' : '<small></small>'}</span>`;
    // النص يدخل كنص عادي، فأي شي يكتبه الزائر ما ينفّذ
    b.querySelector('b').textContent = it[0];
    if (cls != 'fd-c') b.querySelector('small').textContent = it[1];
    b.onclick = () => run(it);
    b.onpointermove = (v) => v.pointerType == 'mouse' && L[at] != it && mark(L.indexOf(it), false);
    return (it.e = b);
  };
  const part = (title, list, cls, box) => {
    if (!list.length) return [];
    const h = document.createElement('h4'),
      d = document.createElement('div');
    h.textContent = title;
    d.className = box;
    d.setAttribute('role', 'presentation');
    d.append(...list.map((it) => node(it, cls)));
    return [h, d];
  };
  let was = null;
  const show = () => {
    const v = $('fq').value,
      q = words(v),
      one = q.join(''),
      box = $('flr'),
      key = q.join(' ');
    F.querySelector('.fd-x').hidden = !v;
    if (key === was) return;
    const first = was === null,
      swap = first || !was != !key;
    was = key;
    let out,
      say = '';
    if (!q.length) {
      L = C;
      out = part(tr('ايش تحب تشوف؟', 'What would you like to see?'), C, 'fd-c', 'fd-g');
    } else {
      let w = find(A, q, one),
        p = [...find(C, q, one), ...find(N, q, one)].slice(0, 3);
      if (!w.length && !p.length) {
        w = find(A, q, one, true);
        p = [...find(C, q, one, true), ...find(N, q, one, true)].slice(0, 3);
      }
      // نفس القسم له شكل ثاني هنا (صف بدل أيقونة)
      p = p.map((it) => (C.includes(it) ? (it.row ||= it.slice()) : it));
      say = w.length ? `${tr('أعمال نبيل', 'Work by Nabil')} (${w.length})` : '';
      out = [...part(say, w, 'fd-w', 'fd-l'), ...part(tr('أقسام وصفحات', 'Categories and pages'), p, 'fd-r', 'fd-p')];
      L = [...w, ...p];
      if (!L.length) {
        const no = document.createElement('div');
        no.className = 'fno';
        no.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500 21 21M8.300 8.300l4.400 4.400M12.700 8.300l-4.400 4.400"/></svg><p><b></b><span>${tr('جرّب كلمة أقصر، أو امسح البحث وتصفّح الأقسام.', 'Try a shorter word, or clear the search to browse the categories.')}</span></p>`;
        no.querySelector('b').textContent = say = tr(`ما لقينا أعمال باسم «${v.trim()}»`, `No work found for “${v.trim()}”`);
        L = [[tr('اسأل نبيل عنه', 'Ask Nabil about it'), tr('بسويه لك، راسله بس', 'He may be able to make it, message him on WhatsApp'), ico('chat'), to('#end')]];
        const d = document.createElement('div');
        d.className = 'fd-p';
        d.append(node(L[0], 'fd-r'));
        out = [no, d];
      }
    }
    box.replaceChildren(...out);
    opts().forEach((b, i) => (b.id = 'fo' + i));
    $('fds').textContent = say;
    if (!calm && swap)
      [...opts()].slice(0, 15).forEach((b, i) =>
        b.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], {
          duration: 300,
          delay: i * 18,
          easing: 'cubic-bezier(.2,.8,.2,1)',
          fill: 'backwards',
        }),
      );
    // قبل الكتابة ما فيه شي محدد، فـ Enter ما يفتح قسم بالغلط
    mark(q.length ? 0 : -1, false);
    F.scrollTop = 0;
  };
  // الأسهم تمشي حسب مكان العناصر على الشاشة
  const step = (k) => {
    const B = [...opts()].map((b) => b.getBoundingClientRect());
    if (!B.length) return;
    if (at < 0) return mark(0);
    const a = B[at],
      x = a.left + a.width / 2;
    if (k == 'ArrowLeft' || k == 'ArrowRight') return mark(Math.max(0, Math.min(B.length - 1, at + ((k == 'ArrowLeft') == ar() ? 1 : -1))));
    const down = k == 'ArrowDown',
      R2 = B.map((b, i) => [i, down ? b.top - a.top : a.top - b.top, Math.abs(b.left + b.width / 2 - x)]).filter((b) => b[1] > 4);
    if (!R2.length) return;
    const y = Math.min(...R2.map((b) => b[1]));
    mark(R2.filter((b) => b[1] < y + 4).sort((a, b) => a[2] - b[2])[0][0]);
  };
  const open = () => {
    if (!F.hidden || !$('sv').hidden || !$('pg').hidden || R.classList.contains('intro')) return;
    C = cats();
    A = works();
    N = site();
    was = null;
    F.hidden = false;
    F.setAttribute('aria-label', tr('بحث', 'Search'));
    R.classList.add('fdo');
    F.innerHTML = `<div class="fin"><div class="fh"><input id="fq" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" role="combobox" aria-expanded="true" aria-controls="flr" placeholder="${tr('ايش تدوّر؟', 'Find what?')}" aria-label="${tr('ابحث في أعمال نبيل', 'Search Nabil’s work')}"><button type="button" class="fd-x" hidden>${tr('مسح', 'Clear')}</button><button type="button" class="fd-q" aria-label="${tr('إغلاق', 'Close')}"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M4 4l10 10M14 4L4 14"/></svg></button></div><p id="fds" role="status"></p><div class="fl" id="flr" role="listbox" aria-label="${tr('النتائج', 'Results')}"></div></div>`;
    $('fq').addEventListener('input', show);
    F.querySelector('.fd-q').onclick = () => close(true);
    F.querySelector('.fd-x').onclick = () => {
      $('fq').value = '';
      show();
      $('fq').focus({ preventScroll: true });
    };
    show();
    // على الجوال لوحة المفاتيح ما تطلع إلا لما يلمس الخانة، حتى ما تغطي الأيقونات
    (matchMedia('(pointer: coarse)').matches ? F.querySelector('.fd-q') : $('fq')).focus({ preventScroll: true });
    if (!calm) {
      const r = btn.getBoundingClientRect(),
        c = `${r.left + r.width / 2}px ${r.top + r.height / 2}px`;
      F.animate([{ clipPath: `circle(24px at ${c})` }, { clipPath: `circle(150vmax at ${c})` }], { duration: 480, easing: 'cubic-bezier(.65,0,.15,1)' });
    }
  };
  const close = (back) => {
    F.hidden = true;
    F.innerHTML = '';
    R.classList.remove('fdo');
    if (back) btn.focus({ preventScroll: true });
  };
  F.addEventListener('keydown', (e) => {
    const typing = e.target.id == 'fq' && e.target.value;
    if (e.key == 'Escape') {
      e.stopPropagation();
      close(true);
    } else if (e.key == 'ArrowDown' || e.key == 'ArrowUp' || ((e.key == 'ArrowLeft' || e.key == 'ArrowRight') && !typing)) {
      e.preventDefault();
      if (e.target.id != 'fq') $('fq').focus({ preventScroll: true });
      step(e.key);
    } else if (e.key == 'Enter' && e.target.id == 'fq' && !e.isComposing) {
      e.preventDefault();
      F.querySelector('.fl .on')?.click();
    } else if (e.key == 'Tab') {
      e.preventDefault();
      const f = [...F.querySelectorAll('#fq,.fh button:not([hidden])')];
      f[(f.indexOf(e.target) + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus();
    }
  });
  F.addEventListener('wheel', (e) => e.stopPropagation(), { passive: true });
  btn.onclick = open;
  addEventListener('keydown', (e) => {
    if ((e.key == '/' || (e.key == 'k' && (e.ctrlKey || e.metaKey))) && !/INPUT|TEXTAREA/.test(document.activeElement?.tagName)) {
      if (!F.hidden || !$('sv').hidden || !$('pg').hidden) return;
      e.preventDefault();
      open();
    }
  });
  // على الغلاف زر كامل، وبعده يصغر لأيقونة ويمشي معك في كل صفحة
  const mini = () => btn.classList.toggle('mn', scrollY > innerHeight * 0.35);
  addEventListener('scroll', mini, { passive: true });
  mini();
}
