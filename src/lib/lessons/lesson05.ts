import { Lesson } from "../types";

const lesson05: Lesson = {
  id: "l05-regular-verbs",
  order: 5,
  title: "Hablo, como, vivo (פעלים סדירים בהווה)",
  titleEn: "Regular present-tense verbs: -ar, -er, -ir",
  estimatedMinutes: 14,
  goal: "Conjugate any regular verb in the present tense by recognizing its -ar/-er/-ir pattern.",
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
      heading: "שלוש משפחות פעלים",
      body: [
        "כל פועל רגיל (לא חריג) בספרדית שייך לאחת משלוש משפחות, לפי הסיומת שלו בצורת המקור (infinitive): -ar (כמו hablar - לדבר), -er (כמו comer - לאכול), -ir (כמו vivir - לחיות).",
        "זו חדשות טובות: ברגע שאתה יודע את הדפוס של משפחה אחת, אתה יודע אותו לכל פועל באותה משפחה - מאות פעלים.",
      ],
      exercises: [
        {
          type: "deduce",
          id: "d1",
          prompt:
            "hablo (אני מדבר), hablas (אתה מדבר), habla (הוא מדבר) - מה הדפוס של הסיומות כאן? (רמז: הורדנו את ה-ar מ-hablar ושמנו סיומת אחרת)",
          reveal:
            "לקחנו את השורש 'habl-' (הורדנו את ה-ar) והוספנו: -o (yo), -as (tú), -a (él/ella), -amos (nosotros), -áis (vosotros), -an (ellos). זה הדפוס המלא לכל פועל -ar רגיל.",
        },
      ],
    },
    {
      id: "s2-er-ir",
      heading: "-er ו-ir",
      body: [
        "פעלי -er (כמו comer): como, comes, come, comemos, coméis, comen. שימו לב שהתנועה המרכזית היא 'e' במקום 'a'.",
        "פעלי -ir (כמו vivir): vivo, vives, vive, vivimos, vivís, viven. כמעט זהה ל--er, ההבדל היחיד הוא ב-nosotros/vosotros: vivimos (לא vivemos), vivís (לא vivéis).",
      ],
      exercises: [
        {
          type: "fill-blank",
          id: "fb1",
          prompt: "השלם (aprender = ללמוד, פועל -er): 'Yo ___ español.' (אני לומד ספרדית)",
          sentenceParts: ["Yo ", " español."],
          acceptableAnswers: ["aprendo"],
          hint: "שורש aprend- + סיומת yo של פועל -er",
          explanation: "Yo aprendo español. (aprend- + -o)",
        },
        {
          type: "fill-blank",
          id: "fb2",
          prompt: "השלם (escribir = לכתוב, פועל -ir): 'Nosotros ___ un mensaje.' (אנחנו כותבים הודעה)",
          sentenceParts: ["Nosotros ", " un mensaje."],
          acceptableAnswers: ["escribimos"],
          hint: "שורש escrib- + סיומת nosotros של פועל -ir",
          explanation: "Nosotros escribimos un mensaje. (escrib- + -imos, לא -emos!)",
        },
      ],
    },
    {
      id: "s3-practice",
      heading: "תרגול משולב",
      body: ["עכשיו נשלב את שלוש המשפחות יחד."],
      exercises: [
        {
          type: "multiple-choice",
          id: "mc1",
          prompt: "'אתה עובד הרבה' (trabajar, פועל -ar) - איך אומרים?",
          options: ["Tú trabajas mucho", "Tú trabajo mucho", "Tú trabaja mucho", "Tú trabajamos mucho"],
          correctIndex: 0,
          explanation: "Tú trabajas mucho. (trabaj- + -as, סיומת tú של פועל -ar)",
        },
        {
          type: "production",
          id: "p1",
          prompt:
            "כתוב שלושה משפטים קצרים על היום-יום שלך, אחד לכל משפחת פעלים: משהו שאתה מדבר עליו/מדבר (hablar), משהו שאתה אוכל (comer), איפה אתה גר (vivir).",
          sampleAnswers: [
            "Hablo inglés y hebreo.",
            "Como mucha proteína.",
            "Vivo en Tel Aviv.",
          ],
          checklistHints: [
            "בדקת שהשתמשת בסיומת הנכונה לגוף ראשון (yo) בכל פועל?",
            "הורדת את ה-ar/er/ir מהשורש לפני שהוספת את הסיומת?",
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
