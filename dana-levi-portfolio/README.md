# דנה לוי — פורטפוליו עיצוב גרפי
## מדריך עריכה והפעלה מלא

---

## 📁 מבנה התיקיות

```
dana-levi-portfolio/
│
├── index.html              ← קובץ ה-HTML הראשי (כל הדפים)
│
├── css/
│   ├── base.css            ← צבעים, פונטים, reset, כפתורים כלליים
│   ├── nav.css             ← ניווט עליון ותפריט מובייל
│   ├── home.css            ← Hero, עבודות נבחרות, קטגוריות, אודות
│   ├── portfolio.css       ← גריד הפורטפוליו + פילטרים
│   ├── project.css         ← עמוד פרויקט בודד
│   ├── contact.css         ← טופס יצירת קשר
│   └── responsive.css      ← מובייל וטאבלט
│
├── js/
│   ├── projects.js         ← נתוני כל הפרויקטים (כאן תוסיפו פרויקטים!)
│   ├── router.js           ← ניווט בין דפים + עיבוד דף פרויקט
│   └── main.js             ← אנימציות, טופס, גלילה
│
└── images/
    ├── hero/               ← 3 תמונות לגריד ה-Hero בדף הראשי
    ├── projects/           ← כיסויים + גלריות של כל הפרויקטים
    └── about/              ← תמונת פורטרט + תמונת סטודיו
```

---

## 🖼️ איפה לשים תמונות

### images/hero/
תמונות לגריד הראשי. **3 תמונות:**
- `hero-1.jpg` — התמונה הגדולה (שמאל/ימין, גבוהה) — 800×1000px מומלץ
- `hero-2.jpg` — תמונה קטנה עליונה — 800×600px מומלץ
- `hero-3.jpg` — תמונה קטנה תחתונה — 800×600px מומלץ

### images/projects/
לכל פרויקט: תמונת כיסוי + תמונות גלריה.  
שם הקובץ חייב להתאים למה שכתוב ב-`js/projects.js`.

דוגמה לפרויקט "cafe-wardim":
- `cafe-wardim-cover.jpg` — כיסוי בפורטפוליו
- `cafe-wardim-1.jpg`, `cafe-wardim-2.jpg`... — גלריה בעמוד הפרויקט

**גדלים מומלצים:**
- כיסוי: 1200×800px לפחות
- גלריה רחבה (wide): 2000×900px
- גלריה רגילה: 1200×900px

**פורמט:** JPG מומלץ, אפשר גם PNG ו-WebP.

### images/about/
- `portrait.jpg` — תמונת פנים/פורטרט (600×800px) — מופיעה בסקשן "אודות"
- `studio-mood.jpg` — תמונת אווירה/סטודיו (600×900px) — מופיעה בסקשן "שירותים"

---

## ✏️ איך לערוך טקסט

### שמכם ופרטים בסיסיים
פתחו `index.html` וחפשו את ה-comments שמסומנים `✏️ EDIT`:

```html
<!-- ✏️ EDIT: Change your name here -->
דנה <span>לוי</span>
```

**שדות לעדכון ב-index.html:**
- שם (ב-nav, footer, ובמקומות נוספים)
- Eyebrow / tagline בהירו
- כותרת ראשית בהירו
- תת-כותרת בהירו
- ביוגרפיה בסקשן "אודות"
- סטטיסטיקות (פרויקטים, לקוחות, שנות ניסיון)
- פרטי קשר (WhatsApp, Email, Instagram)
- לינקים לרשתות חברתיות

### צבעים ופונטים
פתחו `css/base.css` — כל הצבעים מוגדרים בתחילת הקובץ:

```css
:root {
  --cream:  #FAFAF7;   /* רקע כללי */
  --ink:    #1A1916;   /* טקסט כהה */
  --gold:   #B8965A;   /* צבע הדגשה */
  ...
}
```

שנו את `--gold` לצבע המותג שלכם.

---

## ➕ איך להוסיף פרויקט חדש

### שלב 1: הוסיפו לנתוני הפרויקטים
פתחו `js/projects.js` והעתיקו בלוק קיים:

