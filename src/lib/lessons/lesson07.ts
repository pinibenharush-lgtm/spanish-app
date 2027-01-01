import { Lesson } from "../types";

const lesson07: Lesson = {
  id: "l07-gender-articles",
  order: 7,
  title: "El, la, los, las (מגדר והתאמה)",
  titleEn: "Articles, gender, and adjective agreement",
  estimatedMinutes: 12,
  goal: "Correctly match articles and adjectives to the gender and number of a noun.",
  newVocab: [
    { es: "el / la", en: "the (masc./fem. singular)" },
    { es: "los / las", en: "the (masc./fem. plural)" },
    { es: "un / una", en: "a / an (masc./fem.)" },
    { es: "bueno / buena / buenos / buenas", en: "good (agreement example)" },
  ],
  sections: [
    {
      id: "s1-gender-pattern",
      heading: "מגדר: לא שרירותי כמו שזה נראה",
      body: [
        "בספרדית לכל שם עצם יש מגדר - זכר או נקבה - גם לחפצים (לא רק לאנשים). זה נשמע מוזר, אבל יש דפוס שעוזר לנחש נכון ברוב המקרים.",
        "כלל-אצבע: מילים שמסתיימות ב-o הן לרוב זכר (el libro - הספר, el dinero - הכסף). מילים שמסתיימות ב-a הן לרוב נקבה (la mesa - השולחן, la casa - הבית). יש חריגים (el día - היום, זכר למרות ה-a), אבל הכלל נכון ברוב המקרים.",
      ],
      exercises: [
        {
          type: "deduce",
          id: "d1",
          prompt: "el libro, el dinero, el teléfono - ו: la mesa, la casa, la ventana - אתה רואה את הדפוס?",
          reveal:
            "מילים שמסתיימות ב-o → el (זכר). מילים שמסתיימות ב-a → la (נקבה). זה לא מושלם (יש חריגים), אבל זה נכון מספיק כדי להיות הימור טוב כשאתה לא בטוח.",
        },
      ],
    },
    {
      id: "s2-plural",
      heading: "רבים",
      body: [
        "el → los, la → las. ליצירת רבים של שם העצם עצמו: אם מסתיים בתנועה, מוסיפים -s (libro → libros). אם מסתיים בעיצור, מוסיפים -es (ciudad → ciudades).",
        "un/una (a/an) הופכים ל-unos/unas ברבים (= 'כמה', some).",
      ],
      exercises: [
        {
          type: "fill-blank",
          id: "fb1",
          prompt: "השלם: '___ libros son interesantes.' (הספרים מעניינים)",
          sentenceParts: ["", " libros son interesantes."],
          acceptableAnswers: ["los"],
          hint: "libro = זכר, ברבים",
          explanation: "Los libros son interesantes.",
        },
      ],
    },
    {
      id: "s3-adjective-agreement",
      heading: "התאמת תארים",
      body: [
        "תארים בספרדית *חייבים* להתאים למגדר ולמספר של שם העצם שהם מתארים. תואר שמסתיים ב-o משתנה: bueno (זכר יחיד), buena (נקבה יחיד), buenos (זכר רבים), buenas (נקבה רבים).",
        "תארים שמסתיימים ב-e (כמו 'inteligente') לא משתנים לפי מגדר, רק לפי מספר: inteligente/inteligente, inteligentes/inteligentes.",
      ],
      exercises: [
        {
          type: "multiple-choice",
          id: "mc1",
          prompt: "'the good books' (los libros...) - באיזו צורה התואר bueno?",
          options: ["buenos", "buena", "bueno", "buenas"],
          correctIndex: 0,
          explanation: "los libros buenos - זכר (libro) + רבים (libros) → buenos.",
        },
        {
          type: "production",
          id: "p1",
          prompt:
            "כתוב שני משפטים: אחד עם שם עצם זכר + תואר (למשל 'el café es bueno'), ואחד עם שם עצם נקבה ברבים + תואר (למשל 'las ciudades son bonitas').",
          sampleAnswers: ["El café es bueno.", "Las ciudades son bonitas."],
          checklistHints: ["התואר מתאים במגדר לשם העצם?", "התואר מתאים במספר (יחיד/רבים)?"],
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
