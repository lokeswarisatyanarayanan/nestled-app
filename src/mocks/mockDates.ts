const MINUTE = 60 * 1000;
const DAY = 24 * 60 * MINUTE;

export function minutesAgo(minutes: number): Date {
  return new Date(Date.now() - minutes * MINUTE);
}

export function hoursAgo(hours: number): Date {
  return new Date(Date.now() - hours * 60 * MINUTE);
}

export function daysAgo(days: number): Date {
  return new Date(Date.now() - days * DAY);
}
