// البحث السريع: يوصّل الزائر لأي قسم أو مهارة أو ملف بكلمة وحدة، ويفهم الكتابة العامية والغلط البسيط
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
        .replace(/[\u064b-\u0652\u0640]/g, '')
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/ة/g, 'ه')
        .replace(/ى/g, 'ي')
        .replace(/ؤ/g, 'و')
        .replace(/ئ/g, 'ي')
        .replace(/[^\p{L}\p{N}\s]/gu, ' ')
        .trim(),
    bare = (w) => w.replace(/^(وال|بال|لل|ال)(?=.{2,})/, ''),
    words = (s) => norm(s).split(/\s+/).filter(Boolean).map(bare);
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
    skill = (i) => () => {
      const li = $('sk').children[i];
      $('skills').scrollIntoView({ behavior: 'instant' });
      $('sk').dispatchEvent(new CustomEvent('front', { detail: i }));
      setTimeout(() => li.querySelector('.lk').click(), calm ? 0 : 120);
    };
  const wa = (q) =>
    `https://wa.me/${ME.wa}?text=${encodeURIComponent(q ? tr(`السلام عليكم نبيل، أشتي أسألك عن: ${q}`, `Hi Nabil, I want to ask about: ${q}`) : tr(...SITE.msg))}`;
  const ico = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`,
    art = (i) => `<svg viewBox="0 0 200 134" aria-hidden="true">${S[i][3]}</svg>`;
  // كل شي ينبحث عنه: [العنوان، الوصف، الأيقونة، كلمات البحث، ايش يسوي، وزنه]
  const all = () => [
    ...($('new').hidden ? [] : [[tr(...SITE.neu), tr('ملفات نبيل الحديثة', 'Nabil’s latest files'), ico('new'), 'جديد جديدنا ملفات ملف اعمال شغل احدث حديث معرض نماذج new files work works latest portfolio', to('#new'), 3]]),
    [tr('كل المهارات', 'All skills'), tr(...SITE.cnt), ico('grid'), 'مهارات مهارة اقسام خدمات skills services', to('#skills'), 2],
    [tr('كلّم نبيل', 'Talk to Nabil'), tr('واتساب', 'WhatsApp'), ico('chat'), 'واتساب واتس رقم تواصل اتصال تلفون جوال سعر طلب كم بكم whatsapp contact phone number price order', wa(), 2],
    [tr('نبيل', 'Nabil'), tr(...SITE.say), ico('man'), 'نبيل صورة من هو مصمم about who', to('#deep'), 2],
    [tr('الملخص', 'Summary'), tr('خبرته وسنواته', 'His experience'), ico('txt'), 'ملخص خبرة سنوات سيرة نبذة cv experience years about', to('#summary'), 1],
    [tr('الغلاف', 'Cover'), tr('أول الموقع', 'Back to the start'), ico('sea'), 'غلاف بداية رئيسية بحر قارب طيور home cover start', to('#cover'), 0],
    [tr('English', 'العربية'), tr('غيّر اللغة', 'Change the language'), ico('lang'), 'لغة انجليزي عربي english arabic language', () => $('lang').click(), 0],
    ...S.map((s, i) => [tr(s[0], s[1]), tr(PGS[i][1], PGS[i][2]), art(i), `${s[0]} ${s[1]} ${SYN[ID[i]] || ''}`, skill(i), 1, [...PGS[i][3], ...PGS[i][4]].join(' ')]),
    ...Object.values(WORKS).flat().map((w) => [tr(...w.n), tr(S[w.i][0], S[w.i][1]), `<img src="${PIX.get(w.im[0])}" alt="">`, w.n.concat(w.t).join(' '), skill(w.i), 1.5]),
    ...(SITE.demos ? STORY.list() : []).map((o, n) => [o[0], tr(...SITE.neu), art(o[2]), o[0] + ' ' + o[1], () => ($('new').scrollIntoView({ behavior: 'instant', block: 'center' }), setTimeout(() => STORY.open(n), 60)), 0.5]),
  ];
  const score = (it, q) => {
    const T = words(it[0]),
      K = words(it[3]),
      X = words(it[6] || '');
    let n = 0;
    for (const w of q) {
      const s = T.some((t) => t == w)
        ? 12
        : T.some((t) => t.startsWith(w))
          ? 10
          : K.some((t) => t == w)
            ? 9
            : K.some((t) => t.startsWith(w))
              ? 7
              : w.length > 2 && T.concat(K).some((t) => t.includes(w))
                ? 5
                : T.concat(K).some((t) => near(w, t))
                  ? 4
                  : w.length > 2 && X.some((t) => t.startsWith(w))
                    ? 3
                    : 0;
      if (!s) return 0;
      n += s;
    }
    return n + it[5] * 0.1 + (T.join(' ') == q.join(' ') ? 6 : 0);
  };
  let L = [],
    at = 0,
    items = [];
  const mark = (n) => {
    at = n;
    F.querySelectorAll('.fl > button, .fl > a').forEach((b, i) => {
      b.classList.toggle('on', i == n);
      if (i == n) {
        $('fq').setAttribute('aria-activedescendant', b.id);
        b.scrollIntoView({ block: 'nearest' });
      }
    });
  };
  const run = (it) => {
    if (typeof it[4] == 'string') return close();
    close();
    // بعد ما تخلص ضغطة Enter، لأن أي زر من الكيبورد يوقف التمرير السلس
    setTimeout(it[4], 40);
  };
  const show = () => {
    const v = $('fq').value,
      q = words(v),
      box = F.querySelector('.fl');
    let no = '';
    if (q.length) {
      L = items
        .map((it) => [score(it, q), it])
        .filter((a) => a[0])
        .sort((a, b) => b[0] - a[0])
        .map((a) => a[1])
        .slice(0, 7);
      if (!L.length) {
        no = `<p class="fno" role="status">${tr('ما لقيته هنا، بس نبيل يمكن يسويه لك:', 'Not here, but Nabil may be able to do it:')}</p>`;
        L = [[tr('اسأل نبيل عنه', 'Ask Nabil about it'), v.trim(), ico('chat'), '', wa(v.trim()), 0]];
      }
    } else L = items.slice(0, 5);
    box.innerHTML =
      (q.length ? no : `<h4>${tr('وين تشتي توصل؟', 'Where to?')}</h4>`) +
      L.map((it, i) => {
        const u = typeof it[4] == 'string';
        return `<${u ? `a href="${it[4]}" target="_blank" rel="noopener"` : 'button type="button"'} id="fo${i}" tabindex="-1"><span class="ic2">${it[2]}</span><span><b></b><small></small></span></${u ? 'a' : 'button'}>`;
      }).join('');
    [...box.querySelectorAll('.ic2')].forEach((e, i) => {
      const b = e.parentNode;
      // النص يدخل كنص عادي، فأي شي يكتبه الزائر ما ينفّذ
      b.querySelector('b').textContent = L[i][0];
      b.querySelector('small').textContent = L[i][1];
      b.onclick = () => run(L[i]);
      b.onpointermove = (v) => v.pointerType == 'mouse' && at != i && mark(i);
      if (!calm)
        b.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], {
          duration: 300,
          delay: i * 28,
          easing: 'cubic-bezier(.2,.8,.2,1)',
          fill: 'backwards',
        });
    });
    mark(0);
    F.scrollTop = 0;
  };
  const open = () => {
    if (!F.hidden || !$('sv').hidden || !$('pg').hidden || R.classList.contains('intro')) return;
    items = all();
    F.hidden = false;
    F.setAttribute('aria-label', tr('بحث', 'Search'));
    R.classList.add('fdo');
    F.innerHTML = `<div class="fin"><div class="fh"><input id="fq" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" role="combobox" aria-expanded="true" aria-controls="flr" placeholder="${tr('ايش تدوّر؟', 'Find what?')}" aria-label="${tr('ابحث في الموقع', 'Search the site')}"><button type="button" aria-label="${tr('إغلاق', 'Close')}"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M4 4l10 10M14 4L4 14"/></svg></button></div><div class="fl" id="flr"></div></div>`;
    $('fq').addEventListener('input', show);
    F.querySelector('.fh button').onclick = () => close(true);
    show();
    $('fq').focus({ preventScroll: true });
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
    const n = L.length;
    if (e.key == 'Escape') {
      e.stopPropagation();
      close(true);
    } else if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
      e.preventDefault();
      mark((at + (e.key == 'ArrowDown' ? 1 : n - 1)) % n);
    } else if (e.key == 'Enter' && e.target.id == 'fq' && !e.isComposing) {
      e.preventDefault();
      F.querySelector('.fl .on')?.click();
    } else if (e.key == 'Tab') {
      e.preventDefault();
      (e.target.id == 'fq' ? F.querySelector('.fh button') : $('fq')).focus();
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
