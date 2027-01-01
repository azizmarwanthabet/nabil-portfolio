// ختام كل قسم: كلمة تناسب اللي شافه الزائر وتشوّقه للقسم التالي. تظهر جنب كرت القسم التالي (pages.js). التصميم في css/next.css
const NEXT = (() => {
  // الأرقام هي ترتيب الأقسام الأصلي في data.js
  const // كلمة الختام لمن خلص القسم
    BYE = {
      0: ['اسم كامل، وسعته علامة وحدة.', 'A whole name, held in one mark.'],
      1: ['عرفت سر الشعار قبل ما ينولد.', 'Now you know the secret before the logo.'],
      2: ['صرت تعرف العلامة من لونها قبل اسمها.', 'You know the brand by its colour before its name.'],
      3: ['اللمبة اللي ولعت في راسك، خلّها مضوية.', 'That light in your head? Leave it on.'],
      4: ['وقف إصبعك عن التمرير، وهذا المطلوب.', 'Your thumb stopped scrolling. That was the plan.'],
      5: ['نزلت الستارة، والمشهد باقي في بالك.', 'The curtain is down, the scene stays with you.'],
      6: ['انقفل الظرف، وبقي عطر الليلة.', 'The envelope is closed, the evening lingers.'],
      7: ['وصلت لآخر الشاشة بدون ما تضيع.', 'You reached the last screen without getting lost.'],
      8: ['فتحت كل العلب، وباقي مفاجأة.', 'Every box is open, and one surprise is left.'],
      9: ['الأرقام قالت كل اللي عندها.', 'The numbers have said their piece.'],
      10: ['الحرف هنا ينقرا مرتين: مرة كلام، ومرة صورة.', 'Here a letter reads twice: as a word, then as a picture.'],
      11: ['ودّعت الوجوه، وواحد منها لسه يطالعك.', 'You said goodbye, and one face is still looking.'],
      12: ['انطفى الفلاش، والصورة لسه تلمع.', 'The flash is off, the picture still shines.'],
      13: ['درت حوله من كل الجهات، إلا جهة وحدة.', 'You saw it from every side but one.'],
      14: ['لا تقوم من مكانك، هذا بس فاصل.', 'Stay in your seat, this is only the break.'],
    },
    // كلمة تشوّق للقسم الجاي
    HI = {
      0: ['نظرة وحدة تكفي، وجرّب بعدها تنساها.', 'One look is enough. Then try to forget it.'],
      1: ['ارجع للحظة اللي كان فيها الشعار مجرد فكرة.', 'Go back to when the logo was only a thought.'],
      2: ['لون وخط وورق، وكلها تنطق باسم واحد.', 'Colour, type and paper, all saying one name.'],
      3: ['صور تبتسم لها قبل ما تفهم ليش.', 'Pictures that make you smile before you know why.'],
      4: ['تصاميم عندها ثانية وحدة عشان توقفك. شوف كيف تكسبها.', 'Designs with one second to stop you. Watch them win it.'],
      5: ['فيلم كامل ينحكي في صورة وحدة. اختر مقعدك.', 'A whole film told in one picture. Take your seat.'],
      6: ['دعوات تخليك تتمنى تكون من المعازيم.', 'Invitations that make you wish you were on the list.'],
      7: ['شاشات يعرف إصبعك طريقه فيها قبل عينك.', 'Screens your thumb understands before your eyes do.'],
      8: ['علب يصعب عليك ترميها بعد ما تفتحها.', 'Boxes too good to throw away once opened.'],
      9: ['زحمة أرقام تدخل من هنا، وتطلع صورة تنفهم بنظرة.', 'A crowd of numbers goes in, one clear picture comes out.'],
      10: ['كلمات ما تكتفي إنك تقراها.', 'Words that want more than reading.'],
      11: ['وجوه من خطوط وألوان، ولكل وجه حكاية.', 'Faces made of line and colour, each with a story.'],
      12: ['ضوء في مكانه الصح يغيّر كل شي.', 'Light in the right place changes everything.'],
      13: ['أشكال تحس إنك تقدر تمسكها بيدك.', 'Shapes you could almost pick up.'],
      14: ['كل اللي شفته كان واقف. هنا يبدأ يتحرك.', 'Everything so far stood still. Here it moves.'],
    },
    NEW = ['خلص القسم، وخيال نبيل لسه ما خلص.', 'The section ends, the imagination does not.'];
  // الكلام جنب كرت القسم التالي. n: القسم التالي بالترتيب
  const html = (i, n) =>
    `<div class="nxt${calm ? ' lit' : ''}"><h3>${tr(...(BYE[ID[i]] || NEW)).split(' ').map((w, k) => `<span class="nxt-w"><span style="--k:${k}">${w}</span></span>`).join(' ')}</h3>${n == i ? '' : `<h4><p>${tr(...(HI[ID[n]] || [PGS[n][1], PGS[n][2]]))}</p></h4>`}</div>`;
  const PG = $('pg');
  let eye = null;
  const mount = () => {
    eye?.disconnect();
    const T = PG.querySelector('.nxt'),
      B = T?.parentNode.querySelector('[data-i]');
    if (!T || calm) return;
    // يبدأ مع دخول الكرت نفسه للشاشة
    eye = new IntersectionObserver(
      (e) => {
        if (!e.some((x) => x.isIntersecting)) return;
        eye.disconnect();
        T.classList.add('lit');
      },
      { root: PG, threshold: 0.35 },
    );
    eye.observe(B);
    // عند الضغط: الكلام يكمل مع الكرت وهو يكبر، ويرتفع ويختفي قبل ما تنفتح الرسمة
    let r = null;
    B.addEventListener('click', () => (r = T.getBoundingClientRect()), { capture: true, once: true });
    B.addEventListener(
      'click',
      () => {
        const pr = $('pr');
        // على الجوال الكلام فوق الكرت، فالكرت يغطيه وهو يكبر
        if (!r || !pr || pr.hidden || innerWidth < 1000) return;
        T.style.cssText = `position:absolute;inset:auto;left:${r.left}px;top:${r.top}px;width:${r.width}px;margin:0`;
        T.classList.add('lit', 'nxt-go');
        pr.append(T);
        T.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-70px)' }], { duration: 480, easing: 'cubic-bezier(.65,0,.15,1)', fill: 'forwards' });
      },
      { once: true },
    );
  };
  return { html, mount };
})();
