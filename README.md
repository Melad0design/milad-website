# موقع ميلاد

موقع ثابت (HTML + CSS + JS) بدون أي أدوات بناء، جاهز للنشر على GitHub Pages.

## هيكل المشروع

```
index.html          الصفحة الرئيسية
404.html            صفحة الخطأ
css/                style.css و reference-theme.css
js/                 app.js (التفاعل) و projects.js (بيانات الأعمال)
assets/             الشعار وصور المشاريع (الأصلية + thumb)
.nojekyll           يمنع GitHub من معالجة الموقع بـ Jekyll
```

## النشر على GitHub Pages

1. أنشئ مستودع جديد على GitHub (Public).
2. ارفع محتوى هذا المجلد في **جذر** المستودع (index.html لازم يكون في المستوى الأول).
3. من المستودع: Settings ← Pages ← Source: **Deploy from a branch** ← Branch: **main** / **(root)** ← Save.
4. بعد دقيقة أو دقيقتين يظهر الرابط: `https://USERNAME.github.io/REPO/`

## إضافة عمل جديد

1. أضف الصورة الكاملة و`-thumb` منها داخل `assets/projects/` بصيغة webp.
2. أضف عنصر جديد في آخر مصفوفة `projectData` داخل `js/projects.js`.
3. أضف زر المشروع داخل القسم المناسب في `index.html` برقم المشروع (`data-project`)، وحدّث عدد التصاميم في عنوان القسم.
