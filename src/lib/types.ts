// Core data types for the lesson engine, exercises, and progress tracking.

export type ExerciseType = "multiple-choice" | "fill-blank" | "production" | "deduce";

export interface MultipleChoiceExercise {
  type: "multiple-choice";
  id: string;
  prompt: string; // e.g. "¿Cómo se dice 'I am happy' (temporary feeling)?"
  options: string[];
  correctIndex: number;
  explanation: string; // shown after answering, right or wrong
}

export interface FillBlankExercise {
  type: "fill-blank";
  id: string;
  prompt: string; // e.g. "Yo ___ estudiante. (soy/estoy)"
  sentenceParts: [string, string]; // text before and after the blank
  acceptableAnswers: string[]; // lowercase, accent-insensitive compare
  hint?: string;
  explanation: string;
}

export interface ProductionExercise {
  type: "production";
  id: string;
  prompt: string; // e.g. "Write a sentence saying where you are from, using 'ser'."
  sampleAnswers: string[]; // shown after the user submits, as a reference
  checklistHints: string[]; // things to self-check against
}

// A "deduce" step isn't graded - it's a reasoning prompt (Thinking-Method style)
// that asks the learner to guess a pattern before being shown the rule.
export interface DeduceExercise {
  type: "deduce";
  id: string;
  prompt: string;
  reveal: string; // the explanation revealed after the learner thinks/guesses
}

export type Exercise =
  | MultipleChoiceExercise
  | FillBlankExercise
  | ProductionExercise
  | DeduceExercise;

export interface LessonSection {
  id: string;
  heading: string;
  // Markdown-ish plain text paragraphs. Keep short - this is read in ~10-15 min total per lesson.
  body: string[];
  exercises: Exercise[];
}

export interface Lesson {
  id: string;
  order: number;
  title: string;
  titleEn: string;
  estimatedMinutes: number;
  goal: string; // one-line "by the end of this lesson you will be able to..."
  newVocab: { es: string; en: string }[];
  sections: LessonSection[];
  // Vocabulary/grammar unlocked for the AI conversation partner, cumulative.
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
