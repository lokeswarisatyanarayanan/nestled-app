import { daysInMonthOf, formatDayAndMonth, formatTimeAgo, monthKeyOf } from '../formatTime';

const NOW = new Date(2026, 7, 31, 12, 0, 0);
const minutesBefore = (minutes: number) => new Date(NOW.getTime() - minutes * 60 * 1000);

describe('formatTime', () => {
  it('says how long ago something happened', () => {
    expect(formatTimeAgo(minutesBefore(0), NOW)).toBe('just now');
    expect(formatTimeAgo(minutesBefore(24), NOW)).toBe('24 minutes ago');
    expect(formatTimeAgo(minutesBefore(60), NOW)).toBe('1 hour ago');
    expect(formatTimeAgo(minutesBefore(3 * 24 * 60), NOW)).toBe('3 days ago');
    expect(formatTimeAgo(minutesBefore(21 * 24 * 60), NOW)).toBe('3 weeks ago');
  });

  it('names a day and its month', () => {
    expect(formatDayAndMonth(NOW)).toBe('31 August');
    expect(monthKeyOf(NOW)).toBe('2026-08');
    expect(daysInMonthOf(new Date(2026, 5, 4))).toBe(30);
  });
});
