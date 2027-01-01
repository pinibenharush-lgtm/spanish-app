import { Lesson } from "../types";

const lesson04: Lesson = {
  id: "l04-negation-questions",
  order: 4,
  title: {
    he: "No... / ¿Qué? (שלילה ושאלות)",
    en: "No... / ¿Qué? (Negation and questions)",
  },
  estimatedMinutes: 11,
  goal: {
    he: "הפוך כל משפט לשלילי, ושאל שאלות בסיסיות עם qué, quién, cómo, dónde, cuándo, por qué, cuánto.",
    en: "Turn any sentence negative, and ask basic questions using qué, quién, cómo, dónde, cuándo, por qué, cuánto.",
  },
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
      heading: { he: "שלילה - הכי פשוט שיש", en: "Negation - as simple as it gets" },
      body: {
        he: [
          "בספרדית, כדי לשלול משפט פשוט שמים 'no' *לפני* הפועל. זהו. אין פה 'don't/doesn't' כמו באנגלית, אין שינוי בנטיית הפועל.",
          "'Soy de Israel' → 'No soy de Israel'. 'Estoy cansado' → 'No estoy cansado'. זה עובד תמיד, על כל פועל.",
        ],
        en: [
          "In Spanish, to negate a simple sentence you just put 'no' *before* the verb. That's it. There's no 'don't/doesn't' like in English, no change to the verb conjugation.",
          "'Soy de Israel' → 'No soy de Israel'. 'Estoy cansado' → 'No estoy cansado'. This always works, with any verb.",
        ],
      },
      exercises: [
        {
          type: "fill-blank",
          id: "fb1",
          prompt: {
            he: "הפוך לשלילה: 'Ella es doctora.' → 'Ella ___ es doctora.'",
            en: "Make it negative: 'Ella es doctora.' → 'Ella ___ es doctora.'",
          },
          sentenceParts: ["Ella ", " es doctora."],
          acceptableAnswers: ["no"],
          hint: { he: "רק מילה אחת לפני הפועל", en: "just one word before the verb" },
          explanation: { he: "Ella no es doctora.", en: "Ella no es doctora." },
        },
      ],
    },
    {
      id: "s2-question-words",
      heading: { he: "מילות שאלה", en: "Question words" },
      body: {
        he: [
          "qué = מה (¿Qué es esto? - מה זה?). quién = מי (¿Quién es ella? - מי היא?). cómo = איך (¿Cómo estás? - איך אתה מרגיש?). dónde = איפה (¿Dónde estás? - איפה אתה?). cuándo = מתי. por qué = למה (שימו לב: שתי מילים, לעומת 'porque' - 'כי', מילה אחת - זה בלבול נפוץ). cuánto/cuánta = כמה.",
          "שימו לב לסימן השאלה ההפוך בתחילת המשפט (¿) - זה ייחודי לספרדית ועוזר לקורא לדעת מראש שמגיעה שאלה.",
        ],
        en: [
          "qué = what (¿Qué es esto? - What is this?). quién = who (¿Quién es ella? - Who is she?). cómo = how (¿Cómo estás? - How are you?). dónde = where (¿Dónde estás? - Where are you?). cuándo = when. por qué = why (note: two words, versus 'porque' - 'because', one word - a common mix-up). cuánto/cuánta = how much.",
          "Notice the inverted question mark at the start of the sentence (¿) - this is unique to Spanish and lets the reader know in advance that a question is coming.",
        ],
      },
      exercises: [
        {
          type: "deduce",
          id: "d1",
          prompt: {
            he: "¿Cómo estás? = איך אתה? / ¿Dónde estás? = איפה אתה? - שים לב למבנה: מילת-שאלה + פועל + (נושא, לרוב מושמט). מה יהיה 'מתי אתה?' (כלומר: מתי אתה מגיע/פנוי)?",
            en: "¿Cómo estás? = how are you? / ¿Dónde estás? = where are you? - notice the structure: question word + verb + (subject, usually dropped). What would 'when are you?' be (meaning: when do you arrive/are you free)?",
          },
          reveal: {
            he: "¿Cuándo estás...? - אותו מבנה בדיוק: מילת שאלה + הפועל המצומד. זה העיקרון הכללי: מילת השאלה תמיד באה ראשונה, ואז הפועל.",
            en: "¿Cuándo estás...? - exactly the same structure: question word + conjugated verb. This is the general principle: the question word always comes first, then the verb.",
          },
        },
      ],
    },
    {
      id: "s3-practice",
      heading: { he: "תרגול", en: "Practice" },
      body: { he: [], en: [] },
      exercises: [
        {
          type: "multiple-choice",
          id: "mc1",
          prompt: {
            he: "איך שואלים 'Where are you from?' (מאיפה אתה - מוצא)",
            en: "How do you ask 'Where are you from?' (origin)",
          },
          options: ["¿De dónde eres?", "¿Dónde estás?", "¿Qué eres?", "¿Cuándo eres?"],
          correctIndex: 0,
          explanation: {
            he: "¿De dónde eres? - מוצא משתמש ב-ser (קבוע), עם 'de' (מ-) לפני dónde. ¿Dónde estás? היא שאלה שונה - 'איפה אתה נמצא עכשיו' (מיקום, estar).",
            en: "¿De dónde eres? - origin uses ser (permanent), with 'de' (from) before dónde. ¿Dónde estás? is a different question - 'where are you right now' (location, estar).",
          },
        },
        {
          type: "production",
          id: "p1",
          prompt: {
            he: "כתוב שאלה עם 'por qué' ותשובה שלילית עם 'no'. לדוגמה: שאל למה מישהו עייף, וענה שאתה לא עייף.",
            en: "Write a question with 'por qué' and a negative answer with 'no'. For example: ask why someone is tired, and answer that you're not tired.",
          },
          sampleAnswers: ["¿Por qué estás cansado?", "No estoy cansado, estoy bien."],
          checklistHints: [
            { he: "השתמשת ב-¿...? משני הצדדים?", en: "Did you use ¿...? on both ends?" },
            { he: "ה-no הופיע לפני הפועל?", en: "Did 'no' appear before the verb?" },
          ],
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
