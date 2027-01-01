import { Lesson } from "../types";

const lesson08: Lesson = {
  id: "l08-integration",
  order: 8,
  title: "¡Mucho gusto! (מספרים, שעה, ושיחת היכרות ראשונה)",
  titleEn: "Numbers, time, everyday phrases, and your first real conversation",
  estimatedMinutes: 15,
  goal: "Combine everything from lessons 1-7 into a real short conversation: introduce yourself, ask basic questions, and understand simple answers.",
  newVocab: [
    { es: "uno, dos, tres... diez", en: "one, two, three... ten" },
    { es: "once... veinte", en: "eleven... twenty" },
    { es: "treinta, cuarenta... cien", en: "thirty, forty... one hundred" },
    { es: "¿Qué hora es?", en: "What time is it?" },
    { es: "me llamo...", en: "my name is... (lit: I call myself)" },
    { es: "mucho gusto", en: "nice to meet you" },
    { es: "¿qué tal?", en: "how's it going?" },
  ],
  sections: [
    {
      id: "s1-numbers",
      heading: "מספרים 0-100",
      body: [
        "0-10: cero, uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez.",
        "11-20 קצת לא סדיר, שווה לשנן: once, doce, trece, catorce, quince, dieciséis, diecisiete, dieciocho, diecinueve, veinte. (שימו לב לדפוס מ-16: 'diez y seis' התכווץ ל-'dieciséis'.)",
        "מ-20 זה מסודר: veinte (20), treinta (30), cuarenta (40), cincuenta (50), sesenta (60), setenta (70), ochenta (80), noventa (90), cien (100). לשילובים: veintiuno (21), treinta y uno (31) - מ-30 ומעלה משתמשים ב-'y' (ו-) בין העשרות ליחידות.",
      ],
      exercises: [
        {
          type: "fill-blank",
          id: "fb1",
          prompt: "איך אומרים '25'?",
          sentenceParts: ["", ""],
          acceptableAnswers: ["veinticinco", "veinte y cinco"],
          hint: "veinte + cinco, מתכווץ למילה אחת",
          explanation: "veinticinco (מ-16 עד 29 זה מתכווץ למילה אחת; מ-30 ומעלה זה נשאר שתי מילים עם 'y')",
        },
      ],
    },
    {
      id: "s2-time-phrases",
      heading: "שעה וביטויי יום-יום",
      body: [
        "¿Qué hora es? = מה השעה? עונים עם es/son: 'Es la una' (השעה אחת - יחיד, כי 'una' זה אחת). 'Son las tres' (השעה שלוש - רבים, מ-2 ומעלה).",
        "ביטויי היכרות קלאסיים: 'Me llamo Pini' (קוראים לי פיני / שמי פיני). '¿Cómo te llamas?' (איך קוראים לך?). 'Mucho gusto' (נעים מאוד). '¿Qué tal?' (מה נשמע?).",
      ],
      exercises: [
        {
          type: "multiple-choice",
          id: "mc1",
          prompt: "'השעה שתיים' - es או son?",
          options: ["Son las dos", "Es las dos", "Es la dos", "Son la dos"],
          correctIndex: 0,
          explanation: "Son las dos - מ-2 ומעלה תמיד 'son las...' (רבים), רק 'la una' (1) לוקחת 'es la...'",
        },
      ],
    },
    {
      id: "s3-full-conversation",
      heading: "השיעור האחרון: שיחת היכרות מלאה",
      body: [
        "עכשיו בוא נחבר הכל. הנה שיחת היכרות טיפוסית, משתמשת בכל מה שלמדת בשמונה השיעורים: כינויי גוף, ser, estar, שלילה, שאלות, פעלים סדירים וחריגים, מגדר, מספרים.",
        "— ¡Hola! ¿Cómo te llamas?\n— Me llamo Pini. ¿Y tú?\n— Soy Ana. Mucho gusto. ¿De dónde eres?\n— Soy de Israel. ¿Y tú, de dónde eres?\n— Soy de España. ¿Qué tal? ¿Cómo estás?\n— Estoy bien, gracias. Un poco cansado, pero bien. ¿Tienes tiempo para hablar?\n— Sí, tengo tiempo. ¿Qué quieres hacer?\n— Quiero practicar español. ¡Voy a aprender mucho!",
      ],
      exercises: [
        {
          type: "production",
          id: "p1",
          prompt:
            "כתוב את ההיכרות הראשונה שלך בספרדית - לפחות 5 משפטים: שם, מוצא, מקצוע (ser), איך אתה מרגיש עכשיו (estar), וגיל (tener). נסה לא להסתכל על השיעורים הקודמים לפני שתנסה!",
          sampleAnswers: [
            "Me llamo Pini. Soy de Tel Aviv, Israel. Soy product manager. Tengo 35 años. Estoy bien hoy, un poco cansado.",
          ],
          checklistHints: [
            "השתמשת ב-ser למוצא/מקצוע ולא ב-estar?",
            "השתמשת ב-estar למצב רגשי?",
            "השתמשת ב-tener לגיל, לא ב-ser/estar?",
          ],
        },
        {
          type: "production",
          id: "p2",
          prompt:
            "תרגום אחרון - נסה לתרגם לספרדית: 'Hello! What's your name? I'm Pini and I'm from Israel. How are you? I want to learn Spanish.'",
          sampleAnswers: [
            "¡Hola! ¿Cómo te llamas? Soy Pini y soy de Israel. ¿Cómo estás? Quiero aprender español.",
          ],
          checklistHints: [
            "זיהית איפה צריך ser לעומת estar?",
            "quiero + aprender (פועל במקור, infinitivo) בלי 'a' (כי querer לא צריך 'a' כמו ir)?",
          ],
        },
      ],
    },
  ],
  unlocksForChat: [
    "numbers 0-100",
    "telling time with es la / son las",
    "full greeting and introduction script",
    "ready for open-ended A1-level conversation practice",
  ],
};

export default lesson08;
