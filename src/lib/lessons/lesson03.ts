import { Lesson } from "../types";

const lesson03: Lesson = {
  id: "l03-estar",
  order: 3,
  title: "Estoy bien (ESTAR למצבים זמניים ומיקום)",
  titleEn: "ESTAR for temporary states and location",
  estimatedMinutes: 13,
  goal: "Describe how you feel, how things are right now, and where things/people are located.",
  newVocab: [
    { es: "estoy, estás, está, estamos, están", en: "forms of ESTAR (to be - temporary)" },
    { es: "bien / mal", en: "well / badly" },
    { es: "cansado / cansada", en: "tired" },
    { es: "aquí / allí", en: "here / there" },
    { es: "en", en: "in / at" },
  ],
  sections: [
    {
      id: "s1-why-two-verbs",
      heading: "למה יש שני פעלים ל'להיות'?",
      body: [
        "זו אחת הנקודות שהכי מבלבלות לומדים, אז בוא נפשט אותה עם כלל אחד ברור: ser = קבוע/זהות. estar = זמני/מצב/מיקום.",
        "ההבדל לא שרירותי - הוא קשור למשמעות. 'Él es aburrido' (ser) אומר 'הוא משעמם' (תכונת אופי קבועה). 'Él está aburrido' (estar) אומר 'הוא משועמם כרגע' (מצב זמני). אותה מילה, פועל שונה, משמעות שונה לגמרי.",
      ],
      exercises: [
        {
          type: "deduce",
          id: "d1",
          prompt:
            "נסה לנחש: 'La comida es buena' לעומת 'La comida está buena' - מה לדעתך ההבדל במשמעות?",
          reveal:
            "'La comida es buena' = האוכל [הזה, באופן כללי, כמנה] טוב (תכונה קבועה של המנה). 'La comida está buena' = האוכל [הארוחה הספציפית הזו, היום] טעים (מצב/תחושה ברגע הזה). דובר ספרדית ישתמש הרבה יותר ב-estar כשהוא טועם משהו ספציפי.",
        },
      ],
    },
    {
      id: "s2-conjugation",
      heading: "נטיית estar",
      body: [
        "estoy (אני), estás (אתה), está (הוא/היא/אתה פורמלי), estamos (אנחנו), estáis (אתם - ספרד), están (הם/אתן - לטינו-אמריקה ורבים פורמליים).",
        "שימו לב: הסיומות כמעט זהות לפועלי -ar רגילים, חוץ מהצורה של yo (estoy, לא 'esto').",
      ],
      exercises: [
        {
          type: "fill-blank",
          id: "fb1",
          prompt: "השלם: 'Yo ___ cansado hoy.' (אני עייף היום - זה מצב זמני!)",
          sentenceParts: ["Yo ", " cansado hoy."],
          acceptableAnswers: ["estoy"],
          hint: "עייפות זה מצב זמני → estar",
          explanation: "Yo estoy cansado hoy. (עייפות היא זמנית, אז estar, לא ser)",
        },
      ],
    },
    {
      id: "s3-location",
      heading: "מיקום תמיד לוקח estar",
      body: [
        "כלל חשוב: מיקום (איפה משהו נמצא) *תמיד* לוקח estar, גם אם המיקום הוא קבוע. 'Madrid está en España' (מדריד נמצאת בספרד) - למרות שזו עובדה קבועה, מיקום תמיד הולך עם estar.",
      ],
      exercises: [
        {
          type: "multiple-choice",
          id: "mc1",
          prompt: "'אני נמצא בתל אביב' - איזה פועל?",
          options: ["Estoy en Tel Aviv", "Soy en Tel Aviv", "Soy de Tel Aviv", "שתיהן הראשונות נכונות"],
          correctIndex: 0,
          explanation:
            "Estoy en Tel Aviv = מיקום פיזי → estar. לעומת זאת 'Soy de Tel Aviv' (אני מתל אביב, מוצא) היא נכונה אבל אומרת דבר שונה - מוצא, לא מיקום נוכחי.",
        },
        {
          type: "production",
          id: "p1",
          prompt: "כתוב: איך אתה מרגיש היום (עם estar), ואיפה אתה נמצא עכשיו (עם estar).",
          sampleAnswers: ["Estoy bien, gracias.", "Estoy en la oficina."],
          checklistHints: ["השתמשת ב-estoy ולא ב-soy?", "המצב/המיקום שתיארת באמת זמני?"],
        },
      ],
    },
    {
      id: "s4-contrast-drill",
      heading: "תרגיל ניגוד: SER או ESTAR?",
      body: [
        "עכשיו שני הפעלים ביחד - תמיד תשאל את עצמך: זה קבוע/זהות (ser) או זמני/מיקום (estar)?",
      ],
      exercises: [
        {
          type: "multiple-choice",
          id: "mc2",
          prompt: "'היא עצובה היום' (מצב רגשי רגעי) - ser או estar?",
          options: ["Ella está triste hoy", "Ella es triste hoy", "שתיהן נכונות באותה מידה", "אין מספיק מידע"],
          correctIndex: 0,
          explanation:
            "רגש רגעי = זמני = estar. 'Ella es triste' היה אומר שהיא אדם עצוב באופיו - תכונת אופי, לא מצב רגעי.",
        },
      ],
    },
  ],
  unlocksForChat: [
    "estar fully conjugated (estoy/estás/está/estamos/estáis/están)",
    "ser vs. estar contrast (permanent vs. temporary/location)",
    "describing feelings and location",
  ],
};

export default lesson03;
