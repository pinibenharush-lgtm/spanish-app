import { Lesson } from "../types";

const lesson05: Lesson = {
  id: "l05-regular-verbs",
  order: 5,
  title: {
    he: "Hablo, como, vivo (פעלים סדירים בהווה)",
    en: "Hablo, como, vivo (Regular present-tense verbs)",
  },
  estimatedMinutes: 14,
  goal: {
    he: "נטה כל פועל רגיל בהווה על ידי זיהוי הדפוס שלו -ar/-er/-ir.",
    en: "Conjugate any regular verb in the present tense by recognizing its -ar/-er/-ir pattern.",
  },
  newVocab: [
    { es: "hablar", en: "to speak" },
    { es: "trabajar", en: "to work" },
    { es: "comer", en: "to eat" },
    { es: "aprender", en: "to learn" },
    { es: "vivir", en: "to live" },
    { es: "escribir", en: "to write" },
  ],
  sections: [
    {
      id: "s1-three-families",
      heading: { he: "שלוש משפחות פעלים", en: "Three verb families" },
      body: {
        he: [
          "כל פועל רגיל (לא חריג) בספרדית שייך לאחת משלוש משפחות, לפי הסיומת שלו בצורת המקור (infinitive): -ar (כמו hablar - לדבר), -er (כמו comer - לאכול), -ir (כמו vivir - לחיות).",
          "זו חדשות טובות: ברגע שאתה יודע את הדפוס של משפחה אחת, אתה יודע אותו לכל פועל באותה משפחה - מאות פעלים.",
        ],
        en: [
          "Every regular (non-irregular) Spanish verb belongs to one of three families, based on its infinitive ending: -ar (like hablar - to speak), -er (like comer - to eat), -ir (like vivir - to live).",
          "This is good news: once you know the pattern for one family, you know it for every verb in that family - hundreds of verbs.",
        ],
      },
      exercises: [
        {
          type: "deduce",
          id: "d1",
          prompt: {
            he: "hablo (אני מדבר), hablas (אתה מדבר), habla (הוא מדבר) - מה הדפוס של הסיומות כאן? (רמז: הורדנו את ה-ar מ-hablar ושמנו סיומת אחרת)",
            en: "hablo (I speak), hablas (you speak), habla (he speaks) - what's the pattern in these endings? (hint: we dropped the -ar from hablar and added a different ending)",
          },
          reveal: {
            he: "לקחנו את השורש 'habl-' (הורדנו את ה-ar) והוספנו: -o (yo), -as (tú), -a (él/ella), -amos (nosotros), -áis (vosotros), -an (ellos). זה הדפוס המלא לכל פועל -ar רגיל.",
            en: "We took the stem 'habl-' (dropped the -ar) and added: -o (yo), -as (tú), -a (él/ella), -amos (nosotros), -áis (vosotros), -an (ellos). This is the full pattern for any regular -ar verb.",
          },
        },
      ],
    },
    {
      id: "s2-er-ir",
      heading: { he: "-er ו-ir", en: "-er and -ir" },
      body: {
        he: [
          "פעלי -er (כמו comer): como, comes, come, comemos, coméis, comen. שימו לב שהתנועה המרכזית היא 'e' במקום 'a'.",
          "פעלי -ir (כמו vivir): vivo, vives, vive, vivimos, vivís, viven. כמעט זהה ל--er, ההבדל היחיד הוא ב-nosotros/vosotros: vivimos (לא vivemos), vivís (לא vivéis).",
        ],
        en: [
          "-er verbs (like comer): como, comes, come, comemos, coméis, comen. Notice the central vowel is 'e' instead of 'a'.",
          "-ir verbs (like vivir): vivo, vives, vive, vivimos, vivís, viven. Almost identical to -er, the only difference is in nosotros/vosotros: vivimos (not vivemos), vivís (not vivéis).",
        ],
      },
      exercises: [
        {
          type: "fill-blank",
          id: "fb1",
          prompt: {
            he: "השלם (aprender = ללמוד, פועל -er): 'Yo ___ español.' (אני לומד ספרדית)",
            en: "Complete (aprender = to learn, an -er verb): 'Yo ___ español.' (I'm learning Spanish)",
          },
          sentenceParts: ["Yo ", " español."],
          acceptableAnswers: ["aprendo"],
          hint: { he: "שורש aprend- + סיומת yo של פועל -er", en: "stem aprend- + the yo ending for an -er verb" },
          explanation: {
            he: "Yo aprendo español. (aprend- + -o)",
            en: "Yo aprendo español. (aprend- + -o)",
          },
        },
        {
          type: "fill-blank",
          id: "fb2",
          prompt: {
            he: "השלם (escribir = לכתוב, פועל -ir): 'Nosotros ___ un mensaje.' (אנחנו כותבים הודעה)",
            en: "Complete (escribir = to write, an -ir verb): 'Nosotros ___ un mensaje.' (We're writing a message)",
          },
          sentenceParts: ["Nosotros ", " un mensaje."],
          acceptableAnswers: ["escribimos"],
          hint: { he: "שורש escrib- + סיומת nosotros של פועל -ir", en: "stem escrib- + the nosotros ending for an -ir verb" },
          explanation: {
            he: "Nosotros escribimos un mensaje. (escrib- + -imos, לא -emos!)",
            en: "Nosotros escribimos un mensaje. (escrib- + -imos, not -emos!)",
          },
        },
      ],
    },
    {
      id: "s3-practice",
      heading: { he: "תרגול משולב", en: "Combined practice" },
      body: {
        he: ["עכשיו נשלב את שלוש המשפחות יחד."],
        en: ["Now let's combine all three families together."],
      },
      exercises: [
        {
          type: "multiple-choice",
          id: "mc1",
          prompt: {
            he: "'אתה עובד הרבה' (trabajar, פועל -ar) - איך אומרים?",
            en: "'You work a lot' (trabajar, an -ar verb) - how do you say it?",
          },
          options: ["Tú trabajas mucho", "Tú trabajo mucho", "Tú trabaja mucho", "Tú trabajamos mucho"],
          correctIndex: 0,
          explanation: {
            he: "Tú trabajas mucho. (trabaj- + -as, סיומת tú של פועל -ar)",
            en: "Tú trabajas mucho. (trabaj- + -as, the tú ending for an -ar verb)",
          },
        },
        {
          type: "production",
          id: "p1",
          prompt: {
            he: "כתוב שלושה משפטים קצרים על היום-יום שלך, אחד לכל משפחת פעלים: משהו שאתה מדבר עליו/מדבר (hablar), משהו שאתה אוכל (comer), איפה אתה גר (vivir).",
            en: "Write three short sentences about your daily life, one per verb family: something you speak (hablar), something you eat (comer), where you live (vivir).",
          },
          sampleAnswers: [
            "Hablo inglés y hebreo.",
            "Como mucha proteína.",
            "Vivo en Tel Aviv.",
          ],
          checklistHints: [
            { he: "בדקת שהשתמשת בסיומת הנכונה לגוף ראשון (yo) בכל פועל?", en: "Did you check you used the correct first-person (yo) ending for each verb?" },
            { he: "הורדת את ה-ar/er/ir מהשורש לפני שהוספת את הסיומת?", en: "Did you drop the -ar/-er/-ir from the stem before adding the ending?" },
          ],
        },
      ],
    },
  ],
  unlocksForChat: [
    "regular -ar/-er/-ir verbs, all persons, present tense",
    "everyday verbs: hablar, trabajar, comer, aprender, vivir, escribir",
  ],
};

export default lesson05;