```javascript
"my-new-project": {
  id: "my-new-project",
  category: "מיתוג",       // קטגוריה לתצוגה
  title: "שם הפרויקט",
  client: "שם הלקוח",
  year: "2025",
  scope: "מיתוג מלא",
  duration: "4 שבועות",
  description: "תיאור הפרויקט בעברית...",
  coverImage: "images/projects/my-new-project-cover.jpg",
  gallery: [
    { src: "images/projects/my-new-project-1.jpg", wide: true  },
    { src: "images/projects/my-new-project-2.jpg", wide: false },
    { src: "images/projects/my-new-project-3.jpg", wide: false },
  ]
},
```

### שלב 2: הוסיפו לגריד הפורטפוליו
פתחו `index.html` וחפשו `<div class="portfolio-grid"`.  
הוסיפו:

```html
<div class="p-item" data-cat="מיתוג" data-project="my-new-project">
  <img src="images/projects/my-new-project-cover.jpg" alt="שם הפרויקט" class="cover">
  <div class="p-overlay">
    <p class="p-cat">מיתוג</p>
    <p class="p-title">שם הפרויקט</p>
  </div>
</div>
```

**ערכי data-cat לפילטר:**
- `מיתוג` — מיתוג
- `פרינט` — פרינט
- `אריזות` — אריזות
- `מודעות` — מודעות וקמפיינים
- `שיווקי` — עיצוב שיווקי
- `מיוחד` — פרויקטים מיוחדים

### שלב 3: הוסיפו תמונות
הכניסו את תמונות הפרויקט לתיקייה `images/projects/`.

---

## 🚀 איך לפרוס את האתר

### אפשרות 1 — Netlify (הכי קל, חינם)
1. כנסו ל-[netlify.com](https://netlify.com)
2. גררו את תיקיית `dana-levi-portfolio` לאזור ה-Deploy
3. האתר עלה — תקבלו קישור מיידית
4. ניתן לחבר דומיין אישי בהגדרות

### אפשרות 2 — GitHub Pages (חינם)
1. פתחו חשבון GitHub
2. צרו repository חדש
3. העלו את כל הקבצים
4. הפעילו Pages בהגדרות (Settings → Pages → main branch)

### אפשרות 3 — Hostinger / Wix Velo / כל hosting
1. העלו את כל הקבצים דרך FTP / cPanel File Manager
2. ודאו ש-`index.html` נמצא בתיקיית השורש (public_html)

### אפשרות 4 — הפעלה מקומית
פתחו את `index.html` ישירות בדפדפן (Chrome / Firefox / Safari).  
**הערה:** בגלל הגבלות אבטחה של דפדפנים, אם תמונות לא נטענות — השתמשו ב-VS Code עם תוסף "Live Server".

---

## 📧 חיבור טופס יצירת קשר

פתחו `js/main.js` ומצאו את הקטע:
```javascript
// ✏️ INTEGRATE: Replace this block with your form backend.
```

**Formspree (הכי פשוט — חינם ל-50 הודעות/חודש):**
1. הירשמו ב-[formspree.io](https://formspree.io)
2. צרו form חדש
3. החליפו את הקוד ב:
```javascript
const data = new FormData(form);
fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  body: data,
  headers: { 'Accept': 'application/json' }
}).then(() => {
  form.reset();
  success.classList.add('show');
});
```

---

## 🎨 טיפים לעריכה מהירה

| רוצים לשנות | פתחו |
|------------|------|
| צבעים ופונטים | `css/base.css` → `:root` |
| גדלי טקסט | `css/home.css` / `css/portfolio.css` |
| מהירות אנימציות | `css/base.css` → `.reveal` |
| פרטי יצירת קשר | `index.html` → חפשו `contact-method` |
| פרויקטים ותיאורים | `js/projects.js` |
| הוספת פרויקט לגריד | `index.html` → חפשו `portfolio-grid` |
| שם + לוגו | `index.html` → חפשו `nav-logo` |

---

## 📞 צריכים עזרה?

האתר בנוי עם HTML/CSS/JS נקי ומודולרי.  
כל קובץ CSS מתייחס לחלק ספציפי באתר.  
כל קובץ JS מטפל בפונקציונליות ספציפית.  
הפרויקטים מוגדרים בנפרד ב-`js/projects.js` ולא מפוזרים בקוד.

---

*נבנה עם ♥ עבור דנה לוי עיצוב גרפי*
