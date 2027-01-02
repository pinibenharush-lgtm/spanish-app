// Core data types for the lesson engine, exercises, and progress tracking.

export type Locale = "he" | "en";

export type LocalizedText = Record<Locale, string>;
export type LocalizedTextArray = Record<Locale, string[]>;

export type ExerciseType = "multiple-choice" | "fill-blank" | "production" | "deduce";

export interface MultipleChoiceExercise {
  type: "multiple-choice";
  id: string;
  prompt: LocalizedText; // instructional text, localized
  options: string[]; // the answer choices - usually Spanish, but see optionsAreSpanish below
  correctIndex: number;
  explanation: LocalizedText;
  // Most exercises' options are plain Spanish, so a 🔊 listen button is shown by default.
  // Some exercises instead test comprehension with English/Hebrew meaning choices
  // (e.g. "what does 'curiosamente' mean?" -> "curiously"/"curiosity"/...) - set this to
  // false for those, so we don't read English/Hebrew text aloud with a Spanish voice.
  optionsAreSpanish?: boolean;
}

export interface FillBlankExercise {
  type: "fill-blank";
  id: string;
  prompt: LocalizedText; // instructional text, localized
  sentenceParts: [string, string]; // Spanish text before/after the blank - not localized
  acceptableAnswers: string[]; // Spanish answers - not localized
  hint?: LocalizedText;
  explanation: LocalizedText;
}

export interface ProductionExercise {
  type: "production";
  id: string;
  prompt: LocalizedText;
  sampleAnswers: string[]; // Spanish sample sentences - not localized
  checklistHints: LocalizedText[];
}

// A "deduce" step isn't graded - it's a reasoning prompt (Thinking-Method style)
// that asks the learner to guess a pattern before being shown the rule.
export interface DeduceExercise {
  type: "deduce";
  id: string;
  prompt: LocalizedText;
  reveal: LocalizedText;
}

export type Exercise =
  | MultipleChoiceExercise
  | FillBlankExercise
  | ProductionExercise
  | DeduceExercise;

export interface LessonSection {
  id: string;
  heading: LocalizedText;
  body: LocalizedTextArray; // parallel arrays of paragraphs, one per locale
  exercises: Exercise[];
  // Optional Spanish words/phrases for "listen and repeat" practice (🔊 button per word).
  // Plain Spanish, not localized - same words regardless of UI language.
  listenWords?: string[];
}

export interface Lesson {
  id: string;
  order: number;
  title: LocalizedText;
  estimatedMinutes: number;
  goal: LocalizedText; // one-line "by the end of this lesson you will be able to..."
  newVocab: { es: string; en: string }[];
  sections: LessonSection[];
  // Vocabulary/grammar unlocked for the AI conversation partner, cumulative.
  // Written in English only - consumed by the LLM system prompt, not shown to the user.
  unlocksForChat: string[];
}

export interface LessonResult {
  lessonId: string;
  completedAt: string; // ISO date
  exerciseScore: number; // 0-1, graded exercises only
}

export interface ProgressState {
  completedLessons: Record<string, LessonResult>;
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate: string | null; // yyyy-mm-dd, local
}
