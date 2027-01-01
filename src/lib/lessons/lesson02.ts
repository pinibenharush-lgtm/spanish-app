import { Lesson } from "../types";

const lesson02: Lesson = {
  id: "l02-ser",
  order: 2,
  title: "Yo soy... (SER למאפיינים קבועים)",
  titleEn: "Pronouns and the verb SER (permanent identity)",
  estimatedMinutes: 13,
  goal: "Say who you are, where you're from, and what you're like, using SER correctly.",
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
      heading: "כינויי גוף",
      body: [
        "yo = אני. tú = אתה/את (לא פורמלי). él/ella = הוא/היא. usted = אתה/את (פורמלי, מדברים בגוף שלישי). nosotros = אנחנו. ellos/ellas = הם/הן. ustedes = אתם (פורמלי/רבים, בספרדית אמריקה-לטינית זה גם הרבים הרגיל).",
        "נקודה חשובה: בספרדית בדרך כלל *משמיטים* את כינוי הגוף, כי סוף הפועל כבר אומר מי עושה את הפעולה. אז 'soy de Israel' מספיק - אין צורך לומר 'yo soy de Israel', אלא אם רוצים להדגיש.",
      ],
      exercises: [],
    },
    {
      id: "s2-ser-deduce",
      heading: "הפועל SER - תגלה את הדפוס בעצמך",
      body: [
        "הפועל 'ser' הוא אחד משני הפעלים ל'להיות' בספרדית (נלמד גם את השני, 'estar', בשיעור הבא). 'ser' משמש למאפיינים *קבועים*: זהות, מוצא, מקצוע, תכונות אופי.",
        "הנה שלוש דוגמאות: 'Yo soy Pini' (אני פיני). 'Tú eres inteligente' (אתה חכם). 'Ella es de España' (היא מספרד).",
      ],
      exercises: [
        {
          type: "deduce",
          id: "d1",
          prompt:
            "soy (אני), eres (אתה), es (הוא/היא) - האם אתה רואה פה דפוס בסיומות? מה לדעתך יהיה 'nosotros ___' (אנחנו)?",
          reveal:
            "הדפוס המלא: yo soy, tú eres, él/ella/usted es, nosotros somos, vosotros sois, ellos/ellas/ustedes son. אלה צורות לא-סדירות (לא לפי חוקי הפעלים הרגילים), אז פשוט כדאי לשנן את שש הצורות האלה - הן מהנפוצות ביותר בשפה.",
        },
      ],
    },
    {
      id: "s3-practice",
      heading: "תרגול",
      body: [
        "שימושים עיקריים של ser: זהות (soy Pini), מוצא (soy de Tel Aviv), מקצוע (soy product manager), תכונה/אופי (soy directo), ודבר קבוע אחר כמו חומר/בעלות.",
      ],
      exercises: [
        {
          type: "fill-blank",
          id: "fb1",
          prompt: "השלם: 'Nosotros ___ de Israel.' (אנחנו מישראל)",
          sentenceParts: ["Nosotros ", " de Israel."],
          acceptableAnswers: ["somos"],
          hint: "גוף ראשון רבים של ser",
          explanation: "Nosotros somos de Israel.",
        },
        {
          type: "multiple-choice",
          id: "mc1",
          prompt: "איך אומרים 'She is very curious' (תכונה קבועה, זוכרים את curiosa משיעור 1?)",
          options: ["Ella es muy curiosa", "Ella está muy curiosa", "Ella soy muy curiosa", "Ella eres muy curiosa"],
          correctIndex: 0,
          explanation:
            "Ella es muy curiosa - תכונת אופי קבועה משתמשת ב-ser, והצורה הנכונה לגוף שלישי יחיד היא 'es'.",
        },
        {
          type: "production",
          id: "p1",
          prompt:
            "כתוב משפט אחד על עצמך עם 'soy' (מי אתה/מה המקצוע שלך) ומשפט אחד עם 'Yo soy de...' (מאיפה אתה).",
          sampleAnswers: ["Yo soy Pini. Soy product manager.", "Soy de Tel Aviv, Israel."],
          checklistHints: [
            "השתמשת ב-soy בגוף ראשון?",
            "השמטת את 'yo' בהתחלה? (זה תקין גם וגם)",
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
