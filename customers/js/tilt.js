// 4: ميّل الجوال فيتحرك المشهد. البحر والقارب في جهة، والحروف في الجهة الثانية
{
  let want = 0,
    src = 0,
    base = null,
    last = 0;
  const cl = (v) => Math.max(-1, Math.min(1, v));
  const ori = (e) => {
    if (e.gamma === null || e.gamma === undefined) return;
    const g = Math.abs(screen.orientation?.angle ?? 0) == 90 ? e.beta : e.gamma;
    base = base === null ? g : base + (g - base) * 0.004; // وضعية يد الزائر هي الوسط
    want = cl((g - base) / 18);
    src = 2;
  };
  if (!calm) {
    addEventListener('deviceorientation', ori);
    // الآيفون يطلب إذن، فنسأل عند أول لمسة على الغلاف
    const D = window.DeviceOrientationEvent;
    if (D && D.requestPermission) $('cover').addEventListener('click', () => D.requestPermission().catch(() => {}), { once: true });
    $('cover').addEventListener('pointermove', (e) => {
      if (src == 2) return;
      want = cl((e.clientX / innerWidth) * 2 - 1);
      src = 1;
    });
    $('cover').addEventListener('pointerleave', () => src == 1 && (src = 0));
  }
  const L = [$('wm'), $('tr')];
  TL.step = (n, s, w) => {
    if (calm) return;
    const dt = Math.min(0.05, Math.max(0, n - last));
    last = n;
    const t = src ? want : 0.6 * Math.sin(n * 0.55);
    TL.x += (t - TL.x) * (1 - Math.exp(-dt * 4.5));
    TL.o = TL.x * 0.05 * s;
    TL.l = TL.x * Math.min(13, w * 0.022);
    for (const e of L) e.style.translate = TL.l.toFixed(2) + 'px 0';
  };
}
