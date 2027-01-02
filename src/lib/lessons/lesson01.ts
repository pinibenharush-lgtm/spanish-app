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
        {
          type: "fill-blank",
          id: "fb1",
          prompt: {
            he: "השלם: 'Me gusta la ___.' (אני אוהב את השיחה/conversation), לפי אותו דפוס",
            en: "Complete: 'Me gusta la ___.' (I like the conversation), using the same pattern",
          },
          sentenceParts: ["Me gusta la ", "."],
          acceptableAnswers: ["conversación"],
          hint: { he: "conversa + ___", en: "conversa + ___" },
          explanation: {
            he: "conversación - בדיוק כמו nation→nación ו-education→educación.",
            en: "conversación - exactly like nation→nación and education→educación.",
          },
        },
      ],
      listenWords: ["nación", "información", "educación", "atención", "situación", "conversación"],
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
          optionsAreSpanish: false,
          explanation: {
            he: "curiosamente = curiously. זה שילוב של curioso (curious) + ה-mente (-ly), עם הצורה הנקבית curiosa.",
            en: "curiosamente = curiously. This combines curioso (curious) + -mente (-ly), using the feminine form curiosa.",
          },
        },
        {
          type: "fill-blank",
          id: "fb2",
          prompt: {
            he: "השלם: 'Tengo una ___.' (יש לי צורך - necessity), לפי דפוס ה-dad-",
            en: "Complete: 'Tengo una ___.' (I have a necessity), using the -dad pattern",
          },
          sentenceParts: ["Tengo una ", "."],
          acceptableAnswers: ["necesidad"],
          hint: { he: "necessi + ___", en: "necessi + ___" },
          explanation: {
            he: "necesidad - 'necessity' → 'necesidad'. אותו דפוס בדיוק כמו city→ciudad.",
            en: "necesidad - 'necessity' → 'necesidad'. The exact same pattern as city→ciudad.",
          },
        },
        {
          type: "multiple-choice",
          id: "mc2b",
          prompt: {
            he: "מה פירוש 'deliciosa' (בצורת הנקבה)?",
            en: "What does 'deliciosa' (feminine form) mean?",
          },
          options: ["delicious", "delicate", "difficult", "different"],
          correctIndex: 0,
          optionsAreSpanish: false,
          explanation: {
            he: "deliciosa = delicious (בנקבה). אותו דפוס -ous→-oso/-osa כמו famous→famoso, curious→curioso.",
            en: "deliciosa = delicious (feminine form). Same -ous→-oso/-osa pattern as famous→famoso, curious→curioso.",
          },
        },
      ],
      listenWords: ["ciudad", "universidad", "necesidad", "famoso", "curioso", "delicioso", "rápidamente", "exactamente"],
    },
    {
      id: "s3-sounds",
      heading: { he: "כללי הגייה בסיסיים", en: "Basic pronunciation rules" },
      body: {
        he: [
          "בספרדית כל תנועה נהגית תמיד אותו דבר, ללא קשר למילה: a כמו 'אה', e כמו 'אה' קצר-סגור (כמו 'אֶ'), i כמו 'אי', o כמו 'אוֹ', u כמו 'אוּ'. אין את החוסר-העקביות של האנגלית - למשל אין כאן 'שן' כמו ב-information האנגלית; ción נשמע פשוט 'סיון'.",
          "אות ה-j נהגית כמו 'ח' גרונית (jamón נשמע כמו 'חאמון'). האות h תמיד שותקת (hola נשמע 'אולה'). ll נהגית בדרך כלל כמו 'י' (llamo נשמע 'יאמו'). ñ נהגית כמו 'ני' רך (español נשמע 'אספניול').",
          "לחצו על 🔊 ליד כל מילה למטה, תקשיבו, ונסו לחזור בקול לפני שתעברו לתרגילים.",
        ],
        en: [
          "In Spanish, every vowel is always pronounced the same way, no matter the word: a like 'ah', e like a short 'eh', i like 'ee', o like 'oh', u like 'oo'. None of English's inconsistency - for example there's no English-style 'shun' diphthong like in 'information'; ción simply sounds like 'see-ohn'.",
          "The letter j is pronounced like a guttural 'h' (jamón sounds like 'hah-MOHN'). The letter h is always silent (hola sounds like 'OH-lah'). ll is usually pronounced like 'y' (llamo sounds like 'YAH-mo'). ñ is pronounced like a soft 'ny' (español sounds like 'es-pah-NYOL').",
          "Press 🔊 next to each word below, listen, and try repeating it aloud before moving on to the exercises.",
        ],
      },
      exercises: [
        {
          type: "multiple-choice",
          id: "mc3a",
          prompt: {
            he: "איך נהגית האות h בספרדית? (הקשיבו ל-hola למעלה)",
            en: "How is the letter h pronounced in Spanish? (listen to hola above)",
          },
          options: ["like English 'h'", "always silent", "like a guttural sound", "like 'y'"],
          correctIndex: 1,
          optionsAreSpanish: false,
          explanation: {
            he: "h תמיד שותקת בספרדית - hola נשמע 'אולה', בלי שום h.",
            en: "h is always silent in Spanish - hola sounds like 'OH-lah', no h sound at all.",
          },
        },
        {
          type: "multiple-choice",
          id: "mc3b",
          prompt: {
            he: "איך נהגות j ו-ll בספרדית? (הקשיבו ל-jamón ו-llamo למעלה)",
            en: "How are j and ll pronounced in Spanish? (listen to jamón and llamo above)",
          },
          options: [
            "j like English 'j', ll like English 'll'",
            "j guttural (like 'ch' in 'Bach'), ll like 'y'",
            "j silent, ll like 'l'",
            "j like 'y', ll guttural",
          ],
          correctIndex: 1,
          optionsAreSpanish: false,
          explanation: {
            he: "j נהגית גרונית (jamón = 'חאמון'), ll נהגית בדרך כלל כמו 'י' (llamo = 'יאמו').",
            en: "j is guttural (jamón = 'hah-MOHN'), ll usually sounds like 'y' (llamo = 'YAH-mo').",
          },
        },
      ],
      listenWords: ["hola", "jamón", "llamo", "español", "información", "nación"],
    },
  ],
  unlocksForChat: [
    "cognate recognition (no new grammar yet)",
    "basic pronunciation of vowels, j, h, ll, ñ",
  ],
};

export default lesson01;
