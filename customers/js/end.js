// التواصل: خط يطلع من نقطة القلم في شعار نبيل ويمر على كل أيقونة. البيانات من ME في core.js
{
  const F = $('end'),
    U = $('ect'),
    L = [...U.children],
    H = $('eln').firstElementChild,
    G = $('elg');
  let len = 0,
    S = [], // عند كم من طول الخط توصل كل أيقونة
    drawn = calm;
  const data = () => {
    const tl = ME.tel || (SITE.on ? '' : ME.wa);
    if ($('tel')) $('tel').textContent = (tl || tr('اتصال', 'Call')).replace(/^967(\d{3})(\d{3})(\d+)/, '+967 $1 $2 $3');
    const u = {
      wa: `https://wa.me/${ME.wa}?text=${encodeURIComponent(tr(...SITE.msg))}`,
      tel: tl && 'tel:+' + tl,
      fb: ME.fb && 'https://www.facebook.com/' + ME.fb,
      tt: ME.tt && 'https://www.tiktok.com/@' + ME.tt,
      be: ME.be && 'https://www.behance.net/' + ME.be,
      tg: ME.tg && 'https://t.me/' + ME.tg,
      ig: ME.ig && 'https://www.instagram.com/' + ME.ig,
      x: ME.x && 'https://x.com/' + ME.x,
      mail: ME.mail && 'mailto:' + ME.mail,
    };
    for (const a of U.querySelectorAll('a')) {
      const h = u[a.dataset.k];
      if (h) {
        a.href = h;
        if (a.dataset.k != 'tel') {
          a.target = '_blank';
          a.rel = 'noopener';
        }
      } else a.querySelector('small').textContent = tr('قريبًا', 'Coming soon');
    }
  };
  const mid = (e, o, x = 0.5, y = 0.5) => {
    // المكان من التخطيط نفسه، بدون ما يتأثر بحركة الظهور
    const s = e.style.cssText;
    e.style.cssText += ';transition:none!important;scale:1!important';
    const r = e.getBoundingClientRect();
    e.style.cssText = s;
    return [r.left - o.left + r.width * x, r.top - o.top + r.height * y];
  };
  const lay = () => {
    const o = $('eln').getBoundingClientRect(), // الخط يتحرك مع محتوى القسم، فالقياس منه
      big = innerWidth > 860 || flat.matches,
      // مربع القلم اللي على يمين الشعار، بإحداثيات الشعار 234.6 و95.2
      P = [mid(G, o, (234.6 - 30) / 212, (95.2 - 42) / 82), ...L.map((l) => mid(l.querySelector('.nd'), o))];
    let d = `M${P[0].map((v) => v.toFixed(1))}`;
    const at = [];
    for (let i = 1; i < P.length; i++) {
      const [a, b] = P[i - 1],
        [x, y] = P[i],
        k = big ? (x - a) * 0.5 : (y - b) * 0.5;
      if (big && i == 1) d += `C${a + 40} ${b + (y - b) * 0.75} ${x + Math.max(90, (a - x) * 0.75)} ${y} ${x} ${y}`;
      else if (big) d += `C${a + k} ${b} ${x - k} ${y} ${x} ${y}`;
      else if (i == 1) d += `C${a + 34} ${b + k * 0.9} ${x} ${y - k * 1.15} ${x} ${y}`;
      else d += `C${a} ${b + k} ${x} ${y - k} ${x} ${y}`;
      H.setAttribute('d', d);
      at.push(H.getTotalLength());
    }
    len = at.at(-1);
    S = at.map((v) => v / len);
    H.style.strokeDasharray = drawn ? '' : len;
    H.style.strokeDashoffset = drawn ? '' : len;
  };
  data();
  if (!calm) {
    U.classList.add('pre');
    new IntersectionObserver(
      (e, ob) => {
        // القسم أطول من شاشتين على الجوال المقلوب، فنصه ما يظهر أبداً مرة وحدة
        const r = e.at(-1);
        if (r.intersectionRatio < 0.5 && r.intersectionRect.height < innerHeight * 0.5) return;
        ob.disconnect();
        lay();
        const t0 = performance.now(),
          T = 2300;
        const f = (n) => {
          const u = Math.min(1, Math.max(0, (n - t0) / T)),
            k = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
          drawn = u == 1;
          H.style.strokeDasharray = drawn ? '' : len;
          H.style.strokeDashoffset = drawn ? '' : len * (1 - k);
          L.forEach((l, i) => k >= S[i] - 0.03 && l.classList.add('in'));
          if (!drawn) requestAnimationFrame(f);
          else setTimeout(() => U.classList.remove('pre'), 900);
        };
        requestAnimationFrame(f);
      },
      { threshold: Array.from({ length: 21 }, (_, i) => i / 20) },
    ).observe(F);
  }
  lay();
  document.fonts && document.fonts.ready.then(lay);
  new ResizeObserver(lay).observe(F);
  F.addEventListener('lay', lay); // ask.js: مكان الأيقونات تغير
  addEventListener('lang', () => {
    data();
    lay();
  });
  COV.io(new IntersectionObserver((e) => R.classList.toggle('atend', e[0].isIntersecting), { rootMargin: '0px 0px -45% 0px' }), F);
}
