/**
 * projects.js — All portfolio project data
 *
 * ✏️ HOW TO ADD A PROJECT:
 * 1. Copy one of the project objects below
 * 2. Give it a unique `id`
 * 3. Fill in the Hebrew text fields
 * 4. Add images to images/projects/
 * 5. Reference the image filenames in `coverImage` and `gallery`
 * 6. Add a matching .p-item in index.html with data-project="your-id"
 */

const PROJECTS = {

  "cafe-wardim": {
    id: "cafe-wardim",
    category: "מיתוג",
    title: "זהות מותג — קפה ורדים",
    client: "קפה ורדים, תל אביב",
    year: "2024",
    scope: "מיתוג מלא",
    duration: "6 שבועות",
    // ✏️ EDIT: Project description (2-4 sentences)
    description: "הקפה ורדים פנה אליי עם בקשה ליצור זהות ויזואלית חדשה שתשקף את האופי האלגנטי והחם של המקום. עיצבתי מערכת מיתוג מלאה הכוללת לוגו, פלטת צבעים, טיפוגרפיה, תפריטים, חומרי שיווק ועיצוב חנות קפה קטנה. התוצאה — מותג שמרגיש רגיש, מתוחכם ועדיין נגיש.",
    // ✏️ EDIT: Point to your images in images/projects/
    coverImage: "images/projects/cafe-wardim-cover.jpg",
    gallery: [
      { src: "images/projects/cafe-wardim-1.jpg", wide: true  },
      { src: "images/projects/cafe-wardim-2.jpg", wide: false },
      { src: "images/projects/cafe-wardim-3.jpg", wide: false },
      { src: "images/projects/cafe-wardim-4.jpg", wide: true  },
      { src: "images/projects/cafe-wardim-5.jpg", wide: false },
      { src: "images/projects/cafe-wardim-6.jpg", wide: false },
    ]
  },

  "maya-perfume": {
    id: "maya-perfume",
    category: "אריזות",
    title: "קולקציית בשמים — מאיה",
    client: "מאיה פרפיום",
    year: "2024",
    scope: "עיצוב אריזות",
    duration: "8 שבועות",
    description: "עיצוב מערכת אריזות מלאה לקולקציה חדשה של בשמים יוקרתיים. הפרויקט כלל עיצוב קופסאות, בקבוקי זכוכית, עטיפות מתנה וחומרי שיווק. השפה הויזואלית — צנועה, מתוחכמת ועם נגיעות זהב עדינות שמעצימות את תחושת היוקרה.",
    coverImage: "images/projects/maya-cover.jpg",
    gallery: [
      { src: "images/projects/maya-1.jpg", wide: true  },
      { src: "images/projects/maya-2.jpg", wide: false },
      { src: "images/projects/maya-3.jpg", wide: false },
      { src: "images/projects/maya-4.jpg", wide: true  },
    ]
  },

  "grasa-launch": {
    id: "grasa-launch",
    category: "עיצוב שיווקי",
    title: "קמפיין השקה — גראסה",
    client: "גראסה רסטורנט",
    year: "2023",
    scope: "עיצוב שיווקי מלא",
    duration: "4 שבועות",
    description: "קמפיין השקה מלא למסעדה חדשה בתל אביב. עיצבתי את כל חומרי הקמפיין: מודעות דיגיטליות, פוסטרים, חומרי תפריט, חבילות סושיאל מדיה ושלטי חוץ. הדגש — צילום מזון מרשים בשילוב עם טיפוגרפיה עיתונאית נקייה.",
    coverImage: "images/projects/grasa-cover.jpg",
    gallery: [
      { src: "images/projects/grasa-1.jpg", wide: true  },
      { src: "images/projects/grasa-2.jpg", wide: false },
      { src: "images/projects/grasa-3.jpg", wide: false },
      { src: "images/projects/grasa-4.jpg", wide: false },
      { src: "images/projects/grasa-5.jpg", wide: false },
    ]
  },

  "lumina-catalog": {
    id: "lumina-catalog",
    category: "פרינט",
    title: "קטלוג מוצרים — לומינה",
    client: "לומינה תאורה",
    year: "2023",
    scope: "עיצוב דפוס",
    duration: "3 שבועות",
    description: "קטלוג מוצרים יוקרתי עבור חברת תאורה מובילה. 48 עמודי עיצוב מינימליסטי שמאפשרים למוצרים לנשום ולהבריק. עיצוב הדגש על לבן, ניגודיות חדה ותמונות מוצר צלולות.",
    coverImage: "images/projects/lumina-cover.jpg",
    gallery: [
      { src: "images/projects/lumina-1.jpg", wide: true  },
      { src: "images/projects/lumina-2.jpg", wide: false },
      { src: "images/projects/lumina-3.jpg", wide: false },
    ]
  },

  "tlv-outdoor": {
    id: "tlv-outdoor",
    category: "מודעות",
    title: "קמפיין חיצוני — תל אביב",
    client: "מותג אופנה מקומי",
    year: "2023",
    scope: "מודעות חיצוניות",
    duration: "2 שבועות",
    description: "סדרת שלטי חוץ לקמפיין קיץ של מותג אופנה. 6 פורמטים שונים: בילבורד, סיטי לייט, בנר דיגיטלי, מודעת עיתון ורשתות חברתיות. שפה ויזואלית ים תיכונית, חמה ומודרנית.",
    coverImage: "images/projects/tlv-cover.jpg",
    gallery: [
      { src: "images/projects/tlv-1.jpg", wide: true  },
      { src: "images/projects/tlv-2.jpg", wide: false },
      { src: "images/projects/tlv-3.jpg", wide: false },
      { src: "images/projects/tlv-4.jpg", wide: true  },
    ]
  },

  "gala-2024": {
    id: "gala-2024",
    category: "פרויקטים מיוחדים",
    title: "עיצוב אירוע — גאלה 2024",
    client: "עמותה תרבותית",
    year: "2024",
    scope: "עיצוב אירוע מלא",
    duration: "10 שבועות",
    description: "ערב גאלה שנתי לעמותה תרבותית מובילה. עיצבתי את כל חומרי האירוע: הזמנות מוטבעות, תוכניות, שלטי כניסה, תפאורת שולחנות, מצגות ופרוגרמות. ערב חגיגי עם 400 מוזמנים ונוכחות מדיה.",
    coverImage: "images/projects/gala-cover.jpg",
    gallery: [
      { src: "images/projects/gala-1.jpg", wide: true  },
      { src: "images/projects/gala-2.jpg", wide: false },
      { src: "images/projects/gala-3.jpg", wide: false },
      { src: "images/projects/gala-4.jpg", wide: true  },
    ]
  },

  "ora-cosmetics": {
    id: "ora-cosmetics",
    category: "מיתוג",
    title: "זהות ויזואלית — אורה קוסמטיקס",
    client: "אורה קוסמטיקס",
    year: "2024",
    scope: "מיתוג + אריזות",
    duration: "12 שבועות",
    description: "מיתוג מלא מאפס לרשת קוסמטיקה ישראלית חדשה. לוגו, שפה ויזואלית, מדריך מותג, עיצוב אריזות לקו ראשון של מוצרים וחומרי שיווק לרשתות החברתיות. כניסה מרשימה לשוק הקוסמטיקה המקומי.",
    coverImage: "images/projects/ora-cover.jpg",
    gallery: [
      { src: "images/projects/ora-1.jpg", wide: true  },
      { src: "images/projects/ora-2.jpg", wide: false },
      { src: "images/projects/ora-3.jpg", wide: false },
      { src: "images/projects/ora-4.jpg", wide: false },
      { src: "images/projects/ora-5.jpg", wide: false },
    ]
  },

  "natural-garden": {
    id: "natural-garden",
    category: "אריזות",
    title: "קו מוצרים — נטורל גרדן",
    client: "נטורל גרדן",
    year: "2023",
    scope: "עיצוב אריזות",
    duration: "6 שבועות",
    description: "עיצוב קו אריזות טבעי ואורגני לחברת מוצרי טבע. פלטת ירקות-אדמה, איורים בוטניים עדינים ומרקמים נייר עשיר. הגישה — אמין, נקי, ויש בו אהבה.",
    coverImage: "images/projects/natural-garden-cover.jpg",
    gallery: [
      { src: "images/projects/natural-garden-1.jpg", wide: true  },
      { src: "images/projects/natural-garden-2.jpg", wide: false },
      { src: "images/projects/natural-garden-3.jpg", wide: false },
    ]
  }

};
