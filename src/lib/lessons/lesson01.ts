import { Lesson } from "../types";

const lesson01: Lesson = {
  id: "l01-cognates-sounds",
  order: 1,
  title: "Ya sabes más español de lo que piensas",
  titleEn: "You already know more Spanish than you think",
  estimatedMinutes: 12,
  goal: "Read Spanish words aloud with the right sounds, and instantly recognize hundreds of words you already know via English cognates.",
  newVocab: [
    { es: "nación", en: "nation" },
    { es: "información", en: "information" },
    { es: "ciudad", en: "city" },
    { es: "universidad", en: "university" },
    { es: "famoso", en: "famous" },
    { es: "curioso", en: "curious" },
    { es: "rápidamente", en: "rapidly" },
    { es: "posible", en: "possible" },
  ],
  sections: [
    {
      id: "s1-why-this-matters",
      heading: "למה זה עובד",
      body: [
        "ספרדית ואנגלית חולקות אלפי מילים עם אותו שורש לטיני. זה אומר שאתה לא מתחיל מאפס - אתה מתחיל עם אוצר מילים פסיבי ענק, רק צריך ללמוד לזהות אותו.",
        "השיטה כאן היא לא לשנן רשימות מילים, אלא ללמוד כמה 'כללי המרה' פשוטים שהופכים מילה באנגלית למילה בספרדית - וברגע שהכלל נכנס לך לראש, הוא עובד על מאות מילים בבת אחת.",
      ],
      exercises: [
        {
          type: "deduce",
          id: "d1",
          prompt:
            "תסתכל על שלושת הזוגות האלה ונסה לנסח לעצמך כלל:\nnation → nación\ninformation → información\neducation → educación\nמה הדפוס?",
          reveal:
            "הדפוס: מילים שמסתיימות באנגלית ב -tion הופכות בספרדית ל -ción. נסה עכשיו: 'attention' → 'atención', 'situation' → 'situación'. זה עובד כמעט תמיד.",
        },
      ],
    },
    {
      id: "s2-patterns",
      heading: "עוד שלושה דפוסים שימושיים",
      body: [
        "-ty (באנגלית) → -dad (בספרדית): city → ciudad, university → universidad, reality → realidad.",
        "-ous → -oso/-osa: famous → famoso, curious → curioso, delicious → delicioso.",
        "-ly → -mente: rapidly → rápidamente, easily → fácilmente, normally → normalmente. (שימו לב: באנגלית זה מתווסף לתואר, בספרדית גם - לצורת הנקבה של התואר).",
      ],
      exercises: [
        {
          type: "multiple-choice",
          id: "mc1",
          prompt: "איך אומרים 'possibility' בספרדית, לפי הדפוס של -ty → -dad?",
          options: ["posibilidad", "posibilitad", "posibilidaty", "posibildad"],
          correctIndex: 0,
          explanation:
            "posibilidad - 'possibility' → 'posibilidad'. שימו לב שלפעמים יש שינוי קטן קודם (possibil-ity → posibil-idad) אבל הדפוס הכללי עדיין עוזר לזהות ולנחש.",
        },
        {
          type: "multiple-choice",
          id: "mc2",
          prompt: "מה הכי סביר שפירושו 'curiosamente'?",
          options: ["curiously", "curiosity", "curious person", "to be curious"],
          correctIndex: 0,
          explanation:
            "curiosamente = curiously. זה שילוב של curioso (curious) + ה-mente (-ly), עם הצורה הנקבית curiosa.",
        },
      ],
    },
    {
      id: "s3-sounds",
      heading: "כללי הגייה בסיסיים",
      body: [
        "בספרדית כל תנועה נהגית תמיד אותו דבר, ללא קשר למילה: a כמו 'אה', e כמו 'אה' קצר-סגור (כמו 'אֶ'), i כמו 'אי', o כמו 'אוֹ', u כמו 'אוּ'. אין את החוסר-העקביות של האנגלית.",
        "אות ה-j נהגית כמו 'ח' גרונית (jamón נשמע כמו 'חאמון'). האות h תמיד שותקת (hola נשמע 'אולה'). ll נהגית בדרך כלל כמו 'י' (llamo נשמע 'יאמו'). ñ נהגית כמו 'ני' רך (español נשמע 'אספניול').",
      ],
      exercises: [
        {
          type: "multiple-choice",
          id: "mc3",
          prompt: "איך נשמעת המילה 'información' בקירוב?",
          options: [
            "אינפורמסיון",
            "אינפורמאסיון (עם 'אה' בסוף, לא 'אֶה')",
            "אינפורמיישן",
            "אינפורמסיוֹן עם j גרונית",
          ],
          correctIndex: 1,
          explanation:
            "התנועות נשמעות תמיד אותו דבר: a='אה', o='אוֹ'. אין דיפתונגים אנגליים כמו 'שן' (-tion נשמע shon באנגלית) - בספרדית ción נשמע פשוט 'סיון'.",
        },
      ],
    },
  ],
  unlocksForChat: [
    "cognate recognition (no new grammar yet)",
    "basic pronunciation of vowels, j, h, ll, ñ",
  ],
};

export default lesson01;
