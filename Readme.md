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
