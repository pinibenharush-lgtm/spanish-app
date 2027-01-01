import { Lesson } from "../types";
import lesson01 from "./lesson01";
import lesson02 from "./lesson02";
import lesson03 from "./lesson03";
import lesson04 from "./lesson04";
import lesson05 from "./lesson05";
import lesson06 from "./lesson06";
import lesson07 from "./lesson07";
import lesson08 from "./lesson08";

export const lessons: Lesson[] = [
  lesson01,
  lesson02,
  lesson03,
  lesson04,
  lesson05,
  lesson06,
  lesson07,
  lesson08,
].sort((a, b) => a.order - b.order);

export function getLessonById(id: string): Lesson | undefined {
  return lessons.find((l) => l.id === id);
}

export function getLessonByOrder(order: number): Lesson | undefined {
  return lessons.find((l) => l.order === order);
}

// All vocab/grammar unlocked up to and including a given lesson order,
// used to constrain what the AI conversation partner should use/expect.
export function getUnlockedConceptsUpTo(order: number): string[] {
  return lessons
    .filter((l) => l.order <= order)
    .flatMap((l) => l.unlocksForChat);
}
