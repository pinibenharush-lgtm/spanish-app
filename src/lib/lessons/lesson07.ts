import { Lesson } from "../types";

const lesson07: Lesson = {
  id: "l07-gender-articles",
  order: 7,
  title: {
    he: "El, la, los, las (מגדר והתאמה)",
    en: "El, la, los, las (Gender and agreement)",
  },
  estimatedMinutes: 12,
  goal: {
    he: "התאם נכון תוויות ותארים למגדר ולמספר של שם העצם.",
    en: "Correctly match articles and adjectives to the gender and number of a noun.",
  },
  newVocab: [
    { es: "el / la", en: "the (masc./fem. singular)" },
    { es: "los / las", en: "the (masc./fem. plural)" },
    { es: "un / una", en: "a / an (masc./fem.)" },
    { es: "bueno / buena / buenos / buenas", en: "good (agreement example)" },
  ],
  sections: [
    {
      id: "s1-gender-pattern",
      heading: { he: "מגדר: לא שרירותי כמו שזה נראה", en: "Gender: not as arbitrary as it looks" },
      body: {
        he: [
          "בספרדית לכל שם עצם יש מגדר - זכר או נקבה - גם לחפצים (לא רק לאנשים). זה נשמע מוזר, אבל יש דפוס שעוזר לנחש נכון ברוב המקרים.",
          "כלל-אצבע: מילים שמסתיימות ב-o הן לרוב זכר (el libro - הספר, el dinero - הכסף). מילים שמסתיימות ב-a הן לרוב נקבה (la mesa - השולחן, la casa - הבית). יש חריגים (el día - היום, זכר למרות ה-a), אבל הכלל נכון ברוב המקרים.",
        ],
        en: [
          "In Spanish, every noun has a gender - masculine or feminine - even for objects (not just people). This sounds strange, but there's a pattern that helps you guess correctly most of the time.",
          "Rule of thumb: words ending in -o are usually masculine (el libro - the book, el dinero - the money). Words ending in -a are usually feminine (la mesa - the table, la casa - the house). There are exceptions (el día - the day, masculine despite the -a), but the rule holds most of the time.",
        ],
      },
      exercises: [
        {
          type: "deduce",
          id: "d1",
          prompt: {
            he: "el libro, el dinero, el teléfono - ו: la mesa, la casa, la ventana - אתה רואה את הדפוס?",
            en: "el libro, el dinero, el teléfono - and: la mesa, la casa, la ventana - do you see the pattern?",
          },
          reveal: {
            he: "מילים שמסתיימות ב-o → el (זכר). מילים שמסתיימות ב-a → la (נקבה). זה לא מושלם (יש חריגים), אבל זה נכון מספיק כדי להיות הימור טוב כשאתה לא בטוח.",
            en: "Words ending in -o → el (masculine). Words ending in -a → la (feminine). It's not perfect (there are exceptions), but it's right often enough to be a good guess when you're unsure.",
          },
        },
      ],
    },
    {
      id: "s2-plural",
      heading: { he: "רבים", en: "Plurals" },
      body: {
        he: [
          "el → los, la → las. ליצירת רבים של שם העצם עצמו: אם מסתיים בתנועה, מוסיפים -s (libro → libros). אם מסתיים בעיצור, מוסיפים -es (ciudad → ciudades).",
          "un/una (a/an) הופכים ל-unos/unas ברבים (= 'כמה', some).",
        ],
        en: [
          "el → los, la → las. To make the noun itself plural: if it ends in a vowel, add -s (libro → libros). If it ends in a consonant, add -es (ciudad → ciudades).",
          "un/una (a/an) become unos/unas in the plural (= 'some').",
        ],
      },
      exercises: [
        {
          type: "fill-blank",
          id: "fb1",
          prompt: {
            he: "השלם: '___ libros son interesantes.' (הספרים מעניינים)",
            en: "Complete: '___ libros son interesantes.' (The books are interesting)",
          },
          sentenceParts: ["", " libros son interesantes."],
          acceptableAnswers: ["los"],
          hint: { he: "libro = זכר, ברבים", en: "libro = masculine, plural" },
          explanation: { he: "Los libros son interesantes.", en: "Los libros son interesantes." },
        },
      ],
    },
    {
      id: "s3-adjective-agreement",
      heading: { he: "התאמת תארים", en: "Adjective agreement" },
      body: {
        he: [
          "תארים בספרדית *חייבים* להתאים למגדר ולמספר של שם העצם שהם מתארים. תואר שמסתיים ב-o משתנה: bueno (זכר יחיד), buena (נקבה יחיד), buenos (זכר רבים), buenas (נקבה רבים).",
          "תארים שמסתיימים ב-e (כמו 'inteligente') לא משתנים לפי מגדר, רק לפי מספר: inteligente/inteligente, inteligentes/inteligentes.",
        ],
        en: [
          "Adjectives in Spanish *must* agree in gender and number with the noun they describe. An adjective ending in -o changes: bueno (masc. singular), buena (fem. singular), buenos (masc. plural), buenas (fem. plural).",
          "Adjectives ending in -e (like 'inteligente') don't change for gender, only for number: inteligente/inteligente, inteligentes/inteligentes.",
        ],
      },
      exercises: [
        {
          type: "multiple-choice",
          id: "mc1",
          prompt: {
            he: "'the good books' (los libros...) - באיזו צורה התואר bueno?",
            en: "'the good books' (los libros...) - which form of bueno?",
          },
          options: ["buenos", "buena", "bueno", "buenas"],
          correctIndex: 0,
          explanation: {
            he: "los libros buenos - זכר (libro) + רבים (libros) → buenos.",
            en: "los libros buenos - masculine (libro) + plural (libros) → buenos.",
          },
        },
        {
          type: "production",
          id: "p1",
          prompt: {
            he: "כתוב שני משפטים: אחד עם שם עצם זכר + תואר (למשל 'el café es bueno'), ואחד עם שם עצם נקבה ברבים + תואר (למשל 'las ciudades son bonitas').",
            en: "Write two sentences: one with a masculine noun + adjective (e.g. 'el café es bueno'), and one with a plural feminine noun + adjective (e.g. 'las ciudades son bonitas').",
          },
          sampleAnswers: ["El café es bueno.", "Las ciudades son bonitas."],
          checklistHints: [
            { he: "התואר מתאים במגדר לשם העצם?", en: "Does the adjective agree in gender with the noun?" },
            { he: "התואר מתאים במספר (יחיד/רבים)?", en: "Does the adjective agree in number (singular/plural)?" },
          ],
        },
      ],
    },
  ],
  unlocksForChat: [
    "definite/indefinite articles (el/la/los/las, un/una/unos/unas)",
    "gender pattern (-o masculine, -a feminine) and common exceptions",
    "adjective agreement in gender and number",
  ],
};

export default lesson07;
