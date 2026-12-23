const MINUTE = 60 * 1000;
const DAY = 24 * 60 * MINUTE;

export function minutesAgo(minutes: number): Date {
  return new Date(Date.now() - minutes * MINUTE);
}

export function daysAgo(days: number): Date {
  return new Date(Date.now() - days * DAY);
}

export function dayOfAugust(day: number): Date {
  return new Date(2026, 7, day, 18, 0, 0);
}
