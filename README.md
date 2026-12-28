# موقع نبيل

| المجلد | ايش فيه | الرابط المحلي |
| --- | --- | --- |
| `customers` | موقع الزبائن | http://localhost:4000 |
| `../dashboard` (جنب هذا المجلد، مو داخله) | لوحة التحكم والسيرفر | http://localhost:3000 |

## التشغيل على جهازك

1. ثبّت [Node.js](https://nodejs.org) نسخة 22 LTS أو أحدث.
2. افتح هذا المجلد كامل في VS Code.
3. اضغط `F5`، أو اكتب في الـ Terminal: `npm start`
4. تبغى تشوف الموقع من جوالك؟ اكتب `npm run phone` بدل `npm start`، وافتح الرابط اللي يطلع لك. لازم الجوال على نفس الواي فاي. اللوحة ما تنفتح من الجوال.

## شوف الموقع بدون لوحة التحكم

الموقع ملفات ثابتة، ويكفيه أي سيرفر بسيط:

```bash
python -m http.server 4000 --bind 127.0.0.1 --directory customers
```

ثم افتح http://localhost:4000

## النشر على GitHub Pages

الموقع ينشر من مجلد `customers` بس، بدون سيرفر وبدون Cloudflare. الرابط:

https://azizmarwanthabet.github.io/nabil-portfolio/

**أول مرة:** في صفحة المستودع على GitHub افتح Settings ثم Pages، وتحت Source اختر **GitHub Actions**.

**كل تحديث:** أي `push` على فرع `main` ينشر الموقع لحاله:

```bash
git add customers
git commit -m "وصف التعديل"
git push
```

تابع النشر من تبويب Actions. الإعداد في `.github/workflows/pages.yml`.

**تعديل المحتوى:** النصوص والأعمال في `customers/data/site-data.js`، والصور في `customers/data/images`. عدّلها ثم ارفعها مثل فوق. لوحة التحكم ما تشتغل على GitHub Pages، والنشر منها على جهازك يغيّر الملفات المحلية بس.

## التصاميم الأصلية

مجلد `Images` فيه 134 تصميم أصلي، وهو على الجهاز بس وما ينرفع على GitHub. **خلّ له نسختين احتياطيتين في مكانين مختلفين.**

`tools/images.py` يصنع منه مقاسات العرض في `customers/assets/works`:

```bash
python tools/images.py
python tools/images.py --check
```

## وين تعدّل

**موقع الزبائن**

| الملف | ايش فيه |
| --- | --- |
| `index.html` | أقسام الصفحة ونصوصها الأصلية |
| `js/data.js` | الأقسام الـ15 الأصلية ورسوماتها |
| `js/site.js` | يطبّق بيانات اللوحة على الموقع |
| `js/cover.js` و `birds.js` | الغلاف: البحر والقارب والطيور |
| `js/deep.js` | قسم نبيل والبرامج حوله |
| `js/mag.js` | الملخص ودخول الشعار |
| `js/story.js` | «جديدنا» |
| `js/deck.js` و `pages.js` | كروت المهارات وصفحة كل مهارة |
| `js/end.js` | التواصل |
| `css/` | التنسيقات |

**لوحة التحكم** في مجلد لحالها (`../dashboard`)، وما هي جزء من هذا المستودع ولا من الموقع المنشور. على جهازك تكتب المحتوى في `customers/data`، لذلك خلّي مجلد `dashboard` ومجلد `nabil` جنب بعض، وبنفس الأسماء.
