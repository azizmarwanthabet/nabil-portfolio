"""Makes the display sizes of the portfolio designs (WebP) for customers/assets/works.

It only reads the originals in Images/ and never enlarges, replaces or deletes a file:
what already exists is skipped. Run it from the project folder:

    python tools/images.py            make what is missing
    python tools/images.py --check    compare every size with its original

Sizes per design (only those narrower than the design itself):
    pf006-3-320  pf006-3-s (640)  pf006-3-1080  pf006-3-1600  pf006-3 (real size)
Whole pages: pf006-640  pf006 (1200)  data/images (2400)  pf006-f (3508)
Which size gets loaded is decided in customers/js/cases.js (file).
"""
import glob, io, json, os, re, sys
from concurrent.futures import ProcessPoolExecutor
from PIL import Image, ImageChops, ImageStat

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'customers', 'assets', 'works')
# width: (made when the design is wider than, lossless is kept up to KB)
SIZES = {320: (400, 45), 1080: (1300, 260), 1600: (2000, 480)}
PSNR = 40  # below this the difference could be seen, so quality goes up
ROUGH = 36  # the limit for dense texture at 1080 and 1600


def cuts():
    s = open(os.path.join(ROOT, 'customers', 'js', 'looks.js'), encoding='utf8').read()
    b = s[s.index('CUTS = {'):s.index('};')]
    return {int(k): json.loads(v) for k, v in re.findall(r'pf(\d+): (\[\[.*?\]\]),', b)}


def sources():
    f = glob.glob(os.path.join(glob.escape(ROOT), 'Images', '**', '*.jpg'), recursive=True)
    return {int(m.group(1)): p for p in f if (m := re.search(r'-0*(\d+)\.jpg$', p))}


def psnr(a, b):
    m = ImageStat.Stat(ImageChops.difference(a, b)).rms
    e = sum(v * v for v in m) / 3
    return 99 if e == 0 else 10 * __import__('math').log10(65025 / e)


def shift(a, b):
    """The largest average colour drift of a channel, out of 255."""
    return max(abs(x - y) for x, y in zip(ImageStat.Stat(a).mean, ImageStat.Stat(b).mean))


def pack(im, **o):
    b = io.BytesIO()
    im.save(b, 'WEBP', **o)
    return b.getvalue()


def encode(im, keep):
    """Lossless for logos, type and flat art; very high quality for photos."""
    exact = pack(im, lossless=True, quality=75, method=4)
    if len(exact) <= keep * 1024:
        return exact
    for q in (93, 95, 97):
        y = pack(im, quality=q, method=5, use_sharp_yuv=True)
        p = psnr(im, Image.open(io.BytesIO(y)).convert('RGB'))
        if p >= PSNR:
            break
    # dense texture (grain, fur, sketch lines) hides a slightly larger difference on big sizes.
    # Small sizes, and anything below that, stay lossless
    if p < (PSNR if im.width <= 640 else ROUGH):
        return exact
    return exact if len(exact) <= len(y) * 1.35 else y


def targets(n, C, page):
    W, H = page
    yield 'pf%03d-640.webp' % n, None, 640, 90
    for k, c in enumerate(C):
        x, y, w, h = [v / 1e4 for v in c]
        box = (round(x * W), round(y * H), round((x + w) * W), round((y + h) * H))
        for s, (over, keep) in SIZES.items():
            if box[2] - box[0] > over:
                yield 'pf%03d-%d-%d.webp' % (n, k, s), box, s, keep


def job(a):
    n, C, src, check = a
    todo = list(targets(n, C, Image.open(src).size))
    if not check:
        todo = [t for t in todo if not os.path.exists(os.path.join(OUT, t[0]))]
    if not todo:
        return []
    page, r = Image.open(src).convert('RGB'), []
    for name, box, w, keep in todo:
        c = page.crop(box) if box else page
        c = c.resize((w, round(w * c.height / c.width)), Image.LANCZOS)
        f = os.path.join(OUT, name)
        if not check:
            data = encode(c, keep)
            with open(f + '.tmp', 'wb') as o:
                o.write(data)
            os.replace(f + '.tmp', f)
        im = Image.open(f)
        ok = im.size == c.size
        im = im.convert('RGB')
        r.append((name, w, os.path.getsize(f), ok, round(psnr(c, im), 1), round(shift(c, im), 2)))
    return r


if __name__ == '__main__':
    check, src = '--check' in sys.argv, sources()
    R = []
    with ProcessPoolExecutor(max(1, min(5, (os.cpu_count() or 2) - 3))) as p:
        for r in p.map(job, [(n, C, src[n], check) for n, C in cuts().items()]):
            R += r
    for w in sorted({x[1] for x in R}):
        L = [x for x in R if x[1] == w]
        print(w, 'files', len(L), 'MB', round(sum(x[2] for x in L) / 1e6, 1), 'max KB', max(x[2] for x in L) // 1024,
              'lossless', sum(x[4] == 99 for x in L), 'lowest PSNR', min(x[4] for x in L), 'largest colour drift', max(x[5] for x in L))
    print('wrong size:', [x[0] for x in R if not x[3]], 'below limit:', [x[0] for x in R if x[4] < (PSNR if x[1] <= 640 else ROUGH)])
