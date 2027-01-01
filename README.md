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
  עם שיחת היכרות מלאה.
- **מעקב התקדמות** (`src/lib/progress.ts`) - נשמר ב-localStorage בדפדפן: שיעורים שהושלמו,
  רצף ימים (streak), ציוני תרגילים.
- **תרגול שיחה עם AI** (`src/components/ChatWindow.tsx` + `src/app/api/chat/route.ts`) -
  צ'אט עם מודל שפה (Anthropic Claude או OpenAI GPT, לבחירתך) שמוגבל לאוצר המילים
  והדקדוק שכבר למדת, עם תיקונים עדינים ותרגום לאנגלית בסוגריים.

## הרצה מקומית

```bash
npm install
npm run dev
```

האפליקציה תרוץ בכתובת http://localhost:3000

## הגדרת ה-AI לתרגול שיחה

כדי שתרגול השיחה יעבוד, תצטרך מפתח API משלך:

- **Anthropic (Claude)**: קבל מפתח ב-https://console.anthropic.com/settings/keys
- **OpenAI (GPT)**: קבל מפתח ב-https://platform.openai.com/api-keys

בעמוד `/chat`, לחץ על "הגדרות API", בחר ספק, והדבק את המפתח. המפתח נשמר רק
ב-localStorage של הדפדפן שלך ונשלח ישירות מה-backend של האפליקציה (route.ts)
לספק שבחרת - הוא לא נשמר בשום מקום אחר ולא חשוף ל-frontend של שום אתר אחר.

**שים לב**: שיחה עם LLM עולה כסף לפי שימוש (usage-based), לפי תעריפי הספק שבחרת.
המודלים שנבחרו כברירת מחדל (`claude-3-5-haiku` / `gpt-4o-mini`) הם מהזולים שיש.

## מבנה הפרויקט

```
src/
  app/
    page.tsx                 - דף הבית / דשבורד
    lessons/[lessonId]/      - עמוד שיעור בודד
    chat/                    - עמוד תרגול שיחה
    api/chat/route.ts        - ה-backend שקורא ל-LLM
  components/
    Dashboard.tsx            - דשבורד עם רצף, התקדמות, רשימת שיעורים
    LessonEngine.tsx          - מציג שיעור ומנהל את הזרימה בין חלקים
    ExerciseCard.tsx          - רינדור של כל סוגי התרגילים
    ChatWindow.tsx            - ממשק הצ'אט + מודל הגדרות API
  lib/
    types.ts                 - כל הטיפוסים (Lesson, Exercise, Progress...)
    lessons/                 - תוכן 8 השיעורים + aggregator
    progress.ts               - לוגיקת localStorage להתקדמות ורצף ימים
    chatTypes.ts              - טיפוסים לצ'אט
```

## להרחבה עתידית (רעיונות)

- להוסיף עוד שיעורים (פשוט ליצור `lesson09.ts` וכו' ולהוסיף ל-`lessons/index.ts`)
- backend אמיתי / חשבון משתמש, כדי שההתקדמות תעבור בין מכשירים (כרגע רק localStorage)
- ספיישד-ריפיטישן (spaced repetition) על אוצר המילים שכבר נלמד
- הקלטת הגייה ובדיקה מול speech-to-text
