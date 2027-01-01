// «أشتي مثله»: من أي تصميم إلى التواصل مباشرة، والتواصل يتذكر أي تصميم كان. التصميم في css/ask.css
const ASK = (() => {
  // كلمة لكل قسم، تظهر تحت التصميم اللي يشوفه الزائر. الأرقام هي ترتيب الأقسام الأصلي في data.js
  const SAY = {
      0: ['اسمك كمان يستاهل علامة تنحفظ.', 'Your name deserves a mark people remember.'],
      1: ['وراء اسمك فكرة، ونبيل يعرف يطلعها.', 'There is an idea behind your name. Nabil can find it.'],
      2: ['خلّ مشروعك ينعرف من بعيد.', 'Let people know your brand from across the street.'],
      3: ['رسالتك الصعبة لها فكرة تبتسم لها الناس.', 'Your hard message has an idea that makes people smile.'],
      4: ['المنشور الجاي اللي يوقف الناس، خلّه حقك.', 'Make the next post that stops people yours.'],
      5: ['قصتك جاهزة، وباقي لها بوستر.', 'Your story is ready. It only needs its poster.'],
      6: ['ليلتك تستاهل دعوة ما تتكرر.', 'Your night deserves an invitation like no other.'],
      7: ['فكرة موقعك تستاهل واجهة تنفهم من أول لمسة.', 'Your site deserves a screen people get at first touch.'],
      8: ['خلّ منتجك أول واحد تطيح عليه العين.', 'Make yours the first box the eye lands on.'],
      9: ['أرقامك فيها قصة، خلّها تنشاف.', 'There is a story in your numbers. Let it be seen.'],
      10: ['عندك كلمة غالية؟ تقدر تصير لوحة.', 'Is there a word you love? It can become art.'],
      11: ['في بالك وجه؟ خلّه يطلع على الورق.', 'Picture a face. Now see it on paper.'],
      12: ['اللي تحبه يستاهل صورة بهذا الضوء.', 'What you love deserves this kind of light.'],
      13: ['اللي في خيالك تقدر تشوفه قبل ما ينبني.', 'See what you imagine before it is built.'],
      14: ['شعارك واقف؟ خلّه يتحرك.', 'Is your logo standing still? Set it moving.'],
    },
    ANY = ['عجبك؟ الجاي يكون باسمك.', 'Like it? The next one could carry your name.'],
    KEY = 'nabil.ask';
  let it = null; // { k: القسم، id: العمل، n: رقم القطعة أو -1 }
  const find = () => {
    const i = it ? PGS.findIndex((p) => p[0] == it.k) : -1,
      w = i >= 0 && (WORKS[it.k] || []).find((x) => x.id == it.id);
    if (!w) return null;
    const L = CASES.pieces(w);
    return { i, w, p: L[it.n] || L[(CASES.look(w).s || [0])[0]] || L[0] };
  };
  const words = () => {
    const f = find();
    if (!f) return tr(...SITE.msg);
    const n = it.n >= 0 ? tr(`، التصميم رقم ${it.n + 1}`, `, design ${it.n + 1}`) : '',
      // رابط الصورة نفسها، عشان نبيل يعرف أي تصميم بالضبط
      u = new URL(PIX.get(f.p.im), location.href).href;
    return tr(`السلام عليكم نبيل، شفت «${f.w.n[0]}» (${S[f.i][0]}${n}) في موقعك وأشتي تصميم بنفس الأسلوب.`, `Hi Nabil, I saw “${f.w.n[1]}” (${S[f.i][1]}${n}) on your site and I would like something in the same spirit.`) + '\n' + u;
  };
  // ===== في قسم التواصل: التصميم اللي اختاره الزائر، والرسالة جاهزة باسمه =====
  const F = $('end'),
    U = $('ect'),
    box = document.createElement('div');
  box.id = 'ask';
  box.hidden = true;
  U.before(box);
  const show = () => {
    const f = find();
    box.hidden = !f;
    box.innerHTML = f
      ? `<span class="ask-p" aria-hidden="true">${CASES.pc(f.p, 'span', '', 120, false)}</span><p><small>${tr('التصميم اللي عجبك', 'The design you liked')}</small><b>${CASES.esc(tr(...f.w.n))}</b><small>${tr('رسالتك لنبيل جاهزة باسمه', 'Your message to Nabil already mentions it')}</small></p><button type="button" aria-label="${tr('انسَ هذا التصميم', 'Forget this design')}"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M4 4l10 10M14 4L4 14"/></svg></button>`
      : '';
    const wa = U.querySelector('[data-k="wa"]'),
      ml = U.querySelector('[data-k="mail"]');
    if (wa && ME.wa) wa.href = `https://wa.me/${ME.wa}?text=${encodeURIComponent(words())}`;
    if (ml && ME.mail) ml.href = 'mailto:' + ME.mail + (f ? `?subject=${encodeURIComponent(tr(...f.w.n))}&body=${encodeURIComponent(words())}` : '');
    if (f)
      box.querySelector('button').onclick = () => {
        keep(null);
        U.querySelector('a[href]')?.focus({ preventScroll: true });
      };
    F.dispatchEvent(new Event('lay'));
  };
  const keep = (v) => {
    it = v;
    try {
      v ? sessionStorage.setItem(KEY, JSON.stringify(v)) : sessionStorage.removeItem(KEY);
    } catch (e) {}
    show();
  };
  // ===== من العارض إلى التواصل =====
  let busy = false;
  const go = (sec, w, n = -1) => {
    if (busy) return;
    busy = true;
    keep({ k: PGS[sec][0], id: w.id, n });
    const move = () => {
      busy = false;
      // زر الرجوع يرجّع الزائر لنفس التصميم
      try {
        history.pushState(null, '', '#end');
      } catch (e) {}
      CASES.leave();
      LAB.leave();
      scrollTo({ top: F.getBoundingClientRect().top + scrollY, behavior: 'instant' });
      (U.querySelector('a[href]') || F).focus({ preventScroll: true });
    };
    calm ? move() : VEIL.go('end', move);
  };
  try {
    it = JSON.parse(sessionStorage.getItem(KEY));
  } catch (e) {}
  if (it) show();
  addEventListener('lang', () => it && show());
  const html = (sec, p) =>
    `<div class="cs-ft"><div class="ak"><span class="ak-p" aria-hidden="true">${CASES.pc(p, 'span', '', 300)}</span><div class="ak-t"><h3>${tr(...(SAY[ID[sec]] || ANY))}</h3><p>${tr('نبيل يبدأ من التصميم اللي عجبك، ويفصّله على فكرتك.', 'Nabil starts from the design you liked and shapes it around your idea.')}</p><button type="button" class="ak-b">${tr('أشتي تصميم نفس هذا', 'I want one in this spirit')}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 5.500 4.500 12l6.500 6.500"/></svg></button></div></div></div>`;
  return { html, go };
})();
