// 3: المهارات مثل ورق اللعب. اسحب الورقة وارمها، والضغطة تفتح القسم
{
  const SK = $('sk'),
    li = [...SK.children],
    n = li.length,
    out = $('dkn');
  let ord = li.map((_, i) => i),
    deck = true,
    drag = null,
    moved = false;
  const put = (snap) => {
    if (snap) SK.classList.add('snap');
    ord.forEach((i, k) => {
      const e = li[i],
        top = !deck || k == 0;
      e.style.zIndex = deck ? n - k : '';
      e.style.translate = deck ? `${[0, 17, -15, 9, -6][k] ?? 0}px ${Math.min(k, 4) * 9}px` : '';
      e.style.rotate = deck ? `${[0, 5, -6, 9, -10][k] ?? 0}deg` : '';
      e.style.scale = deck ? 1 - Math.min(k, 5) * 0.022 : '';
      e.style.visibility = deck && k > 4 ? 'hidden' : '';
      e.classList.toggle('top', deck && k == 0);
      e.toggleAttribute('inert', !top);
    });
    out.value = `${ord[0] + 1} / ${n}`;
    if (snap) {
      SK.offsetWidth;
      SK.classList.remove('snap');
    }
  };
  const next = (dir = -1, v = 0) => {
    const e = li[ord[0]];
    ord.push(ord.shift());
    if (calm) return put();
    // تطير الورقة ثم ترجع تحت الكل
    const a = e.animate(
      [
        { translate: getComputedStyle(e).translate, rotate: getComputedStyle(e).rotate, zIndex: 99, visibility: 'visible' },
        { translate: `${dir * (innerWidth * 0.55 + 260)}px ${-90 + v * 60}px`, rotate: `${dir * 38}deg`, zIndex: 99, visibility: 'visible' },
      ],
      { duration: 430, easing: 'cubic-bezier(.3,.2,.6,1)' },
    );
    put();
    a.finished.catch(() => {});
  };
  const prev = () => {
    ord.unshift(ord.pop());
    const e = li[ord[0]];
    put();
    if (!calm)
      e.animate(
        [
          { translate: `${innerWidth * 0.55 + 260}px -90px`, rotate: '34deg' },
          { translate: '0px 0px', rotate: '0deg' },
        ],
        { duration: 480, easing: 'cubic-bezier(.2,.8,.2,1)' },
      );
  };
  SK.addEventListener('front', (e) => {
    if (!deck) return;
    if (ord[0] == e.detail) return;
    while (ord[0] != e.detail) ord.push(ord.shift());
    put(true);
  });
  SK.addEventListener('dragstart', (e) => e.preventDefault());
  SK.addEventListener('pointerdown', (e) => {
    const t = e.target.closest('li');
    if (!deck || !t || !t.classList.contains('top') || (e.pointerType == 'mouse' && e.button)) return;
    drag = { e: t, x: e.clientX, y: e.clientY, t: performance.now(), dx: 0, dy: 0 };
    moved = false;
  });
  addEventListener('pointermove', (e) => {
    if (!drag) return;
    drag.dx = e.clientX - drag.x;
    drag.dy = e.clientY - drag.y;
    if (!moved && Math.abs(drag.dx) > 7) {
      moved = true;
      drag.e.classList.add('held');
    }
    if (moved) {
      drag.e.style.translate = `${drag.dx}px ${drag.dy * 0.5}px`;
      drag.e.style.rotate = drag.dx * 0.055 + 'deg';
    }
  });
  const drop = () => {
    if (!drag) return;
    const d = drag,
      v = d.dx / Math.max(1, performance.now() - d.t);
    drag = null;
    d.e.classList.remove('held');
    if (moved && (Math.abs(d.dx) > 80 || Math.abs(v) > 0.45)) next(Math.sign(d.dx), d.dy / 100);
    else put();
  };
  addEventListener('pointerup', drop);
  addEventListener('pointercancel', drop);
  SK.addEventListener(
    'click',
    (e) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    },
    true,
  );
  $('dkx').onclick = () => next(ar() ? 1 : -1);
  $('dkp').onclick = prev;
  $('dka').onclick = () => {
    deck = !deck;
    SK.classList.toggle('deck', deck);
    $('dkb').classList.toggle('all', !deck);
    $('dka').setAttribute('aria-pressed', !deck);
    $('dka').innerHTML = deck
      ? '<span data-ar>اعرضها كلها</span><span data-en>Show them all</span>'
      : '<span data-ar>رجّعها ورق</span><span data-en>Back to the deck</span>';
    put(true);
  };
  SK.classList.add('deck');
  put(true);
}
