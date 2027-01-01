"use client";

import { LessonResult, ProgressState } from "./types";

const STORAGE_KEY = "spanish-app:progress:v1";

function todayLocal(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

function yesterdayLocal(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

const emptyState: ProgressState = {
  completedLessons: {},
  currentStreak: 0,
  longestStreak: 0,
  lastCompletedDate: null,
};

export function loadProgress(): ProgressState {
  if (typeof window === "undefined") return emptyState;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyState;
    const parsed = JSON.parse(raw) as ProgressState;
    return { ...emptyState, ...parsed };
  } catch {
    return emptyState;
  }
}

function saveProgress(state: ProgressState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // localStorage unavailable (private mode, quota, etc.) - fail silently.
  }
}

export function recordLessonCompletion(
  lessonId: string,
  exerciseScore: number
): ProgressState {
  const state = loadProgress();
  const today = todayLocal();

  const result: LessonResult = {
    lessonId,
    completedAt: new Date().toISOString(),
    exerciseScore,
  };

  const { lastCompletedDate } = state;
  let { currentStreak, longestStreak } = state;

  if (lastCompletedDate === today) {
    // Already completed a lesson today - streak doesn't change again.
  } else if (lastCompletedDate === yesterdayLocal()) {
    currentStreak += 1;
  } else {
    currentStreak = 1;
  }
  longestStreak = Math.max(longestStreak, currentStreak);

  const newState: ProgressState = {
    completedLessons: { ...state.completedLessons, [lessonId]: result },
    currentStreak,
    longestStreak,
    lastCompletedDate: today,
  };

  saveProgress(newState);
  return newState;
}

export function getNextLessonOrder(
  state: ProgressState,
  totalLessons: number
): number {
  const completedOrders = Object.keys(state.completedLessons).length;
  return Math.min(completedOrders + 1, totalLessons);
}

export function isStreakAtRisk(state: ProgressState): boolean {
  if (!state.lastCompletedDate) return false;
  return state.lastCompletedDate !== todayLocal() && state.lastCompletedDate !== yesterdayLocal()
    ? false // streak already broken, nothing "at risk"
    : state.lastCompletedDate === yesterdayLocal();
}
