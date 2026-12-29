// رحلة الصفحة الرئيسية: الانتقال البعيد ستارة بحافة منحنية، وجمل نبيل تتحرك مع التمرير، وورقة المهارات ترتفع عن التواصل مثل ستارة
const VEIL = (() => {
  const E = WORLDS.E,
    col = { cover: '#17181d', deep: '#050608', summary: '#0c0d10', skills: '#e1e1e1', end: '#0c0d10' };
  let v = null,
    run = 0;
  // حافة الستارة: منحنى بيزير يستوي لما توصل. y ارتفاعها، و k تقدمها
  const edge = (W, H, k) => [H * (1 - k), H * (1 - k) - Math.sin(Math.PI * k) * H * 0.16].map((n) => n.toFixed(1));
  // الستارة تطلع من تحت وتغطي الشاشة، تنتقل الصفحة وهي مغطاة، ثم تكمل لفوق وتكشف المكان الجديد
  const go = (id, move) => {
    const me = ++run,
      W = innerWidth,
      H = innerHeight;
    if (!v) {
      v = document.createElement('div');
      v.id = 'veil';
      v.setAttribute('aria-hidden', 'true');
      document.body.append(v);
    }
    // من داخل عارض الأعمال الستارة تطلع فوقه
    v.style.zIndex = $('pg').hidden ? '' : 99;
    v.style.background = col[id] || '#0c0d10';
    v.style.clipPath = 'path("M0 0Z")';
    v.style.display = 'block';
    let t = 0,
      last = 0,
      moved = false,
      fast = 1;
    const hurry = () => (fast = 2.6);
    for (const n of ['wheel', 'touchstart', 'keydown']) addEventListener(n, hurry, { passive: true, once: true });
    const f = (n) => {
      if (me != run) return;
      t += (last ? Math.min(40, n - last) : 0) * fast;
      last = n;
      if (t < 760) {
        const [y, c] = edge(W, H, E(t / 760));
        v.style.clipPath = `path("M0 ${H}V${y}Q${W / 2} ${c} ${W} ${y}V${H}Z")`;
      } else if (!moved) {
        moved = true;
        v.style.clipPath = 'none';
        move();
      } else if (t > 900) {
        const k = E((t - 900) / 860),
          [y, c] = edge(W, H, k);
        v.style.clipPath = `path("M0 0V${y}Q${W / 2} ${c} ${W} ${y}V0Z")`;
        if (k >= 1) {
          v.style.display = 'none';
          for (const n of ['wheel', 'touchstart', 'keydown']) removeEventListener(n, hurry);
          return;
        }
      }
      requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  };
  return { go };
})();
if (!calm) {
  const { E } = WORLDS,
    says = $('says'),
    end = $('end'),
    li = [...says.querySelectorAll('li')],
    tf = (e, t) => {
      if (e._t != t) e.style.transform = e._t = t;
    };
  R.classList.add('jr');
  // حافة الورقة فوق التواصل: نفس منحنى البيزير اللي قبل المهارات
  end.insertAdjacentHTML('afterbegin', '<svg id="hem" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H100C72 108 30 122 0 26Z" fill="#dedede"/></svg>');
  const hem = $('hem'),
    inner = [...end.children].filter((e) => e != hem);
  let raf = 0;
  const draw = () => {
    raf = 0;
    if (COV.on) return;
    const H = innerHeight,
      a = says.getBoundingClientRect(),
      z = end.getBoundingClientRect();
    if (a.top < H && a.bottom > 0) {
      const s = ar() ? 1 : -1;
      li.forEach((e, k) => {
        const y = a.top + (a.height * (k + 0.5)) / 3,
          p = E((H * 1.02 - y) / (H * 0.5)),
          b = e.V;
        b.forEach((x) => {
          // «أجعل المستحيل مرن» ينثني، «أصنع» يتركب من فوق، «أنقل» يعبر الشاشة
          if (k == 0) tf(x, `translate3d(${(s * (1 - p) * 34).toFixed(2)}%,0,0) skewX(${(s * (1 - p) * 38).toFixed(2)}deg)`);
          else if (k == 1) tf(x, `translate3d(0,${((1 - p) * -60).toFixed(2)}%,0) scale3d(1,${(0.2 + 0.8 * p).toFixed(4)},1)`);
          else tf(x, `translate3d(${(-s * (1 - p) * 90).toFixed(2)}%,0,0)`);
        });
        const o = p.toFixed(3);
        if (e._o != o) e.style.opacity = e._o = o;
      });
    }
    if (z.top < H && z.bottom > 0) {
      const p = E((H - z.top) / Math.min(H, z.height));
      tf(hem, `scale3d(1,${(1 - p).toFixed(4)},1)`);
      const y = `translate3d(0,${((1 - p) * -H * 0.16).toFixed(1)}px,0)`;
      for (const e of inner) tf(e, y);
    }
  };
  li.forEach((e, k) => (e.V = [...e.querySelectorAll(k == 2 ? ':scope > span' : 'b')]));
  const go = () => raf || (raf = requestAnimationFrame(draw));
  addEventListener('scroll', go, { passive: true });
  addEventListener('resize', go);
  go();
}
