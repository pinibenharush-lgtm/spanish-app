import { Lesson } from "../types";

const lesson02: Lesson = {
  id: "l02-ser",
  order: 2,
  title: {
    he: "Yo soy... (SER למאפיינים קבועים)",
    en: "Yo soy... (SER for permanent traits)",
  },
  estimatedMinutes: 13,
  goal: {
    he: "אמור מי אתה, מאיפה אתה, ואיך אתה, באמצעות SER בצורה נכונה.",
    en: "Say who you are, where you're from, and what you're like, using SER correctly.",
  },
  newVocab: [
    { es: "yo", en: "I" },
    { es: "tú", en: "you (informal)" },
    { es: "él / ella / usted", en: "he / she / you (formal)" },
    { es: "nosotros", en: "we" },
    { es: "ellos / ellas / ustedes", en: "they / you (plural)" },
    { es: "soy, eres, es, somos, son", en: "forms of SER (to be)" },
    { es: "de", en: "from / of" },
  ],
  sections: [
    {
      id: "s1-pronouns",
      heading: { he: "כינויי גוף", en: "Personal pronouns" },
      body: {
        he: [
          "yo = אני. tú = אתה/את (לא פורמלי). él/ella = הוא/היא. usted = אתה/את (פורמלי, מדברים בגוף שלישי). nosotros = אנחנו. ellos/ellas = הם/הן. ustedes = אתם (פורמלי/רבים, בספרדית אמריקה-לטינית זה גם הרבים הרגיל).",
          "נקודה חשובה: בספרדית בדרך כלל *משמיטים* את כינוי הגוף, כי סוף הפועל כבר אומר מי עושה את הפעולה. אז 'soy de Israel' מספיק - אין צורך לומר 'yo soy de Israel', אלא אם רוצים להדגיש.",
        ],
        en: [
          "yo = I. tú = you (informal). él/ella = he/she. usted = you (formal, grammatically third person). nosotros = we. ellos/ellas = they. ustedes = you all (formal/plural; in Latin American Spanish it's also just the regular plural 'you').",
          "An important point: in Spanish you usually *drop* the pronoun, because the verb ending already tells you who's doing the action. So 'soy de Israel' is enough - no need to say 'yo soy de Israel' unless you want to emphasize it.",
        ],
      },
      exercises: [],
    },
    {
      id: "s2-ser-deduce",
      heading: { he: "הפועל SER - תגלה את הדפוס בעצמך", en: "The verb SER - discover the pattern yourself" },
      body: {
        he: [
          "הפועל 'ser' הוא אחד משני הפעלים ל'להיות' בספרדית (נלמד גם את השני, 'estar', בשיעור הבא). 'ser' משמש למאפיינים *קבועים*: זהות, מוצא, מקצוע, תכונות אופי.",
          "הנה שלוש דוגמאות: 'Yo soy Pini' (אני פיני). 'Tú eres inteligente' (אתה חכם). 'Ella es de España' (היא מספרד).",
        ],
        en: [
          "The verb 'ser' is one of two Spanish verbs meaning 'to be' (we'll learn the other, 'estar', in the next lesson). 'ser' is used for *permanent* traits: identity, origin, profession, personality.",
          "Here are three examples: 'Yo soy Pini' (I am Pini). 'Tú eres inteligente' (You are smart). 'Ella es de España' (She is from Spain).",
        ],
      },
      exercises: [
        {
          type: "deduce",
          id: "d1",
          prompt: {
            he: "soy (אני), eres (אתה), es (הוא/היא) - האם אתה רואה פה דפוס בסיומות? מה לדעתך יהיה 'nosotros ___' (אנחנו)?",
            en: "soy (I), eres (you), es (he/she) - do you see a pattern in the endings? What do you think 'nosotros ___' (we) will be?",
          },
          reveal: {
            he: "הדפוס המלא: yo soy, tú eres, él/ella/usted es, nosotros somos, vosotros sois, ellos/ellas/ustedes son. אלה צורות לא-סדירות (לא לפי חוקי הפעלים הרגילים), אז פשוט כדאי לשנן את שש הצורות האלה - הן מהנפוצות ביותר בשפה.",
            en: "The full pattern: yo soy, tú eres, él/ella/usted es, nosotros somos, vosotros sois, ellos/ellas/ustedes son. These are irregular forms (they don't follow regular verb rules), so it's worth just memorizing these six forms - they're among the most common in the language.",
          },
        },
      ],
    },
    {
      id: "s3-practice",
      heading: { he: "תרגול", en: "Practice" },
      body: {
        he: [
          "שימושים עיקריים של ser: זהות (soy Pini), מוצא (soy de Tel Aviv), מקצוע (soy product manager), תכונה/אופי (soy directo), ודבר קבוע אחר כמו חומר/בעלות.",
        ],
        en: [
          "Main uses of ser: identity (soy Pini), origin (soy de Tel Aviv), profession (soy product manager), personality trait (soy directo), and other permanent things like material/ownership.",
        ],
      },
      exercises: [
        {
          type: "fill-blank",
          id: "fb1",
          prompt: {
            he: "השלם: 'Nosotros ___ de Israel.' (אנחנו מישראל)",
            en: "Complete: 'Nosotros ___ de Israel.' (We are from Israel)",
          },
          sentenceParts: ["Nosotros ", " de Israel."],
          acceptableAnswers: ["somos"],
          hint: { he: "גוף ראשון רבים של ser", en: "first person plural of ser" },
          explanation: { he: "Nosotros somos de Israel.", en: "Nosotros somos de Israel." },
        },
        {
          type: "multiple-choice",
          id: "mc1",
          prompt: {
            he: "איך אומרים 'She is very curious' (תכונה קבועה, זוכרים את curiosa משיעור 1?)",
            en: "How do you say 'She is very curious' (a permanent trait, remember curiosa from lesson 1?)",
          },
          options: ["Ella es muy curiosa", "Ella está muy curiosa", "Ella soy muy curiosa", "Ella eres muy curiosa"],
          correctIndex: 0,
          explanation: {
            he: "Ella es muy curiosa - תכונת אופי קבועה משתמשת ב-ser, והצורה הנכונה לגוף שלישי יחיד היא 'es'.",
            en: "Ella es muy curiosa - a permanent personality trait uses ser, and the correct third-person singular form is 'es'.",
          },
        },
        {
          type: "production",
          id: "p1",
          prompt: {
            he: "כתוב משפט אחד על עצמך עם 'soy' (מי אתה/מה המקצוע שלך) ומשפט אחד עם 'Yo soy de...' (מאיפה אתה).",
            en: "Write one sentence about yourself with 'soy' (who you are / your profession) and one sentence with 'Yo soy de...' (where you're from).",
          },
          sampleAnswers: ["Yo soy Pini. Soy product manager.", "Soy de Tel Aviv, Israel."],
          checklistHints: [
            { he: "השתמשת ב-soy בגוף ראשון?", en: "Did you use soy in the first person?" },
            { he: "השמטת את 'yo' בהתחלה? (זה תקין גם וגם)", en: "Did you drop 'yo' at the start? (both ways are fine)" },
          ],
        },
      ],
    },
  ],
  unlocksForChat: [
    "pronouns: yo, tú, él/ella/usted, nosotros, ellos/ellas/ustedes",
    "ser fully conjugated (soy/eres/es/somos/sois/son)",
    "introducing yourself: name, origin, profession, characteristics",
  ],
};

export default lesson02;
