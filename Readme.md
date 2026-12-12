# رفع لعبة الحروف على GitHub Pages

## 1) قاعدة البيانات (Firebase) — مرة وحدة
1. ادخل console.firebase.google.com وسوّ مشروع جديد (Analytics مو ضروري).
2. من القائمة: Build → Realtime Database → Create Database → اختر الموقع → Start in **locked mode**.
3. افتح تبويب **Rules** والصق محتوى ملف `database.rules.json` واضغط Publish.
4. Project settings (الترس) → Your apps → أيقونة الويب `</>` → سجّل تطبيق → انسخ قيم `firebaseConfig`.
5. افتح `firebase-config.js` وحط القيم مكان PASTE (أهم شي `databaseURL`).

## 2) الخطوط
شغّل `make-fonts-css.bat` (لازم مجلد `fonts` يكون جنبه) — يطلع لك ملف `fonts.css`.

## 3) الرفع على GitHub
1. سوّ Repository جديد **Public**.
2. Add file → Upload files وارفع: `index.html` ، `questions.json` ، `firebase-config.js` ، `fonts.css` ، ومجلد `fonts` كامل.
3. Settings → Pages → Source: Deploy from a branch → Branch: `main` و `/ (root)` → Save.
4. بعد دقيقة أو دقيقتين يطلع الرابط: `https://اسمك.github.io/اسم-الريبو/`

## ملاحظات
- `server.js` و `start.bat` و `data.json` ما تحتاج ترفعها.
- رفع ملف أسئلة من صفحة الأسئلة صار ينحفظ في Firebase لكل الأجهزة. لو تبغى ترجع لملف questions.json: احذف `lh/qfile` من صفحة Realtime Database.
- الجلسات القديمة تتجمع في `lh/games` و `lh/buzz` … تقدر تحذفها من نفس الصفحة متى ما بغيت.

## هيكلة الملفات (بعد التقسيم)
كل قسم صار صفحة لحاله، وكل الصفحات تشترك في نفس الستايل والأساس:

| الصفحة | فيها |
|---|---|
| `index.html` | الرئيسية، «أخرى»، الجلسات، تسجيل الدخول |
| `cell.html` | تحدي الخلية: الإعداد، لوحة الحكم، جوالات الفرق، غرف الانضمام |
| `quiz.html` | تحدي الأسئلة، الجرس، التحدي الفردي (الحكم والمتسابقين) |
| `wheel.html` | العجلة العشوائية + وضع «كلام من القلب» (`js/kalam.js`) |
| `teams.html` | المتنافسين (الفرق والمباريات) |
| `questions.html` | أسئلتي |
| `admin.html` | لوحة التحكم (للمشرف بس): كل الأسئلة، الإضافة، الطلبات، المستخدمين، المظهر الافتراضي |
| `display.html` | شاشة العرض (لتحدي الخلية وتحدي الأسئلة) |

- `css/app.css`: كل الستايل والثيمات.
- `js/boot.js`: الثيم واللون قبل ما تطلع الصفحة.
- `js/sync.js`: ربط Firebase. `js/qrcode.js`: مكتبة الباركود.
- `js/core.js`: المشترك (الأدوات، الجلسات، الحساب، الأصدقاء، التنقل بين الصفحات).
- `js/cell.js` · `js/quiz.js` · `js/teams.js` · `js/myq.js` (أسئلتي + لوحة التحكم): كل قسم لحاله.
- المشرف يتحدد بحساب رقم الجوال (`ADM_ID` في `js/core.js`). المظهر الافتراضي محفوظ في Firebase تحت `cfg/main`.
- `js/end.js`: التشغيل، قائمة الإعدادات والأيقونات، خلفية الكلمات.

الروابط القديمة (`#g-…` ، `#x-…` ، `#w` …) تشتغل: أي صفحة تفتح برابط قسم ثاني تحوّل تلقائياً لصفحته الصحيحة.

**مهم بعد أي تعديل:** غيّر رقم `?v=` في روابط الـ css والـ js داخل ملفات الـ html، عشان المتصفح يجيب النسخة الجديدة بدل القديمة.
