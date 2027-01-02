import { Lesson } from "../types";

const lesson01: Lesson = {
  id: "l01-cognates-sounds",
  order: 1,
  title: {
    he: "Ya sabes más español de lo que piensas",
    en: "You already know more Spanish than you think",
  },
  estimatedMinutes: 12,
  goal: {
    he: "קרא מילים בספרדית בהגייה נכונה, וזהה מיד מאות מילים שאתה כבר מכיר דרך קוגנטים מאנגלית.",
    en: "Read Spanish words aloud with the right sounds, and instantly recognize hundreds of words you already know via English cognates.",
  },
  newVocab: [
    { es: "nación", en: "nation" },
    { es: "información", en: "information" },
    { es: "ciudad", en: "city" },
    { es: "universidad", en: "university" },
    { es: "famoso", en: "famous" },
    { es: "curioso", en: "curious" },
    { es: "rápidamente", en: "rapidly" },
    { es: "posible", en: "possible" },
  ],
  sections: [
    {
      id: "s1-why-this-matters",
      heading: { he: "למה זה עובד", en: "Why this works" },
      body: {
        he: [
          "ספרדית ואנגלית חולקות אלפי מילים עם אותו שורש לטיני. זה אומר שאתה לא מתחיל מאפס - אתה מתחיל עם אוצר מילים פסיבי ענק, רק צריך ללמוד לזהות אותו.",
          "השיטה כאן היא לא לשנן רשימות מילים, אלא ללמוד כמה 'כללי המרה' פשוטים שהופכים מילה באנגלית למילה בספרדית - וברגע שהכלל נכנס לך לראש, הוא עובד על מאות מילים בבת אחת.",
        ],
        en: [
          "Spanish and English share thousands of words with the same Latin root. That means you're not starting from zero - you already have a huge passive vocabulary, you just need to learn to recognize it.",
          "The method here isn't memorizing word lists, but learning a handful of simple 'conversion rules' that turn an English word into a Spanish one - and once a rule clicks, it works on hundreds of words at once.",
        ],
      },
      exercises: [
        {
          type: "deduce",
          id: "d1",
          prompt: {
            he: "תסתכל על שלושת הזוגות האלה ונסה לנסח לעצמך כלל:\nnation → nación\ninformation → información\neducation → educación\nמה הדפוס?",
            en: "Look at these three pairs and try to formulate a rule for yourself:\nnation → nación\ninformation → información\neducation → educación\nWhat's the pattern?",
          },
          reveal: {
            he: "הדפוס: מילים שמסתיימות באנגלית ב -tion הופכות בספרדית ל -ción. נסה עכשיו: 'attention' → 'atención', 'situation' → 'situación'. זה עובד כמעט תמיד.",
            en: "The pattern: English words ending in -tion become -ción in Spanish. Try it now: 'attention' → 'atención', 'situation' → 'situación'. This works almost every time.",
          },
        },
      ],
    },
    {
      id: "s2-patterns",
      heading: { he: "עוד שלושה דפוסים שימושיים", en: "Three more useful patterns" },
      body: {
        he: [
          "-ty (באנגלית) → -dad (בספרדית): city → ciudad, university → universidad, reality → realidad.",
          "-ous → -oso/-osa: famous → famoso, curious → curioso, delicious → delicioso.",
          "-ly → -mente: rapidly → rápidamente, exactly → exactamente, normally → normalmente. (שימו לב: באנגלית זה מתווסף לתואר, בספרדית גם - לצורת הנקבה של התואר).",
        ],
        en: [
          "-ty (English) → -dad (Spanish): city → ciudad, university → universidad, reality → realidad.",
          "-ous → -oso/-osa: famous → famoso, curious → curioso, delicious → delicioso.",
          "-ly → -mente: rapidly → rápidamente, exactly → exactamente, normally → normalmente. (Note: in English this attaches to the adjective; in Spanish too - to the feminine form of the adjective.)",
        ],
      },
      exercises: [
        {
          type: "multiple-choice",
          id: "mc1",
          prompt: {
            he: "איך אומרים 'possibility' בספרדית, לפי הדפוס של -ty → -dad?",
            en: "How do you say 'possibility' in Spanish, using the -ty → -dad pattern?",
          },
          options: ["posibilidad", "posibilitad", "posibilidaty", "posibildad"],
          correctIndex: 0,
          explanation: {
            he: "posibilidad - 'possibility' → 'posibilidad'. שימו לב שלפעמים יש שינוי קטן קודם (possibil-ity → posibil-idad) אבל הדפוס הכללי עדיין עוזר לזהות ולנחש.",
            en: "posibilidad - 'possibility' → 'posibilidad'. Notice there's sometimes a small change first (possibil-ity → posibil-idad), but the general pattern still helps you recognize and guess.",
          },
        },
        {
          type: "multiple-choice",
          id: "mc2",
          prompt: {
            he: "מה הכי סביר שפירושו 'curiosamente'?",
            en: "What most likely does 'curiosamente' mean?",
          },
          options: ["curiously", "curiosity", "curious person", "to be curious"],
          correctIndex: 0,
          explanation: {
            he: "curiosamente = curiously. זה שילוב של curioso (curious) + ה-mente (-ly), עם הצורה הנקבית curiosa.",
            en: "curiosamente = curiously. This combines curioso (curious) + -mente (-ly), using the feminine form curiosa.",
          },
        },
      ],
    },
    {
      id: "s3-sounds",
      heading: { he: "כללי הגייה בסיסיים", en: "Basic pronunciation rules" },
      body: {
        he: [
          "בספרדית כל תנועה נהגית תמיד אותו דבר, ללא קשר למילה: a כמו 'אה', e כמו 'אה' קצר-סגור (כמו 'אֶ'), i כמו 'אי', o כמו 'אוֹ', u כמו 'אוּ'. אין את החוסר-העקביות של האנגלית.",
          "אות ה-j נהגית כמו 'ח' גרונית (jamón נשמע כמו 'חאמון'). האות h תמיד שותקת (hola נשמע 'אולה'). ll נהגית בדרך כלל כמו 'י' (llamo נשמע 'יאמו'). ñ נהגית כמו 'ני' רך (español נשמע 'אספניול').",
        ],
        en: [
          "In Spanish, every vowel is always pronounced the same way, no matter the word: a like 'ah', e like a short 'eh', i like 'ee', o like 'oh', u like 'oo'. None of English's inconsistency.",
          "The letter j is pronounced like a guttural 'h' (jamón sounds like 'hah-MOHN'). The letter h is always silent (hola sounds like 'OH-lah'). ll is usually pronounced like 'y' (llamo sounds like 'YAH-mo'). ñ is pronounced like a soft 'ny' (español sounds like 'es-pah-NYOL').",
        ],
      },
      exercises: [
        {
          type: "multiple-choice",
          id: "mc3",
          prompt: {
            he: "איך נשמעת המילה 'información' בקירוב?",
            en: "Roughly how does the word 'información' sound?",
          },
          options: [
            "in-for-MAY-shun (like English '-tion')",
            "een-for-mah-see-OHN (clear vowels, no English '-shun')",
            "in-for-mah-see-OWN",
            "een-for-mah-see-OHN with a guttural j",
          ],
          correctIndex: 1,
          explanation: {
            he: "התנועות נשמעות תמיד אותו דבר: a='אה', o='אוֹ'. אין דיפתונגים אנגליים כמו 'שן' (-tion נשמע shon באנגלית) - בספרדית ción נשמע פשוט 'סיון'.",
            en: "Vowels always sound the same: a='ah', o='oh'. There's no English-style 'shun' diphthong - in Spanish ción simply sounds like 'see-ohn'.",
          },
        },
      ],
    },
  ],
  unlocksForChat: [
    "cognate recognition (no new grammar yet)",
    "basic pronunciation of vowels, j, h, ll, ñ",
  ],
};

export default lesson01;
