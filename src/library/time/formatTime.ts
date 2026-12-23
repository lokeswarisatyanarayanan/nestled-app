const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const WEEK = 7 * DAY;

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const SHORT_MONTH_NAMES = MONTH_NAMES.map(name => name.slice(0, 3));

function countOf(count: number, unit: string): string {
  return count === 1 ? `1 ${unit} ago` : `${count} ${unit}s ago`;
}

export function formatTimeAgo(date: Date, now: Date = new Date()): string {
  const elapsed = Math.max(0, now.getTime() - date.getTime());

  if (elapsed < MINUTE) return 'just now';
  if (elapsed < HOUR) return countOf(Math.floor(elapsed / MINUTE), 'minute');
  if (elapsed < DAY) return countOf(Math.floor(elapsed / HOUR), 'hour');
  if (elapsed < WEEK) return countOf(Math.floor(elapsed / DAY), 'day');
  return countOf(Math.floor(elapsed / WEEK), 'week');
}

export function formatDayAndMonth(date: Date): string {
  return `${date.getDate()} ${MONTH_NAMES[date.getMonth()]}`;
}

export function monthNameOf(date: Date): string {
  return MONTH_NAMES[date.getMonth()];
}

export function shortMonthNameOf(date: Date): string {
  return SHORT_MONTH_NAMES[date.getMonth()];
}

export function monthKeyOf(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

export function daysInMonthOf(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
}
