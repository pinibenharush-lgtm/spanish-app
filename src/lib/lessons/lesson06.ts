import { Lesson } from "../types";

const lesson06: Lesson = {
  id: "l06-irregulars",
  order: 6,
  title: {
    he: "Tengo, quiero, puedo, voy (פעלים חריגים חיוניים)",
    en: "Tengo, quiero, puedo, voy (Essential irregular verbs)",
  },
  estimatedMinutes: 14,
  goal: {
    he: "השתמש בארבעת הפעלים החריגים השימושיים ביותר כדי לבטא בעלות, רצון, יכולת ותוכניות לעתיד הקרוב.",
    en: "Use the four most useful irregular verbs to express having, wanting, ability, and near-future plans.",
  },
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
      heading: { he: "TENER - הפועל הכי שימושי שיש", en: "TENER - the most useful verb there is" },
      body: {
        he: [
          "tener = 'יש לי' (מילולית: 'אני מחזיק'). נטייה: tengo, tienes, tiene, tenemos, tenéis, tienen.",
          "שימוש מיוחד וחשוב: בספרדית אומרים גיל, רעב, צמא וקור/חום עם tener, לא עם ser/estar! 'Tengo 30 años' (יש לי 30 שנים = אני בן 30). 'Tengo hambre' (יש לי רעב = אני רעב). זה שונה לגמרי מאנגלית ומעברית, וזו טעות נפוצה אצל לומדים.",
        ],
        en: [
          "tener = 'to have' (literally: 'I hold'). Conjugation: tengo, tienes, tiene, tenemos, tenéis, tienen.",
          "A special and important use: in Spanish, age, hunger, thirst, and being hot/cold are expressed with tener, not with ser/estar! 'Tengo 30 años' (I have 30 years = I am 30). 'Tengo hambre' (I have hunger = I'm hungry). This is completely different from English, and a common mistake for learners.",
        ],
      },
      exercises: [
        {
          type: "multiple-choice",
          id: "mc1",
          prompt: { he: "איך אומרים 'I'm hungry' נכון בספרדית?", en: "How do you correctly say 'I'm hungry' in Spanish?" },
          options: ["Tengo hambre", "Estoy hambre", "Soy hambriento hambre", "Tengo hambriento"],
          correctIndex: 0,
          explanation: {
            he: "Tengo hambre - מילולית 'יש לי רעב'. זה דפוס קבוע לתחושות פיזיות כאלה.",
            en: "Tengo hambre - literally 'I have hunger'. This is a fixed pattern for physical sensations like this.",
          },
        },
      ],
    },
    {
      id: "s2-querer-poder",
      heading: { he: "QUERER ו-PODER", en: "QUERER and PODER" },
      body: {
        he: [
          "querer = לרצות: quiero, quieres, quiere, queremos, queréis, quieren.",
          "poder = יכול: puedo, puedes, puede, podemos, podéis, pueden.",
          "שים לב לדפוס: ב-querer וב-poder, התנועה באמצע השורש משתנה (e→ie, o→ue) בכל הצורות חוץ מ-nosotros/vosotros. זה נקרא 'פועל עם שינוי גזע' (stem-changing) - נפוץ מאוד.",
        ],
        en: [
          "querer = to want: quiero, quieres, quiere, queremos, queréis, quieren.",
          "poder = to be able to: puedo, puedes, puede, podemos, podéis, pueden.",
          "Notice the pattern: in querer and poder, the vowel in the middle of the stem changes (e→ie, o→ue) in every form except nosotros/vosotros. This is called a 'stem-changing verb' - very common.",
        ],
      },
      exercises: [
        {
          type: "deduce",
          id: "d1",
          prompt: {
            he: "quiero, quieres, quiere... queremos, queréis, quieren - למה פתאום אין 'ie' ב-queremos/queréis?",
            en: "quiero, quieres, quiere... queremos, queréis, quieren - why is there suddenly no 'ie' in queremos/queréis?",
          },
          reveal: {
            he: "זה דפוס קבוע בפעלי שינוי-גזע: השינוי (e→ie או o→ue) קורה רק כשההברה מוטעמת, וב-nosotros/vosotros ההטעמה זזה לסיומת, אז השורש נשאר רגיל. puedo/puedes/puede/pueden משתנים, אבל podemos/podéis לא.",
            en: "This is a fixed pattern in stem-changing verbs: the change (e→ie or o→ue) only happens when the syllable is stressed, and in nosotros/vosotros the stress shifts to the ending, so the stem stays regular. puedo/puedes/puede/pueden change, but podemos/podéis don't.",
          },
        },
        {
          type: "fill-blank",
          id: "fb1",
          prompt: {
            he: "השלם: '¿___ hablar español?' (אתה יכול לדבר ספרדית?)",
            en: "Complete: '¿___ hablar español?' (Can you speak Spanish?)",
          },
          sentenceParts: ["¿", " hablar español?"],
          acceptableAnswers: ["puedes"],
          hint: { he: "poder, גוף שני יחיד", en: "poder, second person singular" },
          explanation: { he: "¿Puedes hablar español?", en: "¿Puedes hablar español?" },
        },
      ],
    },
    {
      id: "s3-ir-futuro",
      heading: { he: "IR + a + פועל = עתיד קרוב", en: "IR + a + verb = near future" },
      body: {
        he: [
          "ir = ללכת: voy, vas, va, vamos, vais, van.",
          "אחד השימושים הכי חשובים של ir הוא לבנות 'עתיד קרוב', בדיוק כמו 'going to' באנגלית: ir + a + infinitivo. 'Voy a estudiar español' (אני הולך ללמוד ספרדית / אני עומד ללמוד ספרדית).",
        ],
        en: [
          "ir = to go: voy, vas, va, vamos, vais, van.",
          "One of the most important uses of ir is building the 'near future', exactly like 'going to' in English: ir + a + infinitive. 'Voy a estudiar español' (I'm going to study Spanish).",
        ],
      },
      exercises: [
        {
          type: "multiple-choice",
          id: "mc2",
          prompt: { he: "'אנחנו הולכים לאכול' - עתיד קרוב עם ir", en: "'We're going to eat' - near future with ir" },
          options: ["Vamos a comer", "Vamos comer", "Vamos a como", "Vamos que comer"],
          correctIndex: 0,
          explanation: {
            he: "Vamos a comer. חובה לשים 'a' בין ir לבין הפועל במקור (infinitivo).",
            en: "Vamos a comer. You must put 'a' between ir and the infinitive verb.",
          },
        },
        {
          type: "production",
          id: "p1",
          prompt: {
            he: "כתוב משפט עם tener (גיל שלך), משפט עם querer (משהו שאתה רוצה ללמוד), ומשפט עם ir+a (משהו שאתה הולך לעשות השבוע).",
            en: "Write a sentence with tener (your age), a sentence with querer (something you want to learn), and a sentence with ir+a (something you're going to do this week).",
          },
          sampleAnswers: [
            "Tengo 35 años.",
            "Quiero aprender español.",
            "Voy a practicar todos los días.",
          ],
          checklistHints: [
            { he: "השתמשת ב-tengo (לא soy/estoy) לגיל?", en: "Did you use tengo (not soy/estoy) for age?" },
            { he: "שמת 'a' אחרי ir לפני הפועל השני?", en: "Did you put 'a' after ir, before the second verb?" },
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
