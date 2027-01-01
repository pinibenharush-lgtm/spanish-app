import { Lesson } from "../types";

const lesson04: Lesson = {
  id: "l04-negation-questions",
  order: 4,
  title: "No... / ¿Qué? (שלילה ושאלות)",
  titleEn: "Negation and question words",
  estimatedMinutes: 11,
  goal: "Turn any sentence negative, and ask basic questions using qué, quién, cómo, dónde, cuándo, por qué, cuánto.",
  newVocab: [
    { es: "no", en: "no / not" },
    { es: "qué", en: "what" },
    { es: "quién", en: "who" },
    { es: "cómo", en: "how" },
    { es: "dónde", en: "where" },
    { es: "cuándo", en: "when" },
    { es: "por qué", en: "why" },
    { es: "cuánto / cuánta", en: "how much" },
  ],
  sections: [
    {
      id: "s1-negation",
      heading: "שלילה - הכי פשוט שיש",
      body: [
        "בספרדית, כדי לשלול משפט פשוט שמים 'no' *לפני* הפועל. זהו. אין פה 'don't/doesn't' כמו באנגלית, אין שינוי בנטיית הפועל.",
        "'Soy de Israel' → 'No soy de Israel'. 'Estoy cansado' → 'No estoy cansado'. זה עובד תמיד, על כל פועל.",
      ],
      exercises: [
        {
          type: "fill-blank",
          id: "fb1",
          prompt: "הפוך לשלילה: 'Ella es doctora.' → 'Ella ___ es doctora.'",
          sentenceParts: ["Ella ", " es doctora."],
          acceptableAnswers: ["no"],
          hint: "רק מילה אחת לפני הפועל",
          explanation: "Ella no es doctora.",
        },
      ],
    },
    {
      id: "s2-question-words",
      heading: "מילות שאלה",
      body: [
        "qué = מה (¿Qué es esto? - מה זה?). quién = מי (¿Quién es ella? - מי היא?). cómo = איך (¿Cómo estás? - איך אתה מרגיש?). dónde = איפה (¿Dónde estás? - איפה אתה?). cuándo = מתי. por qué = למה (שימו לב: שתי מילים, לעומת 'porque' - 'כי', מילה אחת - זה בלבול נפוץ). cuánto/cuánta = כמה.",
        "שימו לב לסימן השאלה ההפוך בתחילת המשפט (¿) - זה ייחודי לספרדית ועוזר לקורא לדעת מראש שמגיעה שאלה.",
      ],
      exercises: [
        {
          type: "deduce",
          id: "d1",
          prompt:
            "¿Cómo estás? = איך אתה? / ¿Dónde estás? = איפה אתה? - שים לב למבנה: מילת-שאלה + פועל + (נושא, לרוב מושמט). מה יהיה 'מתי אתה?' (כלומר: מתי אתה מגיע/פנוי)?",
          reveal:
            "¿Cuándo estás...? - אותו מבנה בדיוק: מילת שאלה + הפועל המצומד. זה העיקרון הכללי: מילת השאלה תמיד באה ראשונה, ואז הפועל.",
        },
      ],
    },
    {
      id: "s3-practice",
      heading: "תרגול",
      body: [],
      exercises: [
        {
          type: "multiple-choice",
          id: "mc1",
          prompt: "איך שואלים 'Where are you from?' (מאיפה אתה - מוצא)",
          options: ["¿De dónde eres?", "¿Dónde estás?", "¿Qué eres?", "¿Cuándo eres?"],
          correctIndex: 0,
          explanation:
            "¿De dónde eres? - מוצא משתמש ב-ser (קבוע), עם 'de' (מ-) לפני dónde. ¿Dónde estás? היא שאלה שונה - 'איפה אתה נמצא עכשיו' (מיקום, estar).",
        },
        {
          type: "production",
          id: "p1",
          prompt:
            "כתוב שאלה עם 'por qué' ותשובה שלילית עם 'no'. לדוגמה: שאל למה מישהו עייף, וענה שאתה לא עייף.",
          sampleAnswers: ["¿Por qué estás cansado?", "No estoy cansado, estoy bien."],
          checklistHints: ["השתמשת ב-¿...? משני הצדדים?", "ה-no הופיע לפני הפועל?"],
        },
      ],
    },
  ],
  unlocksForChat: [
    "negation with 'no'",
    "question words: qué, quién, cómo, dónde, cuándo, por qué, cuánto",
    "inverted question marks ¿...?",
  ],
};

export default lesson04;
