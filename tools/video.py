"""Prepares one video for the "Video editing and motion graphics" section.

It only reads the original (video/ stays on this computer) and writes to customers/assets/video:
    NAME.mp4        web copy: H.264 + AAC, up to 1080p, never enlarged, faststart
    NAME.webp       cover, taken from the original at second COVER
    NAME-01.webp .. NAME-12.webp  the sharpest moment in each twelfth of the video
Then it prints the entry to add to "videos" of section s14 in customers/data/site-data.js.

    python tools/video.py video/2mp4.mp4 eid-rtc 13

Needs Pillow and ffmpeg (on the PATH, or its full path in the FFMPEG variable).
"""
import io, json, os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageFilter, ImageStat

FF = os.environ.get('FFMPEG', 'ffmpeg')
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'customers', 'assets', 'video')
FRAMES, LIMIT = 12, 50 * 1024 * 1024


def ff(*a):
    return subprocess.run([FF, '-hide_banner', '-loglevel', 'error', *a], check=True, stdout=subprocess.PIPE).stdout


def frame(src, t):
    return Image.open(io.BytesIO(ff('-ss', f'{t:.3f}', '-i', src, '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-'))).convert('RGB')


def clear(im):
    """How sharp a frame is; -1 for black, white or empty ones."""
    g = im.resize((480, round(480 * im.height / im.width)), Image.LANCZOS).convert('L')
    if ImageStat.Stat(g).stddev[0] < 9:
        return -1
    return ImageStat.Stat(g.filter(ImageFilter.Kernel((3, 3), (0, 1, 0, 1, -4, 1, 0, 1, 0), 1, 128))).var[0]


def best(src, a, b, n=7):
    T = [a + (b - a) * (k + 0.5) / n for k in range(n)]
    with ThreadPoolExecutor(4) as ex:
        F = list(ex.map(lambda t: frame(src, t), T))
    k = max(range(n), key=lambda k: clear(F[k]))
    return T[k], F[k]


def main(src, name, cover):
    if not re.fullmatch(r'[a-z0-9-]+', name):
        sys.exit('NAME: small letters, numbers and - only')
    info = subprocess.run([FF, '-hide_banner', '-i', src], stderr=subprocess.PIPE).stderr.decode('utf8', 'replace')
    h, m, s = re.search(r'Duration: (\d+):(\d+):([\d.]+)', info).groups()
    d = int(h) * 3600 + int(m) * 60 + float(s)
    os.makedirs(OUT, exist_ok=True)
    pic = frame(src, cover)  # already turned upright when the phone stored it rotated
    W, H = pic.size
    k = min(1, 1920 / max(W, H), 1080 / min(W, H))
    w, h = (round(v * k / 2) * 2 for v in (W, H))
    mp4 = os.path.join(OUT, name + '.mp4')
    if not os.path.exists(mp4):  # delete it first to make it again
        ff('-y', '-threads', '6', '-i', src, '-map', '0:v:0', '-map', '0:a:0?', '-vf', f'scale={w}:{h}:flags=lanczos,setsar=1',
           '-c:v', 'libx264', '-preset', 'slow', '-crf', '22', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-g', '50',
           '-c:a', 'aac', '-b:a', '160k', '-ac', '2', '-map_metadata', '-1', '-movflags', '+faststart', mp4)
    if os.path.getsize(mp4) > LIMIT:
        os.remove(mp4)
        sys.exit('The web copy is over 50MB: shorten the video or raise -crf')
    pic.resize((w, h), Image.LANCZOS).save(os.path.join(OUT, name + '.webp'), quality=86, method=6)
    fw, fh = (560, round(560 * h / w)) if w >= h else (round(560 * w / h), 560)
    start = 0
    for i in range(FRAMES):
        # the first frame grows into the player, so the video starts from exactly that moment
        a, b = (0, min(1, d / FRAMES)) if not i else (d * i / FRAMES, d * (i + 1) / FRAMES - 0.05)
        t, im = best(mp4 if not i else src, a, b)
        start = start if i else round(t, 2)
        im.resize((fw, fh), Image.LANCZOS).save(os.path.join(OUT, f'{name}-{i + 1:02}.webp'), quality=80, method=6)
    print(json.dumps({'f': name, 'n': {'ar': '', 'en': ''}, 'd': round(d, 2), 'w': w, 'h': h, 's': start}, ensure_ascii=False))


main(sys.argv[1], sys.argv[2], float(sys.argv[3]))
