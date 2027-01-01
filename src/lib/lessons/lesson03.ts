import { Lesson } from "../types";

const lesson03: Lesson = {
  id: "l03-estar",
  order: 3,
  title: {
    he: "Estoy bien (ESTAR למצבים זמניים ומיקום)",
    en: "Estoy bien (ESTAR for temporary states and location)",
  },
  estimatedMinutes: 13,
  goal: {
    he: "תאר איך אתה מרגיש, איך דברים נמצאים כרגע, ואיפה דברים/אנשים נמצאים.",
    en: "Describe how you feel, how things are right now, and where things/people are located.",
  },
  newVocab: [
    { es: "estoy, estás, está, estamos, están", en: "forms of ESTAR (to be - temporary)" },
    { es: "bien / mal", en: "well / badly" },
    { es: "cansado / cansada", en: "tired" },
    { es: "aquí / allí", en: "here / there" },
    { es: "en", en: "in / at" },
  ],
  sections: [
    {
      id: "s1-why-two-verbs",
      heading: { he: "למה יש שני פעלים ל'להיות'?", en: "Why are there two verbs for 'to be'?" },
      body: {
        he: [
          "זו אחת הנקודות שהכי מבלבלות לומדים, אז בוא נפשט אותה עם כלל אחד ברור: ser = קבוע/זהות. estar = זמני/מצב/מיקום.",
          "ההבדל לא שרירותי - הוא קשור למשמעות. 'Él es aburrido' (ser) אומר 'הוא משעמם' (תכונת אופי קבועה). 'Él está aburrido' (estar) אומר 'הוא משועמם כרגע' (מצב זמני). אותה מילה, פועל שונה, משמעות שונה לגמרי.",
        ],
        en: [
          "This is one of the most confusing points for learners, so let's simplify it with one clear rule: ser = permanent/identity. estar = temporary/state/location.",
          "The difference isn't arbitrary - it's tied to meaning. 'Él es aburrido' (ser) means 'he is boring' (a permanent personality trait). 'Él está aburrido' (estar) means 'he is bored right now' (a temporary state). Same word, different verb, completely different meaning.",
        ],
      },
      exercises: [
        {
          type: "deduce",
          id: "d1",
          prompt: {
            he: "נסה לנחש: 'La comida es buena' לעומת 'La comida está buena' - מה לדעתך ההבדל במשמעות?",
            en: "Try to guess: 'La comida es buena' versus 'La comida está buena' - what do you think the difference in meaning is?",
          },
          reveal: {
            he: "'La comida es buena' = האוכל [הזה, באופן כללי, כמנה] טוב (תכונה קבועה של המנה). 'La comida está buena' = האוכל [הארוחה הספציפית הזו, היום] טעים (מצב/תחושה ברגע הזה). דובר ספרדית ישתמש הרבה יותר ב-estar כשהוא טועם משהו ספציפי.",
            en: "'La comida es buena' = the food [this dish, in general] is good (a permanent trait of the dish). 'La comida está buena' = this specific meal [right now] tastes good (a state/sensation in this moment). A Spanish speaker will use estar much more often when actually tasting something specific.",
          },
        },
      ],
    },
    {
      id: "s2-conjugation",
      heading: { he: "נטיית estar", en: "Conjugating estar" },
      body: {
        he: [
          "estoy (אני), estás (אתה), está (הוא/היא/אתה פורמלי), estamos (אנחנו), estáis (אתם - ספרד), están (הם/אתן - לטינו-אמריקה ורבים פורמליים).",
          "שימו לב: הסיומות כמעט זהות לפועלי -ar רגילים, חוץ מהצורה של yo (estoy, לא 'esto').",
        ],
        en: [
          "estoy (I), estás (you), está (he/she/formal you), estamos (we), estáis (you all - Spain), están (they/formal you all - Latin America).",
          "Note: the endings are almost identical to regular -ar verbs, except for the yo form (estoy, not 'esto').",
        ],
      },
      exercises: [
        {
          type: "fill-blank",
          id: "fb1",
          prompt: {
            he: "השלם: 'Yo ___ cansado hoy.' (אני עייף היום - זה מצב זמני!)",
            en: "Complete: 'Yo ___ cansado hoy.' (I'm tired today - it's a temporary state!)",
          },
          sentenceParts: ["Yo ", " cansado hoy."],
          acceptableAnswers: ["estoy"],
          hint: { he: "עייפות זה מצב זמני → estar", en: "tiredness is temporary → estar" },
          explanation: {
            he: "Yo estoy cansado hoy. (עייפות היא זמנית, אז estar, לא ser)",
            en: "Yo estoy cansado hoy. (tiredness is temporary, so estar, not ser)",
          },
        },
      ],
    },
    {
      id: "s3-location",
      heading: { he: "מיקום תמיד לוקח estar", en: "Location always takes estar" },
      body: {
        he: [
          "כלל חשוב: מיקום (איפה משהו נמצא) *תמיד* לוקח estar, גם אם המיקום הוא קבוע. 'Madrid está en España' (מדריד נמצאת בספרד) - למרות שזו עובדה קבועה, מיקום תמיד הולך עם estar.",
        ],
        en: [
          "Important rule: location (where something is) *always* takes estar, even if the location is permanent. 'Madrid está en España' (Madrid is in Spain) - even though this is a permanent fact, location always goes with estar.",
        ],
      },
      exercises: [
        {
          type: "multiple-choice",
          id: "mc1",
          prompt: { he: "'אני נמצא בתל אביב' - איזה פועל?", en: "'I'm in Tel Aviv' - which verb?" },
          options: ["Estoy en Tel Aviv", "Soy en Tel Aviv", "Soy de Tel Aviv", "שתיהן הראשונות נכונות"],
          correctIndex: 0,
          explanation: {
            he: "Estoy en Tel Aviv = מיקום פיזי → estar. לעומת זאת 'Soy de Tel Aviv' (אני מתל אביב, מוצא) היא נכונה אבל אומרת דבר שונה - מוצא, לא מיקום נוכחי.",
            en: "Estoy en Tel Aviv = physical location → estar. By contrast, 'Soy de Tel Aviv' (I'm from Tel Aviv, origin) is also correct but says something different - origin, not current location.",
          },
        },
        {
          type: "production",
          id: "p1",
          prompt: {
            he: "כתוב: איך אתה מרגיש היום (עם estar), ואיפה אתה נמצא עכשיו (עם estar).",
            en: "Write: how you feel today (with estar), and where you are right now (with estar).",
          },
          sampleAnswers: ["Estoy bien, gracias.", "Estoy en la oficina."],
          checklistHints: [
            { he: "השתמשת ב-estoy ולא ב-soy?", en: "Did you use estoy, not soy?" },
            { he: "המצב/המיקום שתיארת באמת זמני?", en: "Is the state/location you described actually temporary?" },
          ],
        },
      ],
    },
    {
      id: "s4-contrast-drill",
      heading: { he: "תרגיל ניגוד: SER או ESTAR?", en: "Contrast drill: SER or ESTAR?" },
      body: {
        he: [
          "עכשיו שני הפעלים ביחד - תמיד תשאל את עצמך: זה קבוע/זהות (ser) או זמני/מיקום (estar)?",
        ],
        en: [
          "Now let's put both verbs together - always ask yourself: is this permanent/identity (ser) or temporary/location (estar)?",
        ],
      },
      exercises: [
        {
          type: "multiple-choice",
          id: "mc2",
          prompt: {
            he: "'היא עצובה היום' (מצב רגשי רגעי) - ser או estar?",
            en: "'She's sad today' (a momentary emotional state) - ser or estar?",
          },
          options: ["Ella está triste hoy", "Ella es triste hoy", "שתיהן נכונות באותה מידה", "אין מספיק מידע"],
          correctIndex: 0,
          explanation: {
            he: "רגש רגעי = זמני = estar. 'Ella es triste' היה אומר שהיא אדם עצוב באופיו - תכונת אופי, לא מצב רגעי.",
            en: "A momentary emotion = temporary = estar. 'Ella es triste' would mean she's a sad person by nature - a personality trait, not a momentary state.",
          },
        },
      ],
    },
  ],
  unlocksForChat: [
    "estar fully conjugated (estoy/estás/está/estamos/estáis/están)",
    "ser vs. estar contrast (permanent vs. temporary/location)",
    "describing feelings and location",
  ],
};

export default lesson03;
