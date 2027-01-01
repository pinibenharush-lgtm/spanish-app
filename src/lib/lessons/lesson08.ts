import { Lesson } from "../types";

const lesson08: Lesson = {
  id: "l08-integration",
  order: 8,
  title: {
    he: "¡Mucho gusto! (מספרים, שעה, ושיחת היכרות ראשונה)",
    en: "¡Mucho gusto! (Numbers, time, and your first conversation)",
  },
  estimatedMinutes: 15,
  goal: {
    he: "שלב את כל מה שלמדת בשיעורים 1-7 לתוך שיחה אמיתית קצרה: הצג את עצמך, שאל שאלות בסיסיות, והבן תשובות פשוטות.",
    en: "Combine everything from lessons 1-7 into a real short conversation: introduce yourself, ask basic questions, and understand simple answers.",
  },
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
      heading: { he: "מספרים 0-100", en: "Numbers 0-100" },
      body: {
        he: [
          "0-10: cero, uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez.",
          "11-20 קצת לא סדיר, שווה לשנן: once, doce, trece, catorce, quince, dieciséis, diecisiete, dieciocho, diecinueve, veinte. (שימו לב לדפוס מ-16: 'diez y seis' התכווץ ל-'dieciséis'.)",
          "מ-20 זה מסודר: veinte (20), treinta (30), cuarenta (40), cincuenta (50), sesenta (60), setenta (70), ochenta (80), noventa (90), cien (100). לשילובים: veintiuno (21), treinta y uno (31) - מ-30 ומעלה משתמשים ב-'y' (ו-) בין העשרות ליחידות.",
        ],
        en: [
          "0-10: cero, uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez.",
          "11-20 are a bit irregular, worth memorizing: once, doce, trece, catorce, quince, dieciséis, diecisiete, dieciocho, diecinueve, veinte. (Notice the pattern from 16: 'diez y seis' contracted to 'dieciséis'.)",
          "From 20 it's regular: veinte (20), treinta (30), cuarenta (40), cincuenta (50), sesenta (60), setenta (70), ochenta (80), noventa (90), cien (100). For combinations: veintiuno (21), treinta y uno (31) - from 30 up, you use 'y' (and) between the tens and the units.",
        ],
      },
      exercises: [
        {
          type: "fill-blank",
          id: "fb1",
          prompt: { he: "איך אומרים '25'?", en: "How do you say '25'?" },
          sentenceParts: ["", ""],
          acceptableAnswers: ["veinticinco", "veinte y cinco"],
          hint: { he: "veinte + cinco, מתכווץ למילה אחת", en: "veinte + cinco, contracts to one word" },
          explanation: {
            he: "veinticinco (מ-16 עד 29 זה מתכווץ למילה אחת; מ-30 ומעלה זה נשאר שתי מילים עם 'y')",
            en: "veinticinco (from 16 to 29 it contracts to one word; from 30 up it stays two words with 'y')",
          },
        },
      ],
    },
    {
      id: "s2-time-phrases",
      heading: { he: "שעה וביטויי יום-יום", en: "Time and everyday phrases" },
      body: {
        he: [
          "¿Qué hora es? = מה השעה? עונים עם es/son: 'Es la una' (השעה אחת - יחיד, כי 'una' זה אחת). 'Son las tres' (השעה שלוש - רבים, מ-2 ומעלה).",
          "ביטויי היכרות קלאסיים: 'Me llamo Pini' (קוראים לי פיני / שמי פיני). '¿Cómo te llamas?' (איך קוראים לך?). 'Mucho gusto' (נעים מאוד). '¿Qué tal?' (מה נשמע?).",
        ],
        en: [
          "¿Qué hora es? = What time is it? You answer with es/son: 'Es la una' (It's one o'clock - singular, because 'una' is one). 'Son las tres' (It's three o'clock - plural, from 2 up).",
          "Classic introduction phrases: 'Me llamo Pini' (My name is Pini). '¿Cómo te llamas?' (What's your name?). 'Mucho gusto' (Nice to meet you). '¿Qué tal?' (How's it going?).",
        ],
      },
      exercises: [
        {
          type: "multiple-choice",
          id: "mc1",
          prompt: { he: "'השעה שתיים' - es או son?", en: "'It's two o'clock' - es or son?" },
          options: ["Son las dos", "Es las dos", "Es la dos", "Son la dos"],
          correctIndex: 0,
          explanation: {
            he: "Son las dos - מ-2 ומעלה תמיד 'son las...' (רבים), רק 'la una' (1) לוקחת 'es la...'",
            en: "Son las dos - from 2 up it's always 'son las...' (plural), only 'la una' (1) takes 'es la...'",
          },
        },
      ],
    },
    {
      id: "s3-full-conversation",
      heading: { he: "השיעור האחרון: שיחת היכרות מלאה", en: "The final lesson: a full introduction conversation" },
      body: {
        he: [
          "עכשיו בוא נחבר הכל. הנה שיחת היכרות טיפוסית, משתמשת בכל מה שלמדת בשמונה השיעורים: כינויי גוף, ser, estar, שלילה, שאלות, פעלים סדירים וחריגים, מגדר, מספרים.",
          "— ¡Hola! ¿Cómo te llamas?\n— Me llamo Pini. ¿Y tú?\n— Soy Ana. Mucho gusto. ¿De dónde eres?\n— Soy de Israel. ¿Y tú, de dónde eres?\n— Soy de España. ¿Qué tal? ¿Cómo estás?\n— Estoy bien, gracias. Un poco cansado, pero bien. ¿Tienes tiempo para hablar?\n— Sí, tengo tiempo. ¿Qué quieres hacer?\n— Quiero practicar español. ¡Voy a aprender mucho!",
        ],
        en: [
          "Now let's put it all together. Here's a typical introduction conversation, using everything you've learned across eight lessons: pronouns, ser, estar, negation, questions, regular and irregular verbs, gender, numbers.",
          "— ¡Hola! ¿Cómo te llamas?\n— Me llamo Pini. ¿Y tú?\n— Soy Ana. Mucho gusto. ¿De dónde eres?\n— Soy de Israel. ¿Y tú, de dónde eres?\n— Soy de España. ¿Qué tal? ¿Cómo estás?\n— Estoy bien, gracias. Un poco cansado, pero bien. ¿Tienes tiempo para hablar?\n— Sí, tengo tiempo. ¿Qué quieres hacer?\n— Quiero practicar español. ¡Voy a aprender mucho!",
        ],
      },
      exercises: [
        {
          type: "production",
          id: "p1",
          prompt: {
            he: "כתוב את ההיכרות הראשונה שלך בספרדית - לפחות 5 משפטים: שם, מוצא, מקצוע (ser), איך אתה מרגיש עכשיו (estar), וגיל (tener). נסה לא להסתכל על השיעורים הקודמים לפני שתנסה!",
            en: "Write your own first self-introduction in Spanish - at least 5 sentences: name, origin, profession (ser), how you feel right now (estar), and age (tener). Try not to look back at the previous lessons before you attempt it!",
          },
          sampleAnswers: [
            "Me llamo Pini. Soy de Tel Aviv, Israel. Soy product manager. Tengo 35 años. Estoy bien hoy, un poco cansado.",
          ],
          checklistHints: [
            { he: "השתמשת ב-ser למוצא/מקצוע ולא ב-estar?", en: "Did you use ser for origin/profession, not estar?" },
            { he: "השתמשת ב-estar למצב רגשי?", en: "Did you use estar for an emotional state?" },
            { he: "השתמשת ב-tener לגיל, לא ב-ser/estar?", en: "Did you use tener for age, not ser/estar?" },
          ],
        },
        {
          type: "production",
          id: "p2",
          prompt: {
            he: "תרגום אחרון - נסה לתרגם לספרדית: 'Hello! What's your name? I'm Pini and I'm from Israel. How are you? I want to learn Spanish.'",
            en: "One last translation - try translating into Spanish: 'Hello! What's your name? I'm Pini and I'm from Israel. How are you? I want to learn Spanish.'",
          },
          sampleAnswers: [
            "¡Hola! ¿Cómo te llamas? Soy Pini y soy de Israel. ¿Cómo estás? Quiero aprender español.",
          ],
          checklistHints: [
            { he: "זיהית איפה צריך ser לעומת estar?", en: "Did you identify where ser is needed versus estar?" },
            { he: "quiero + aprender (פועל במקור, infinitivo) בלי 'a' (כי querer לא צריך 'a' כמו ir)?", en: "quiero + aprender (infinitive) with no 'a' (because querer doesn't need 'a' like ir does)?" },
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
