import { Lesson } from "../types";

const lesson06: Lesson = {
  id: "l06-irregulars",
  order: 6,
  title: "Tengo, quiero, puedo, voy (פעלים חריגים חיוניים)",
  titleEn: "High-frequency irregulars: tener, querer, poder, ir",
  estimatedMinutes: 14,
  goal: "Use the four most useful irregular verbs to express having, wanting, ability, and near-future plans.",
  newVocab: [
    { es: "tener", en: "to have" },
    { es: "querer", en: "to want" },
    { es: "poder", en: "to be able to / can" },
    { es: "ir", en: "to go" },
    { es: "tengo ... años", en: "I am ... years old (lit: I have ... years)" },
    { es: "tengo hambre / sed", en: "I'm hungry / thirsty (lit: I have hunger/thirst)" },
    { es: "ir + a + infinitivo", en: "going to (do something) - near future" },
  ],
  sections: [
    {
      id: "s1-tener",
      heading: "TENER - הפועל הכי שימושי שיש",
      body: [
        "tener = 'יש לי' (מילולית: 'אני מחזיק'). נטייה: tengo, tienes, tiene, tenemos, tenéis, tienen.",
        "שימוש מיוחד וחשוב: בספרדית אומרים גיל, רעב, צמא וקור/חום עם tener, לא עם ser/estar! 'Tengo 30 años' (יש לי 30 שנים = אני בן 30). 'Tengo hambre' (יש לי רעב = אני רעב). זה שונה לגמרי מאנגלית ומעברית, וזו טעות נפוצה אצל לומדים.",
      ],
      exercises: [
        {
          type: "multiple-choice",
          id: "mc1",
          prompt: "איך אומרים 'I'm hungry' נכון בספרדית?",
          options: ["Tengo hambre", "Estoy hambre", "Soy hambriento hambre", "Tengo hambriento"],
          correctIndex: 0,
          explanation: "Tengo hambre - מילולית 'יש לי רעב'. זה דפוס קבוע לתחושות פיזיות כאלה.",
        },
      ],
    },
    {
      id: "s2-querer-poder",
      heading: "QUERER ו-PODER",
      body: [
        "querer = לרצות: quiero, quieres, quiere, queremos, queréis, quieren.",
        "poder = יכול: puedo, puedes, puede, podemos, podéis, pueden.",
        "שים לב לדפוס: ב-querer וב-poder, התנועה באמצע השורש משתנה (e→ie, o→ue) בכל הצורות חוץ מ-nosotros/vosotros. זה נקרא 'פועל עם שינוי גזע' (stem-changing) - נפוץ מאוד.",
      ],
      exercises: [
        {
          type: "deduce",
          id: "d1",
          prompt:
            "quiero, quieres, quiere... queremos, queréis, quieren - למה פתאום אין 'ie' ב-queremos/queréis?",
          reveal:
            "זה דפוס קבוע בפעלי שינוי-גזע: השינוי (e→ie או o→ue) קורה רק כשההברה מוטעמת, וב-nosotros/vosotros ההטעמה זזה לסיומת, אז השורש נשאר רגיל. puedo/puedes/puede/pueden משתנים, אבל podemos/podéis לא.",
        },
        {
          type: "fill-blank",
          id: "fb1",
          prompt: "השלם: '¿___ hablar español?' (אתה יכול לדבר ספרדית?)",
          sentenceParts: ["¿", " hablar español?"],
          acceptableAnswers: ["puedes"],
          hint: "poder, גוף שני יחיד",
          explanation: "¿Puedes hablar español?",
        },
      ],
    },
    {
      id: "s3-ir-futuro",
      heading: "IR + a + פועל = עתיד קרוב",
      body: [
        "ir = ללכת: voy, vas, va, vamos, vais, van.",
        "אחד השימושים הכי חשובים של ir הוא לבנות 'עתיד קרוב', בדיוק כמו 'going to' באנגלית: ir + a + infinitivo. 'Voy a estudiar español' (אני הולך ללמוד ספרדית / אני עומד ללמוד ספרדית).",
      ],
      exercises: [
        {
          type: "multiple-choice",
          id: "mc2",
          prompt: "'אנחנו הולכים לאכול' - עתיד קרוב עם ir",
          options: ["Vamos a comer", "Vamos comer", "Vamos a como", "Vamos que comer"],
          correctIndex: 0,
          explanation: "Vamos a comer. חובה לשים 'a' בין ir לבין הפועל במקור (infinitivo).",
        },
        {
          type: "production",
          id: "p1",
          prompt:
            "כתוב משפט עם tener (גיל שלך), משפט עם querer (משהו שאתה רוצה ללמוד), ומשפט עם ir+a (משהו שאתה הולך לעשות השבוע).",
          sampleAnswers: [
            "Tengo 35 años.",
            "Quiero aprender español.",
            "Voy a practicar todos los días.",
          ],
          checklistHints: [
            "השתמשת ב-tengo (לא soy/estoy) לגיל?",
            "שמת 'a' אחרי ir לפני הפועל השני?",
          ],
        },
      ],
    },
  ],
  unlocksForChat: [
    "tener fully conjugated + idioms (age, hunger, thirst)",
    "querer and poder (stem-changing verbs)",
    "ir conjugated + near-future 'ir + a + infinitive'",
  ],
};

export default lesson06;
