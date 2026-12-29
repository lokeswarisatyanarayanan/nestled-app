import { formatShortTimeAgo } from '../formatTime';
import { greetingWordAt } from '../greeting';

const at = (hour: number, minute = 0) => new Date(2026, 7, 14, hour, minute);

describe('greetingWordAt', () => {
  it('says morning from five until noon', () => {
    expect(greetingWordAt(at(5))).toBe('Morning');
    expect(greetingWordAt(at(11, 59))).toBe('Morning');
  });

  it('says afternoon from noon until five', () => {
    expect(greetingWordAt(at(12))).toBe('Afternoon');
    expect(greetingWordAt(at(16, 59))).toBe('Afternoon');
  });

  it('says evening from five until five in the morning', () => {
    expect(greetingWordAt(at(17))).toBe('Evening');
    expect(greetingWordAt(at(0))).toBe('Evening');
    expect(greetingWordAt(at(4, 59))).toBe('Evening');
  });
});

describe('formatShortTimeAgo', () => {
  it('shortens minutes and leaves the rest', () => {
    const now = at(18);

    expect(formatShortTimeAgo(at(17, 36), now)).toBe('24 min ago');
    expect(formatShortTimeAgo(at(17, 59), now)).toBe('1 min ago');
    expect(formatShortTimeAgo(at(15), now)).toBe('3 hours ago');
    expect(formatShortTimeAgo(now, now)).toBe('just now');
  });
});
