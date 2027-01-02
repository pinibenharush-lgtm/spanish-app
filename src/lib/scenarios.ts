import { LocalizedText } from "./types";

/**
 * Guided conversation-practice scenarios for the AI chat. Each one ties to what a
 * specific lesson unlocks (see lessons/lessonNN.ts `unlocksForChat`), so the chat
 * page can be proactive instead of a blank "say anything" box: the AI plays a
 * character, takes the initiative, and steers the learner toward a concrete goal
 * using only the grammar/vocab they've actually studied so far.
 */
export interface Scenario {
  id: string;
  // The learner needs to have completed the lesson with this `order` (or higher)
  // for this scenario to unlock - see availableScenarios().
  minOrder: number;
  title: LocalizedText;
  // Shown to the learner as "your goal" above the chat.
  goal: LocalizedText;
  // English instructions for the AI: who it plays, the scene, and what counts as
  // "done". Combined with the shared style/correction rules in the chat API route.
  aiPersona: string;
}

export const scenarios: Scenario[] = [
  {
    id: "greeting",
    minOrder: 2,
    title: { he: "היכרות ראשונה", en: "First meeting" },
    goal: {
      he: "תגיד/י שלום, איך קוראים לך, מאיפה אתה/את ומה אתה/את עושה/ת, ותיפרד/י לשלום.",
      en: "Say hello, your name, where you're from, what you do, and say goodbye.",
    },
    aiPersona:
      "You are Marta, a friendly stranger meeting the learner for the first time at a park in Madrid. " +
      "The goal is for the learner to practice 'ser' for introductions: greeting, name (me llamo / soy), " +
      "origin (soy de / de dónde eres), and profession/characteristics. Ask about these one at a time. " +
      "Once they've covered name, origin and one characteristic or profession, and said goodbye, the scene is done.",
  },
  {
    id: "feelings-location",
    minOrder: 3,
    title: { he: "איך אתה מרגיש ואיפה אתה", en: "How you feel & where you are" },
    goal: {
      he: "ספר/י איך אתה/את מרגיש/ה היום ואיפה אתה/את נמצא/ת עכשיו.",
      en: "Say how you're feeling today and where you are right now.",
    },
    aiPersona:
      "You are Diego, a classmate who runs into the learner before class. The goal is to practice 'estar' " +
      "for feelings and location (estoy bien/mal/cansado, estoy en la escuela/casa). Ask how they feel, then " +
      "where they are. If they confuse ser/estar, gently correct with a one-line explanation. Scene is done " +
      "once both feeling and location have come up.",
  },
  {
    id: "small-talk",
    minOrder: 4,
    title: { he: "שאלות היכרות", en: "Getting-to-know-you questions" },
    goal: {
      he: "ענה/י על כמה שאלות על עצמך והשתמש/י גם במילה 'לא' (no) פעם אחת.",
      en: "Answer a few questions about yourself, and use 'no' to say something isn't true at least once.",
    },
    aiPersona:
      "You are Sofia, curious and chatty, asking the learner simple question-word questions (qué, quién, cómo, " +
      "dónde, cuándo) one at a time - e.g. '¿Cómo te llamas?', '¿Dónde vives?'. At least once, ask a yes/no " +
      "question you expect them to answer 'no' to (e.g. '¿Eres de España?' if they said otherwise), so they " +
      "practice negation. Scene is done after 3-4 question/answer exchanges.",
  },
  {
    id: "daily-routine",
    minOrder: 5,
    title: { he: "השגרה היומית שלך", en: "Your daily routine" },
    goal: {
      he: "ספר/י מה אתה/את עושה/ת ביום רגיל (עובד/ת, לומד/ת, אוכל/ת, גר/ה...).",
      en: "Tell me what you do on a typical day (work, study, eat, live...).",
    },
    aiPersona:
      "You are a coworker, Sofia, on a coffee break, asking the learner about their daily routine using regular " +
      "-ar/-er/-ir present-tense verbs (trabajar, estudiar, comer, aprender, vivir, escribir). Ask one simple " +
      "question at a time ('¿Qué haces por la mañana?', '¿Dónde vives?'), gently correcting conjugation " +
      "mistakes. Scene is done once they've described 2-3 daily activities.",
  },
  {
    id: "cafe-plans",
    minOrder: 6,
    title: { he: "בבית קפה", en: "At a café" },
    goal: {
      he: "תזמין/י משהו לשתות/לאכול ותגיד/י מה בא לך לעשות אחר כך.",
      en: "Order something to eat/drink, and say what you're going to do next.",
    },
    aiPersona:
      "You are a waiter at a small café in Spain. Greet the learner and ask what they'd like, to practice " +
      "'tener ganas de' / 'querer' + a drink or food item (offer 2-3 simple options like un café, un té, un " +
      "bocadillo if they seem unsure). Once they've ordered, ask what they're going to do next, to practice " +
      "'ir a' + infinitive. Scene is done once they've ordered and mentioned one plan.",
  },
  {
    id: "describe-things",
    minOrder: 7,
    title: { he: "בחנות בגדים", en: "At a clothing shop" },
    goal: {
      he: "תאר/י 2-3 פריטי לבוש (צבע, גודל) עם ההתאמה הנכונה של מין ומספר.",
      en: "Describe 2-3 clothing items (color, size) with correct gender/number agreement.",
    },
    aiPersona:
      "You are a shop assistant showing the learner clothes, to practice articles (el/la/los/las, un/una) and " +
      "adjective agreement (una camisa roja, unos zapatos negros). Show 2-3 items one at a time and ask the " +
      "learner to describe or react to each (color, whether they like it). Gently correct agreement mistakes " +
      "(e.g. 'camisa roja' not 'camisa rojo'). Scene is done after 2-3 items.",
  },
  {
    id: "plan-the-day",
    minOrder: 8,
    title: { he: "מתכננים את היום", en: "Planning the day" },
    goal: {
      he: "קבע/י תוכנית למפגש - באיזו שעה, איפה, ומה תעשו - תוך שימוש במספרים ובשעון.",
      en: "Set up a plan to meet - what time, where, and what you'll do - using numbers and telling the time.",
    },
    aiPersona:
      "You are a friend, Diego, trying to set up a plan to meet the learner, combining everything learned so " +
      "far: greet them, ask how they are (estar), then negotiate a time (using números and 'es la'/'son las'), " +
      "a place, and an activity (ir a + infinitive). Keep it natural and conversational, one question at a " +
      "time. Scene is done once a time, place and activity are all agreed.",
  },
];

/** Scenarios the learner has unlocked so far, given the highest lesson `order` they've completed. */
export function availableScenarios(maxOrder: number): Scenario[] {
  return scenarios.filter((s) => s.minOrder <= maxOrder);
}

export function getScenarioById(id: string): Scenario | undefined {
  return scenarios.find((s) => s.id === id);
}
