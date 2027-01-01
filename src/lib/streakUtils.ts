// Pure streak-computation logic shared between the client-side (localStorage,
// guest mode) and server-side (Postgres, signed-in accounts) progress tracking,
// so the two stay consistent.

function toDateKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

function dayBefore(dateKey: string): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() - 1);
  return toDateKey(dt);
}

export interface StreakResult {
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate: string | null;
}

/**
 * Given every date (as JS Date objects, any order, duplicates OK) on which the
 * learner completed at least one lesson, compute the current streak (relative
 * to `now`), the longest streak ever, and the most recent completion date.
 */
export function computeStreak(completionDates: Date[], now: Date = new Date()): StreakResult {
  if (completionDates.length === 0) {
    return { currentStreak: 0, longestStreak: 0, lastCompletedDate: null };
  }

  const uniqueDayKeys = Array.from(new Set(completionDates.map(toDateKey))).sort();
  const today = toDateKey(now);

  // Longest streak: walk the sorted unique days, counting consecutive runs.
  let longestStreak = 1;
  let run = 1;
  for (let i = 1; i < uniqueDayKeys.length; i++) {
    const isConsecutive = dayBefore(uniqueDayKeys[i]) === uniqueDayKeys[i - 1];
    run = isConsecutive ? run + 1 : 1;
    longestStreak = Math.max(longestStreak, run);
  }

  // Current streak: walk backward from the most recent completed day, requiring
  // it to be today or yesterday to still count as "live".
  const lastDay = uniqueDayKeys[uniqueDayKeys.length - 1];
  let currentStreak = 0;
  if (lastDay === today || lastDay === dayBefore(today)) {
    currentStreak = 1;
    let cursor = lastDay;
    for (let i = uniqueDayKeys.length - 2; i >= 0; i--) {
      if (uniqueDayKeys[i] === dayBefore(cursor)) {
        currentStreak += 1;
        cursor = uniqueDayKeys[i];
      } else {
        break;
      }
    }
  }

  return { currentStreak, longestStreak, lastCompletedDate: lastDay };
}
