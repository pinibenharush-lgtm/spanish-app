"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { Locale } from "./types";

const LOCALE_STORAGE_KEY = "spanish-app:locale:v1";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  toggleLocale: () => void;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

function applyDocumentDirection(locale: Locale) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = locale === "he" ? "he" : "en";
  document.documentElement.dir = locale === "he" ? "rtl" : "ltr";
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("he");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY) as Locale | null;
      if (stored === "he" || stored === "en") {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLocaleState(stored);
        applyDocumentDirection(stored);
      } else {
        applyDocumentDirection("he");
      }
    } catch {
      applyDocumentDirection("he");
    }
  }, []);

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    applyDocumentDirection(l);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, l);
    } catch {
      // ignore storage failures
    }
  };

  const toggleLocale = () => setLocale(locale === "he" ? "en" : "he");

  const value: LocaleContextValue = { locale, setLocale, toggleLocale };

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within a LocaleProvider");
  return ctx;
}

// UI "chrome" strings - everything that isn't lesson content.
export const ui = {
  he: {
    appName: "ספרדית ב-15 דקות",
    greeting: "שלום! 👋",
    tagline: "ברוך הבא לפלטפורמת הספרדית שלך - 10-15 דקות ביום.",
    streak: "רצף ימים",
    completed: "שיעורים שהושלמו",
    best: "השיא שלך",
    days: "ימים",
    startHere: "בוא נתחיל",
    nextLesson: "השיעור הבא שלך",
    startLesson: "התחל שיעור",
    minutesShort: "דק'",
    allDoneTitle: "סיימת את כל השיעורים! 🎓",
    allDoneBody: "עכשיו הזמן לתרגל שיחה אמיתית ולשמר את מה שלמדת.",
    goToChat: "עבור לתרגול שיחה",
    allLessons: "כל השיעורים",
    freeChatLink: "תרגול שיחה חופשי עם ה-AI",
    loading: "טוען...",
    // lesson engine
    part: "חלק",
    of: "מתוך",
    lessonGoalLabel: "מטרת השיעור",
    listenAndRepeat: "הקשיבו וחזרו בקול",
    prevPart: "← חלק קודם",
    continue: "המשך",
    finishLesson: "סיים שיעור ✓",
    exercisesAnswered: "תרגילים נענו",
    congrats: "כל הכבוד!",
    finishedLesson: "סיימת את השיעור",
    exerciseScore: "ציון בתרגילים",
    backHome: "חזרה לדף הבית",
    practiceWithAi: "תרגל שיחה עם ה-AI",
    // exercise card
    thinkAboutIt: "חשבתי על זה - תראה לי את הכלל",
    check: "בדוק",
    finishedWriteIt: "סיימתי - תראה לי דוגמה",
    yourAnswer: "התשובה שלך:",
    example: "דוגמה:",
    // chat
    chatTitle: "תרגול שיחה בספרדית",
    chatSubtitleWithProgress: (order: number) => `משתמש באוצר המילים עד שיעור ${order}`,
    chatSubtitleNoProgress: "עדיין לא השלמת שיעורים - השיחה תהיה בסיסית מאוד",
    apiSettings: "הגדרות API",
    emptyChatHint: "כתוב הודעה ראשונה כדי להתחיל - נסה \u201c¡Hola!\u201d",
    writing: "כותב...",
    chatPlaceholderReady: "כתוב בספרדית (או בעברית/אנגלית)...",
    chatPlaceholderNoKey: "קודם הגדר API key למעלה",
    send: "שלח",
    back: "← חזרה",
    // guided scenarios
    scenarioPickerTitle: "בחר/י תרגיל שיחה מודרך",
    scenarioGoalLabel: "המשימה שלך:",
    scenarioLockedHint: "סיימו שיעור 2 כדי לפתוח תרגולי שיחה מודרכים. אפשר גם לדבר חופשי כבר עכשיו.",
    changeScenario: "תרחיש אחר",
    freeChatOption: "שיחה חופשית (בלי תסריט)",
    hintLabel: "אפשר לענות:",
    useHint: "השתמש",
    scenarioComplete: "🎉 סיימת את התרחיש! אפשר לבחור תרחיש אחר או להמשיך לדבר חופשי.",
    startingScenario: "מתחיל...",
    // settings modal
    aiSettingsTitle: "הגדרות AI",
    aiSettingsBody:
      "המפתח (API key) נשמר רק בדפדפן שלך (localStorage) ונשלח ישירות לספק שבחרת דרך ה-backend של האפליקציה. הוא לא נשמר בשום מקום אחר.",
    provider: "ספק",
    apiKey: "API Key",
    cancel: "ביטול",
    save: "שמור",
    // auth
    signIn: "התחברות",
    signOut: "התנתק",
    signUp: "הרשמה",
    username: "שם משתמש",
    password: "סיסמה",
    guestMode: "אורח (לא מחובר)",
    guestModeNote: "ההתקדמות נשמרת רק בדפדפן הזה. התחבר כדי לשמור אותה לחשבון ולגשת אליה מכל מכשיר.",
    signInCta: "התחבר / הירשם",
    dontHaveAccount: "אין לך חשבון?",
    alreadyHaveAccount: "כבר יש לך חשבון?",
    createAccount: "צור חשבון",
    loginTitle: "התחברות",
    registerTitle: "יצירת חשבון",
    usernameHint: "3-20 תווים: אותיות, מספרים וקו תחתון",
    passwordHint: "לפחות 6 תווים",
    invalidCredentials: "שם משתמש או סיסמה שגויים",
    genericAuthError: "משהו השתבש, נסה שוב",
    syncedToAccount: "ההתקדמות מסונכרנת לחשבון שלך",
  },
  en: {
    appName: "Spanish in 15 Minutes",
    greeting: "¡Hola! 👋",
    tagline: "Welcome to your Spanish learning platform - 10-15 minutes a day.",
    streak: "Day streak",
    completed: "Lessons completed",
    best: "Your best streak",
    days: "days",
    startHere: "Let's get started",
    nextLesson: "Your next lesson",
    startLesson: "Start lesson",
    minutesShort: "min",
    allDoneTitle: "You've finished every lesson! 🎓",
    allDoneBody: "Time to practice real conversation and keep what you've learned.",
    goToChat: "Go to conversation practice",
    allLessons: "All lessons",
    freeChatLink: "Free conversation practice with the AI",
    loading: "Loading...",
    // lesson engine
    part: "Part",
    of: "of",
    lessonGoalLabel: "Lesson goal",
    listenAndRepeat: "Listen and repeat aloud",
    prevPart: "← Previous part",
    continue: "Continue",
    finishLesson: "Finish lesson ✓",
    exercisesAnswered: "exercises answered",
    congrats: "Well done!",
    finishedLesson: "You finished the lesson",
    exerciseScore: "Exercise score",
    backHome: "Back to home",
    practiceWithAi: "Practice conversation with the AI",
    // exercise card
    thinkAboutIt: "I thought about it - show me the rule",
    check: "Check",
    finishedWriteIt: "Done - show me an example",
    yourAnswer: "Your answer:",
    example: "Example:",
    // chat
    chatTitle: "Spanish conversation practice",
    chatSubtitleWithProgress: (order: number) => `Using vocabulary through lesson ${order}`,
    chatSubtitleNoProgress: "You haven't completed any lessons yet - the conversation will be very basic",
    apiSettings: "API settings",
    emptyChatHint: 'Write a first message to get started - try "¡Hola!"',
    writing: "Typing...",
    chatPlaceholderReady: "Write in Spanish (or English)...",
    chatPlaceholderNoKey: "Set your API key above first",
    send: "Send",
    back: "← Back",
    // guided scenarios
    scenarioPickerTitle: "Choose a guided practice scenario",
    scenarioGoalLabel: "Your goal:",
    scenarioLockedHint: "Finish lesson 2 to unlock guided practice scenarios. You can still chat freely now.",
    changeScenario: "Change scenario",
    freeChatOption: "Free chat (no script)",
    hintLabel: "You could say:",
    useHint: "Use",
    scenarioComplete: "🎉 Scene complete! Pick another scenario or keep chatting freely.",
    startingScenario: "Starting...",
    // settings modal
    aiSettingsTitle: "AI settings",
    aiSettingsBody:
      "Your API key is stored only in your browser (localStorage) and sent directly to the provider you chose via the app's backend. It is never stored anywhere else.",
    provider: "Provider",
    apiKey: "API Key",
    cancel: "Cancel",
    save: "Save",
    // auth
    signIn: "Sign in",
    signOut: "Sign out",
    signUp: "Sign up",
    username: "Username",
    password: "Password",
    guestMode: "Guest (not signed in)",
    guestModeNote: "Progress is saved only in this browser. Sign in to save it to an account and access it from any device.",
    signInCta: "Sign in / Sign up",
    dontHaveAccount: "Don't have an account?",
    alreadyHaveAccount: "Already have an account?",
    createAccount: "Create account",
    loginTitle: "Sign in",
    registerTitle: "Create account",
    usernameHint: "3-20 characters: letters, numbers, underscore",
    passwordHint: "At least 6 characters",
    invalidCredentials: "Incorrect username or password",
    genericAuthError: "Something went wrong, try again",
    syncedToAccount: "Progress is synced to your account",
  },
} as const;

export function useT() {
  const { locale } = useLocale();
  return ui[locale];
}
