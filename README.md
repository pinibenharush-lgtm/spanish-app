# Español en 15 minutos

פלטפורמה ללימוד ספרדית עצמאית - שיעורים יומיים קצרים (10-15 דקות) בשיטה דדוקטיבית
(בהשראת Language Transfer / Thinking Method), עם תרגול שיחה חופשי מול LLM לאחר שלומדים
את החומר הבסיסי.

## מה יש כאן

- **מנוע שיעורים** (`src/components/LessonEngine.tsx`) - מציג שיעור לפי חלקים, עם הסברים
  והיגיון דדוקטיבי ("תנחש את הכלל לפני שנגלה לך אותו"), ותרגילים מסוגים שונים: רב-ברירה,
  השלמת משפט, תרגיל חשיבה (deduce), ותרגיל production חופשי.
- **8 שיעורי פתיחה** (`src/lib/lessons/lesson01.ts` עד `lesson08.ts`) - מקוגניטים והגייה,
  דרך ser/estar, שלילה ושאלות, פעלים סדירים וחריגים, מגדר והתאמה, ועד שיעור אינטגרציה
  עם שיחת היכרות מלאה. כל התוכן קיים בעברית ובאנגלית (מתחלף עם כפתור השפה בפינה).
- **מעקב התקדמות** - כשלא מחוברים, נשמר רק ב-localStorage בדפדפן (guest mode). כשיש
  חשבון (ראה למטה), ההתקדמות נשמרת ב-DB ונגישה מכל מכשיר.
- **חשבונות משתמש** (`src/auth.ts`, `/login`, `/register`) - שם משתמש + סיסמה (NextAuth),
  כך שכל אחד רואה רק את ההתקדמות שלו ואף אחד לא דורס אחר.
- **תרגול שיחה עם AI** (`src/components/ChatWindow.tsx` + `src/app/api/chat/route.ts`) -
  צ'אט עם מודל שפה (Anthropic Claude או OpenAI GPT, לבחירתך) שמוגבל לאוצר המילים
  והדקדוק שכבר למדת, עם תיקונים עדינים ותרגום בשפה שבחרת (עברית/אנגלית).
