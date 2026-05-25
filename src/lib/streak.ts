/**
 * Streak calculation — pure function, easy to unit-test later.
 *
 * Convention:
 *   - "Streak" = count of consecutive days with activity, ending at the most
 *     recent activity OR today.
 *   - If user has activity today: streak counts today + back consecutively.
 *   - If user has NO activity today but did yesterday: streak still alive
 *     (count from yesterday backwards) — don't penalize a day that isn't over.
 *   - Gap of one full day with no activity → streak resets to 0.
 */
export function calculateStreak(activityDates: Date[], today: Date = new Date()): number {
  if (activityDates.length === 0) return 0;

  const dateSet = new Set(activityDates.map(toDateKey));

  // Cursor starts at today; if no activity today, slide back one day before counting.
  const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (!dateSet.has(toDateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }

  let streak = 0;
  while (dateSet.has(toDateKey(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

/** Stable per-day key in LOCAL timezone (matches DailyActivity.date semantics). */
function toDateKey(d: Date): string {
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

/**
 * Deterministic principle index for the day — same principle shown all day,
 * rotates daily. Better than random-per-load (chaotic) and aligns with the
 * "internalize one idea at a time" feel.
 */
export function principleIndexForDay(today: Date = new Date(), modulo = 3): number {
  const startOfYear = new Date(today.getFullYear(), 0, 0);
  const diffMs = today.getTime() - startOfYear.getTime();
  const dayOfYear = Math.floor(diffMs / 86_400_000);
  return dayOfYear % modulo;
}
