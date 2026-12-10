export const millisecondsPerDay = 86_400_000;

export function getUtcDay(date: Date): number {
  return Math.floor(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) /
      millisecondsPerDay,
  );
}

export function getActiveStreak(
  currentStreak: number,
  lastActiveAt: Date | null,
  now = new Date(),
): number {
  if (!lastActiveAt) return 0;

  const daysSinceActivity = getUtcDay(now) - getUtcDay(lastActiveAt);
  return daysSinceActivity <= 1 && daysSinceActivity >= 0 ? currentStreak : 0;
}

export function getNextStreak(
  currentStreak: number,
  lastActiveAt: Date | null,
  now = new Date(),
): number {
  if (!lastActiveAt) return 1;

  const daysSinceActivity = getUtcDay(now) - getUtcDay(lastActiveAt);
  if (daysSinceActivity === 0) return currentStreak;
  if (daysSinceActivity === 1) return currentStreak + 1;
  return 1;
}