- **הגייה קולית** (`src/components/SpeakButton.tsx`) - כפתור 🔊 ליד משפטים בספרדית
  (באפשרויות רב-ברירה, תשובות נכונות, דוגמאות, והודעות ה-AI בצ'אט) שמשמיע אותם
  בקול, באמצעות ה-Text-to-Speech המובנה של הדפדפן (Web Speech API). חינמי ולא דורש
  מפתח API, אבל איכות הקול תלויה בדפדפן/מערכת ההפעלה שלך.

## הרצה מקומית

```bash
npm install
npm run dev
```

האפליקציה תרוץ בכתובת http://localhost:3000. ללא הגדרת DB (ראה למטה) האפליקציה
עדיין עובדת במצב guest (localStorage) - חשבונות משתמש פשוט לא יעבדו עד שתחבר DB.

## הגדרת חשבונות משתמש (Neon Postgres)

כדי שההרשמה/התחברות יעבדו (ב-production או מקומית), צריך Postgres מחובר:

1. **ב-Vercel**: בדף הפרויקט → Storage → Create Database → Neon (Postgres).
   זה מוסיף אוטומטית את משתני הסביבה `DATABASE_URL` ו-`DATABASE_URL_UNPOOLED` לפרויקט
   ומחבר אותו ישירות (אין צורך להעתיק כלום ידנית).
2. **AUTH_SECRET**: צור מחרוזת אקראית (לדוגמה `openssl rand -base64 32`) והוסף אותה
   כמשתנה סביבה בשם `AUTH_SECRET` בהגדרות הפרויקט ב-Vercel (Settings → Environment
   Variables). בלעדיה ה-sessions לא יעבדו.
3. לאחר שהמשתנים מוגדרים, עשה **Redeploy** לפרויקט (משתני סביבה חדשים לא חלים על
   deployment שכבר רץ).
4. הסכמה (`prisma/schema.prisma`) נוצרת אוטומטית בזמן ה-build (`npm run build` מריץ
   קודם `prisma generate`), אבל עדיין צריך ליצור את הטבלאות עצמן ב-DB בפעם הראשונה -
   הדרך הכי פשוטה היא להריץ פעם אחת מקומית, עם `.env.local` שמצביע ל-DB
   (מעתיקים את הערכים מ-Vercel → Storage → ה-DB שלך → לשונית `.env.local`):
   ```bash
   npx prisma db push
   ```
   זה יוצר את הטבלאות `User` ו-`LessonProgress` ב-DB בלי לשנות קוד.

לפיתוח מקומי, אפשר גם להעתיק `.env.example` ל-`.env.local` ולמלא את הערכים משם.

**הערת אבטחה**: מפתחות ה-AI (Anthropic/OpenAI) **לא** קשורים ל-Postgres הזה בכלל -
הם תמיד נשארים רק בדפדפן שלך (localStorage), ראה בהמשך.

## הגדרת ה-AI לתרגול שיחה

כדי שתרגול השיחה יעבוד, תצטרך מפתח API משלך:

- **Anthropic (Claude)**: קבל מפתח ב-https://console.anthropic.com/settings/keys
- **OpenAI (GPT)**: קבל מפתח ב-https://platform.openai.com/api-keys

בעמוד `/chat`, לחץ על "הגדרות API", בחר ספק, והדבק את המפתח. המפתח נשמר רק
ב-localStorage של הדפדפן שלך ונשלח ישירות מה-backend של האפליקציה (route.ts)
לספק שבחרת - הוא לא נשמר בשום מקום אחר, לא ב-DB ולא חשוף ל-frontend של שום אתר אחר.

**שים לב**: שיחה עם LLM עולה כסף לפי שימוש (usage-based), לפי תעריפי הספק שבחרת.
המודלים שנבחרו כברירת מחדל (`claude-haiku-4-5` / `gpt-6-luna`) הם מהזולים שיש. אם
בעתיד תקבלו שגיאת "model not found" - סימן שהספק הוציא את המודל משימוש (כמו שקרה
עם `claude-3-5-haiku-20241022` ו-`gpt-4o-mini` הקודמים); אפשר לבדוק את המודלים
הפעילים הנוכחיים במסמכי Anthropic/OpenAI ולעדכן את ברירת המחדל ב-
`src/app/api/chat/route.ts` (אין כרגע אפשרות לבחור מודל מתוך האפליקציה עצמה,
רק ספק).

## מבנה הפרויקט

```
src/
  app/
    page.tsx                 - דף הבית / דשבורד
    lessons/[lessonId]/      - עמוד שיעור בודד
    chat/                    - עמוד תרגול שיחה
    login/, register/       - עמודי התחברות/הרשמה
    api/chat/route.ts        - ה-backend שקורא ל-LLM
    api/auth/[...nextauth]/  - NextAuth handlers
    api/auth/register/       - הרשמת משתמש חדש
    api/progress/             - GET/POST התקדמות (לפי משתמש מחובר)
  components/
    Dashboard.tsx            - דשבורד עם רצף, התקדמות, רשימת שיעורים
    LessonEngine.tsx          - מציג שיעור ומנהל את הזרימה בין חלקים
    ExerciseCard.tsx          - רינדור של כל סוגי התרגילים
    ChatWindow.tsx            - ממשק הצ'אט + מודל הגדרות API
    AuthWidget.tsx             - כפתור התחברות/התנתקות בכל עמוד
    LocaleToggle.tsx           - כפתור מעבר עברית/אנגלית
  lib/
    types.ts                 - כל הטיפוסים (Lesson, Exercise, Progress...)
    lessons/                 - תוכן 8 השיעורים (עברית+אנגלית) + aggregator
    progress.ts               - לוגיקת localStorage (guest mode)
    useProgress.ts             - hook מאוחד: DB כשמחוברים, localStorage כשלא
    streakUtils.ts              - חישוב רצף ימים (משותף לשני המקורות)
    i18n.tsx                  - תשתית השפות (עברית/אנגלית)
    chatTypes.ts              - טיפוסים לצ'אט
  auth.ts                     - הגדרת NextAuth (credentials provider)
prisma/schema.prisma          - סכמת ה-DB (User, LessonProgress)
```

## להרחבה עתידית (רעיונות)

- להוסיף עוד שיעורים (פשוט ליצור `lesson09.ts` וכו' ולהוסיף ל-`lessons/index.ts`)
- ספיישד-ריפיטישן (spaced repetition) על אוצר המילים שכבר נלמד
- הקלטת הגייה של המשתמש ובדיקה מול speech-to-text (יש רק השמעה כרגע, לא הקלטה/בדיקה)
- איפוס סיסמה (כרגע אין flow לשכחתי-סיסמה)
